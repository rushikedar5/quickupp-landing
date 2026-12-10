"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setPending(true);
    setError("");
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    } else {
      setError(json.message || "Sign-in failed.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
      <div>
        <label htmlFor="password" className="mb-1 block text-[0.8125rem] font-semibold text-carbon-2">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" autoFocus
          aria-invalid={error ? "true" : "false"} aria-describedby={error ? "login-error" : undefined}
          className="w-full rounded-xl border border-transparent bg-ground px-3.5 py-3 text-base outline-none transition-[border-color,box-shadow,background-color] hover:border-carbon/15 focus:border-forest focus:bg-white focus:shadow-[0_0_0_3px_rgb(197_242_29/0.45)] aria-[invalid=true]:border-danger" />
      </div>
      {error && <p id="login-error" role="alert" className="text-[0.8125rem] text-danger">{error}</p>}
      <Button type="submit" disabled={pending} className="mt-1 w-full">{pending ? "Signing in…" : "Sign in"}</Button>
    </form>
  );
}
