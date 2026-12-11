import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getEditedSections } from "@/lib/content";
import { sections } from "@/content/editable";
import AdminShell from "@/components/admin/AdminShell";
import Icon from "@/components/ui/Icon";

export const metadata = { title: "Page content" };

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

// Reads cookies and the database at request time, so it renders inside <Suspense>
async function SectionList() {
  if (!(await isAdmin())) redirect("/admin/login");
  let edited = {};
  let dbError = false;
  try {
    edited = await getEditedSections();
  } catch {
    dbError = true;
  }
  const editedCount = sections.filter((s) => edited[s.key]).length;
  return (
    <>
      {dbError && (
        <p className="mb-6 flex items-start gap-2.5 rounded-2xl bg-[#fff4dc] px-4 py-3 text-[0.875rem] text-[#5c4510]">
          <Icon name="alert" size={18} className="mt-px shrink-0" />
          The database can’t be reached, so edits can’t be saved right now. The website keeps showing its current text.
        </p>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.875rem] text-carbon-2">
          <span className="tnum font-semibold text-carbon">{editedCount}</span> of <span className="tnum">{sections.length}</span> sections edited
          {editedCount === 0 && " · the website shows the original text everywhere"}
        </p>
        <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-forest hover:underline">
          View website <Icon name="arrowRight" size={15} className="-rotate-45" />
        </a>
      </div>

      {/* Sections in the order they appear on the page: one row each, so the list scans top to bottom */}
      <ol className="overflow-hidden rounded-[22px] bg-white">
        {sections.map((s, i) => {
          const at = edited[s.key];
          return (
            <li key={s.key} className="border-b border-rule last:border-0">
              <Link
                href={`/admin/content/${s.key}`}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 md:items-center gap-y-1 px-4 py-4 transition-colors hover:bg-ground/60 focus-visible:bg-ground/60 focus-visible:outline-none sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_11rem_auto] md:gap-x-6"
              >
                <span className="tnum grid size-9 place-items-center rounded-full bg-ground text-[0.8125rem] font-bold text-carbon-2 transition-colors group-hover:bg-lime group-hover:text-forest-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-[1rem] font-bold tracking-[-0.015em]">{s.title}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-carbon-2 md:truncate">{s.description}</span>
                  <span className={`mt-2 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold md:hidden ${at ? "text-forest" : "text-carbon-3"}`}>
                    <span className={`size-1.5 rounded-full ${at ? "bg-lime ring-2 ring-forest/15" : "bg-carbon/25"}`} />
                    {at ? `Edited ${dateFmt.format(new Date(at))}` : "Original text"}
                  </span>
                </span>
                <span className={`hidden items-center gap-2 text-[0.8125rem] font-semibold md:inline-flex ${at ? "text-forest" : "text-carbon-3"}`}>
                  <span className={`size-2 shrink-0 rounded-full ${at ? "bg-lime ring-2 ring-forest/15" : "bg-carbon/20"}`} />
                  <span className="tnum truncate">{at ? `Edited ${dateFmt.format(new Date(at))}` : "Original text"}</span>
                </span>
                <span className="grid size-9 place-items-center rounded-full text-carbon-3 transition-[background-color,color,translate] group-hover:translate-x-0.5 group-hover:bg-forest group-hover:text-white">
                  <Icon name="arrowRight" size={16} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export default function ContentPage() {
  return (
    <AdminShell
      active="content"
      title="Page content"
      lead="The text on the landing page, section by section in the order they appear. Saved changes go live straight away, and any section can go back to its original text."
    >
      <Suspense fallback={<p className="text-carbon-2">Loading sections…</p>}>
        <SectionList />
      </Suspense>
    </AdminShell>
  );
}
