import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { isAdmin } from "@/lib/auth";
import { isCrmConfigured } from "@/lib/crm";
import { LEAD_STATUSES } from "@/lib/leadSchema";
import { Logo } from "@/components/sections/Header";
import Icon from "@/components/ui/Icon";
import StatusSelect from "@/components/admin/StatusSelect";
import CrmRetryButton from "@/components/admin/CrmRetryButton";
import LogoutButton from "@/components/admin/LogoutButton";

const statusLabels = { all: "All", new: "New", contacted: "Contacted", qualified: "Qualified", converted: "Converted", "not-relevant": "Not relevant" };

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

// Reads cookies and the database at request time, so it renders inside <Suspense>
async function Dashboard({ searchParams }) {
  if (!(await isAdmin())) redirect("/admin/login");

  const { status = "all" } = await searchParams;
  const filter = status !== "all" && LEAD_STATUSES.includes(status) ? { status } : {};

  await connectDB();
  const [leads, counts] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).limit(200).lean(),
    Lead.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
  ]);
  const countBy = Object.fromEntries(counts.map((c) => [c._id, c.n]));
  const total = counts.reduce((a, c) => a + c.n, 0);
  const crmOn = isCrmConfigured();

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["Total leads", total], ["New", countBy.new ?? 0], ["Qualified", countBy.qualified ?? 0], ["Converted", countBy.converted ?? 0]].map(([label, n]) => (
          <div key={label} className="rounded-xl bg-paper p-5">
            <dt className="text-sm text-ink-2">{label}</dt>
            <dd className="mt-1 font-display text-3xl font-bold">{n}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
          {["all", ...LEAD_STATUSES].map((s) => (
            <Link key={s} href={s === "all" ? "/admin" : `/admin?status=${s}`}
              aria-current={status === s ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${status === s ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-line"}`}>
              {statusLabels[s]}
            </Link>
          ))}
        </nav>
        <a href={`/api/leads?format=csv${status !== "all" ? `&status=${status}` : ""}`} className="flex items-center gap-2 rounded-lg bg-paper px-4 py-2 text-sm font-semibold hover:bg-line">
          <Icon name="download" size={18} /> Export CSV
        </a>
      </div>

      {!crmOn && (
        <p className="mt-6 rounded-lg bg-[#fff4dc] px-4 py-3 text-sm">
          CRM not connected yet. Leads are saved here; set <code>CRM_WEBHOOK_URL</code> to forward them automatically.
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl bg-paper">
        {leads.length === 0 ? (
          <p className="p-10 text-center text-ink-2">No leads yet. Submissions from the landing page form will appear here.</p>
        ) : (
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="border-b border-line text-ink-2">
              <tr>
                {["Received", "Contact", "Clinic", "Interested in", "Budget", "Source", "CRM", "Status"].map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => {
                const id = String(l._id);
                const a = l.attribution || {};
                return (
                  <tr key={id} className="border-b border-line align-top last:border-0">
                    <td className="whitespace-nowrap px-4 py-3 text-ink-2">{dateFmt.format(l.createdAt)}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{l.fullName}</p>
                      <a href={`tel:${l.phone}`} className="text-scrub-deep">{l.phone}</a>
                    </td>
                    <td className="px-4 py-3">{l.clinicType}<br /><span className="text-ink-2">{l.city}</span></td>
                    <td className="px-4 py-3">{l.interestedIn}</td>
                    <td className="whitespace-nowrap px-4 py-3">{l.budget}</td>
                    <td className="px-4 py-3">
                      {a.utm_campaign || a.utm_source ? (
                        <>
                          <p>{a.utm_source || "—"}</p>
                          <p className="text-ink-2">{a.utm_campaign}</p>
                        </>
                      ) : <span className="text-ink-2">Direct</span>}
                      {a.gclid && <p className="mt-1 inline-block rounded bg-mist px-1.5 text-xs text-scrub-deep">Google Ads click</p>}
                    </td>
                    <td className="px-4 py-3">
                      {l.crm?.synced ? <span className="text-scrub-deep">Synced</span>
                        : crmOn ? <div><span className="text-danger">Not synced</span><br /><CrmRetryButton id={id} /></div>
                        : <span className="text-ink-2">Not connected</span>}
                    </td>
                    <td className="px-4 py-3"><StatusSelect id={id} status={l.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default function AdminPage({ searchParams }) {
  return (
    <main className="mx-auto max-w-page px-5 py-8 sm:px-8">
      <header className="mb-8 flex items-center justify-between">
        <Logo />
        <LogoutButton />
      </header>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Leads from the landing page</h1>
      <Suspense fallback={<p className="text-ink-2">Loading leads…</p>}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
