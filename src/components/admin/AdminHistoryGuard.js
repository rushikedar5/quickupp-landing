"use client";

import { useEffect } from "react";
import { rememberAdminScreen } from "@/lib/adminTab";

// Keeps a signed-in admin inside the panel.
// 1. Marks this tab as "in the admin" (see AdminTabLock, which sends the tab back here from public pages).
//    Browsers deliberately let the real Back button skip history entries a page adds by itself,
//    so the marker, not history tricks, is what reliably keeps Back inside the panel.
// 2. Also keeps a spare history entry for this screen, which holds Back in place where browsers allow it.
// Signing out clears the marker (LogoutButton), so navigation is normal again.
export default function AdminHistoryGuard() {
  useEffect(() => {
    rememberAdminScreen(window.location.pathname + window.location.search);

    const arm = () => {
      // Keep Next.js's own history state so its router treats the entry as one of its own
      window.history.pushState({ ...window.history.state, __adminGuard: true }, "", window.location.href);
    };
    if (!window.history.state?.__adminGuard) arm();
    const onPop = () => {
      if (!window.history.state?.__adminGuard) arm();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return null;
}
