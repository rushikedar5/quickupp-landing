import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { isAdmin } from "@/lib/auth";
import { isCrmConfigured } from "@/lib/crm";
import { LEAD_STATUSES } from "@/lib/leadSchema";
import Icon from "@/components/ui/Icon";
import StatusSelect from "@/components/admin/StatusSelect";
import CrmRetryButton from "@/components/admin/CrmRetryButton";
import AdminShell from "@/components/admin/AdminShell";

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
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Total leads", total, "All enquiries received"],
          ["New", countBy.new ?? 0, "Waiting for a first call"],
          ["Qualified", countBy.qualified ?? 0, "Good fit, in discussion"],
          ["Converted", countBy.converted ?? 0, "Became clients"],
        ].map(([label, n, hint], i) => (
          <div key={label} className={`rounded-[22px] p-4 sm:p-5 lg:p-6 ${i === 0 ? "rounded-tr-[48px] bg-forest text-white" : "bg-white"}`}>
            <dt className={`text-[0.8125rem] font-semibold ${i === 0 ? "text-forest-ink" : "text-carbon-2"}`}>{label}</dt>
            <dd className="tnum mt-2 text-[2rem] font-bold leading-none tracking-[-0.04em] sm:text-[2.5rem]">{n}</dd>
            <dd className={`mt-2 hidden text-[0.75rem] lg:block ${i === 0 ? "text-forest-ink" : "text-carbon-3"}`}>{hint}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Filter by status" className="-mx-1 flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1">
          {["all", ...LEAD_STATUSES].map((s) => (
            <Link key={s} href={s === "all" ? "/admin" : `/admin?status=${s}`}
              aria-current={status === s ? "page" : undefined}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition-colors ${status === s ? "bg-forest text-white" : "text-carbon-2 hover:bg-ground hover:text-carbon"}`}>
              {statusLabels[s]}
              <span className={`tnum rounded-full px-1.5 text-[0.6875rem] ${status === s ? "bg-white/15" : "bg-ground"}`}>{s === "all" ? total : countBy[s] ?? 0}</span>
            </Link>
          ))}
        </nav>
        <a href={`/api/leads?format=csv${status !== "all" ? `&status=${status}` : ""}`} className="flex items-center gap-2 rounded-full border border-carbon/15 bg-white px-4 py-2.5 text-[0.8125rem] font-semibold transition-colors hover:border-carbon/40">
          <Icon name="download" size={16} /> Export CSV
        </a>
      </div>

      {!crmOn && (
        <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#fff4dc] px-4 py-3 text-[0.875rem] text-[#5c4510]">
          <Icon name="alert" size={18} className="mt-px shrink-0" />
          <span>CRM not connected yet. Leads are saved here; set <code className="rounded bg-white/60 px-1">CRM_WEBHOOK_URL</code> to forward them automatically.</span>
        </p>
      )}

      {leads.length === 0 ? (
        <div className="mt-5 grid place-items-center rounded-[22px] border border-dashed border-carbon/20 px-6 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-white text-carbon-3"><Icon name="list" size={20} /></span>
          <p className="mt-4 font-semibold">{status === "all" ? "No leads yet" : `No leads marked “${statusLabels[status]}”`}</p>
          <p className="mt-1 max-w-sm text-[0.875rem] text-carbon-2">
            {status === "all" ? "Submissions from the landing page form will appear here." : "Pick another filter above to see the rest."}
          </p>
        </div>
      ) : (
        <>
          {/* Phones and tablets: one card per lead (two across on tablets) */}
          <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:hidden">
            {leads.map((l) => {
              const id = String(l._id);
              const a = l.attribution || {};
              return (
                <li key={id} className="rounded-[22px] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold">{l.fullName}</p>
                      <a href={`tel:${l.phone}`} className="tnum text-[0.875rem] font-semibold text-forest underline decoration-forest/30 underline-offset-2">{l.phone}</a>
                    </div>
                    <StatusSelect id={id} status={l.status} />
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-rule pt-4 text-[0.8125rem]">
                    <div><dt className="text-carbon-3">Clinic</dt><dd>{l.clinicType}, {l.city}</dd></div>
                    <div><dt className="text-carbon-3">Budget</dt><dd className="tnum">{l.budget}</dd></div>
                    <div className="col-span-2"><dt className="text-carbon-3">Interested in</dt><dd>{l.interestedIn}</dd></div>
                    <div><dt className="text-carbon-3">Source</dt><dd>{a.utm_source || (a.gclid ? "Google Ads" : "Direct")}</dd></div>
                    <div><dt className="text-carbon-3">Received</dt><dd className="tnum">{dateFmt.format(l.createdAt)}</dd></div>
                  </dl>
                </li>
              );
            })}
          </ul>

          {/* Laptop and up: a table */}
          <div className="mt-5 hidden overflow-x-auto rounded-[22px] bg-white lg:block">
            <table className="w-full min-w-[760px] text-left text-[0.875rem]">
              <thead className="border-b border-rule text-[0.75rem] text-carbon-3">
                <tr>
                  {["Lead", "Clinic", "Interested in", "Source", "CRM", "Status"].map((h) => (
                    <th key={h} scope="col" className="px-5 py-3.5 font-semibold first:pl-6 last:pr-6">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => {
                  const id = String(l._id);
                  const a = l.attribution || {};
                  return (
                    <tr key={id} className="border-b border-rule align-top transition-colors last:border-0 hover:bg-ground/50">
                      <td className="py-4 pl-6 pr-5">
                        <p className="font-semibold">{l.fullName}</p>
                        <a href={`tel:${l.phone}`} className="tnum font-semibold text-forest underline decoration-forest/30 underline-offset-2 hover:decoration-forest">{l.phone}</a>
                        <p className="tnum mt-1 text-[0.75rem] text-carbon-3">{dateFmt.format(l.createdAt)}</p>
                      </td>
                      <td className="px-5 py-4">{l.clinicType}<p className="text-carbon-3">{l.city}</p></td>
                      <td className="max-w-[16rem] px-5 py-4">{l.interestedIn}<p className="tnum text-carbon-3">{l.budget}</p></td>
                      <td className="px-5 py-4">
                        {a.utm_campaign || a.utm_source ? (
                          <>
                            <p>{a.utm_source || "—"}</p>
                            <p className="text-carbon-3">{a.utm_campaign}</p>
                          </>
                        ) : <span className="text-carbon-3">Direct</span>}
                        {a.gclid && <p className="mt-1.5 inline-block rounded-full bg-lime px-2 py-0.5 text-[0.6875rem] font-semibold text-forest-deep">Google Ads click</p>}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        {l.crm?.synced ? <span className="inline-flex items-center gap-1.5 font-semibold text-forest"><Icon name="check" size={15} strokeWidth={2.2} /> Synced</span>
                          : crmOn ? <div><span className="font-semibold text-danger">Not synced</span><br /><CrmRetryButton id={id} /></div>
                          : <span className="text-carbon-3">Not connected</span>}
                      </td>
                      <td className="py-4 pl-5 pr-6"><StatusSelect id={id} status={l.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

export default function AdminPage({ searchParams }) {
  return (
    <AdminShell active="leads" title="Leads" lead="Enquiries from the landing page form, newest first. Set a status as your team follows up.">
      <Suspense fallback={<p className="text-carbon-2">Loading leads…</p>}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </AdminShell>
  );
}
