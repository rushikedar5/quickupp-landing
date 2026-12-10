import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/sections/Header";

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm rounded-2xl bg-paper p-8 shadow-[0_24px_48px_-12px_rgba(16,36,59,0.12)]">
        <Logo />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Lead dashboard</h1>
        <p className="mt-1 text-sm text-ink-2">Sign in to view enquiries from the landing page.</p>
        <LoginForm />
      </div>
    </main>
  );
}
