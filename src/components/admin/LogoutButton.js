"use client";

import { useRouter } from "next/navigation";
import Icon from "../ui/Icon";
import { leaveAdmin } from "@/lib/adminTab";

export default function LogoutButton({ className = "rounded-full px-3 py-2" }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    leaveAdmin(); // Back works normally again once signed out
    // Replace (not push) so Back from the home page doesn't return to the now signed-out admin screen
    router.replace("/");
    router.refresh();
  }
  return (
    <button
      type="button"
      onClick={logout}
      className={`flex items-center gap-2 ${className} text-[0.875rem] font-semibold text-carbon-2 transition-colors hover:bg-ground hover:text-carbon`}
    >
      <Icon name="logout" size={17} /> Sign out
    </button>
  );
}
