import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/sections/Header";

export const metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="rounded-[22px] rounded-tr-[56px] bg-white p-8 shadow-[0_1px_2px_rgb(21_32_27/0.06),0_24px_48px_-24px_rgb(21_32_27/0.3)]">
          <Logo />
          <h1 className="mt-8 text-[1.625rem] font-bold tracking-[-0.03em]">Admin sign in</h1>
          <p className="mt-1.5 text-[0.9375rem] text-carbon-2">Manage enquiries and the client logos on the landing page.</p>
          <LoginForm />
        </div>
        <p className="mt-5 text-center text-[0.8125rem] text-carbon-3">Forgot the password? It’s set by your developer as ADMIN_PASSWORD.</p>
      </div>
    </main>
  );
}
