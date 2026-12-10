"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { lastAdminScreen, leaveAdmin } from "@/lib/adminTab";

// If this tab is signed in to the admin panel and lands on a public page (e.g. via the Back button),
// send it straight back to the admin screen it was on. Only Sign out ends this.
export default function AdminTabLock() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname === "/admin/login") {
      leaveAdmin(); // on the sign-in screen the tab is not signed in, so the lock no longer applies
      return;
    }
    if (pathname?.startsWith("/admin")) return;
    const back = lastAdminScreen();
    if (back) router.replace(back);
  }, [pathname, router]);

  return null;
}
