import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/sections/Header";

export const metadata = { title: "Sign in" };

// Sign-in sits in the website's dark forest world (like the hero), with the form on a light card.
export default function AdminLoginPage() {
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-forest-deep px-5 py-10 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_-10%,rgb(197_242_29/0.10),transparent_60%),radial-gradient(50rem_30rem_at_0%_110%,rgb(58_90_79/0.55),transparent_60%)]" />
      <div aria-hidden="true" className="hatch absolute inset-x-0 bottom-0 -z-10 h-7" />
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo dark link={false} />
        </div>
        <div className="rounded-[22px] rounded-tr-[56px] bg-white p-8 text-carbon shadow-[0_24px_60px_-28px_rgb(0_0_0/0.6)]">
          <h1 className="text-[1.625rem] font-bold tracking-[-0.03em]">Admin sign in</h1>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-carbon-2">Manage enquiries, page content and the client logos on the landing page.</p>
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-[0.8125rem] leading-relaxed text-forest-ink">Forgot the password? It’s set by your developer as <code className="rounded bg-white/8 px-1 text-white">ADMIN_PASSWORD</code>.</p>
      </div>
    </main>
  );
}
