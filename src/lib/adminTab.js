// Per-tab marker meaning "this tab is signed in to the admin panel".
// sessionStorage is scoped to one tab, and tabs opened with rel="noopener"/"noreferrer" start empty,
// so "View website" in a new tab is never affected.
export const ADMIN_TAB_KEY = "qu_admin_tab";

export function rememberAdminScreen(path) {
  try {
    sessionStorage.setItem(ADMIN_TAB_KEY, path);
  } catch {}
}

export function lastAdminScreen() {
  try {
    return sessionStorage.getItem(ADMIN_TAB_KEY);
  } catch {
    return null;
  }
}

export function leaveAdmin() {
  try {
    sessionStorage.removeItem(ADMIN_TAB_KEY);
  } catch {}
}
