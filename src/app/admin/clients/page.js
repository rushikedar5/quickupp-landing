import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import ClientLogo from "@/lib/models/ClientLogo";
import { logoUrl } from "@/lib/clients";
import AdminShell from "@/components/admin/AdminShell";
import ClientsManager from "@/components/admin/ClientsManager";

export const metadata = { title: "Clients" };

// Reads cookies and the database at request time, so it renders inside <Suspense>
async function Manager() {
  if (!(await isAdmin())) redirect("/admin/login");
  await connectDB();
  const rows = await ClientLogo.find().select("name order visible updatedAt").sort({ order: 1, createdAt: 1 }).lean();
  const clients = rows.map((c) => ({ id: String(c._id), name: c.name, visible: c.visible, logo: logoUrl(c) }));
  return <ClientsManager clients={clients} />;
}

export default function ClientsPage() {
  return (
    <AdminShell
      active="clients"
      title="Clients"
      lead="The logos in the “Trusted by healthcare businesses” strip on the landing page. Changes go live straight away."
    >
      <Suspense fallback={<p className="text-carbon-2">Loading clients…</p>}>
        <Manager />
      </Suspense>
    </AdminShell>
  );
}
