import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getSectionForEdit } from "@/lib/content";
import { sectionByKey } from "@/content/editable";
import AdminShell from "@/components/admin/AdminShell";
import ContentEditor from "@/components/admin/ContentEditor";
import Icon from "@/components/ui/Icon";

export const metadata = { title: "Edit content" };

// Reads cookies, params and the database at request time, so it renders inside <Suspense>
async function Editor({ params }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const { section: key } = await params;
  const section = sectionByKey[key];
  if (!section) notFound();

  let state;
  try {
    state = await getSectionForEdit(key);
  } catch {
    return (
      <p className="rounded-xl bg-[#fff4dc] px-4 py-3 text-[0.875rem]">
        The database can’t be reached, so this section can’t be edited right now. Try again in a moment.
      </p>
    );
  }

  return (
    <>
      <div className="mb-8">
        <Link href="/admin/content" className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-carbon-2 hover:text-carbon">
          <Icon name="arrowRight" size={14} className="rotate-180" /> All sections
        </Link>
        <h1 className="mt-3 text-[1.875rem] font-bold tracking-[-0.03em]">{section.title}</h1>
        <p className="mt-1.5 max-w-2xl text-[0.9375rem] text-carbon-2">{section.description}</p>
      </div>
      <ContentEditor sectionKey={key} fields={section.fields} initial={state} />
    </>
  );
}

export default function EditSectionPage({ params }) {
  return (
    <AdminShell active="content">
      <Suspense fallback={<p className="text-carbon-2">Loading…</p>}>
        <Editor params={params} />
      </Suspense>
    </AdminShell>
  );
}
