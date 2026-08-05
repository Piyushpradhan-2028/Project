// ---------------------------------------------------------------------------
// Admin authentication (client-side gate)
// ---------------------------------------------------------------------------
// IMPORTANT — read this:
// Because this version of the app has no backend, this can only gate the
// *dashboard UI* — it cannot truly secure the data, since anything shipped
// to a browser can technically be inspected. It stops casual visitors from
// stumbling into edit mode, which is enough for a personal portfolio.
//
// If you later add the Node/Express + MongoDB backend described in the
// README, move this check server-side (e.g. issue a real JWT) and this
// file becomes a thin wrapper around calling that API instead.
// ---------------------------------------------------------------------------

import { getItem, setItem, removeItem } from "./storage";

const SESSION_KEY = "admin-session";
const DEFAULT_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "showcase123";

export async function login(password) {
  if (password === DEFAULT_PASSWORD) {
    await setItem(SESSION_KEY, { authenticated: true, at: Date.now() });
    return true;
  }
  return false;
}

export async function logout() {
  await removeItem(SESSION_KEY);
}

export async function isAuthenticated() {
  const session = await getItem(SESSION_KEY);
  return Boolean(session?.authenticated);
}
