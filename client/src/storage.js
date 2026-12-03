// Same key the tracker engine (public/ledger-engine.js) uses.
export const KEY = "rdr2-ch2-ledger-v1";
const DIRTY = "frontier-ledger-dirty";

export function readLocal() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || "{}");
    return o && typeof o === "object" ? o : {};
  } catch { return {}; }
}
export function writeLocal(checked) {
  try { localStorage.setItem(KEY, JSON.stringify(checked || {})); } catch { /* storage unavailable */ }
}
export const isDirty = () => { try { return localStorage.getItem(DIRTY) === "1"; } catch { return false; } };
export const setDirty = (v) => { try { v ? localStorage.setItem(DIRTY, "1") : localStorage.removeItem(DIRTY); } catch { /* ignore */ } };
