"use client";

import { useRouter } from "next/navigation";
import Icon from "../ui/Icon";

export default function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }
  return (
    <button type="button" onClick={logout} className="flex items-center gap-2 text-sm font-semibold text-ink-2 hover:text-ink">
      <Icon name="logout" size={18} /> Sign out
    </button>
  );
}
