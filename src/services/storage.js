// ---------------------------------------------------------------------------
// Storage adapter
// ---------------------------------------------------------------------------
// Every other service talks to THIS file only, never to localStorage
// directly. That means when you're ready to add a real backend
// (Node + Express + MongoDB, as sketched in the project README), you only
// need to rewrite the functions in this one file to call `fetch(...)`
// instead of touching localStorage — nothing else in the app has to change.
// ---------------------------------------------------------------------------

const NAMESPACE = "anime-portfolio";

function key(name) {
  return `${NAMESPACE}:${name}`;
}

export async function getItem(name, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key(name));
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`storage.getItem failed for "${name}"`, err);
    return fallback;
  }
}

export async function setItem(name, value) {
  try {
    window.localStorage.setItem(key(name), JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`storage.setItem failed for "${name}"`, err);
    return false;
  }
}

export async function removeItem(name) {
  try {
    window.localStorage.removeItem(key(name));
    return true;
  } catch (err) {
    console.error(`storage.removeItem failed for "${name}"`, err);
    return false;
  }
}
