// Same key the tracker engine (public/ledger-engine.js) uses.
export const KEY = "rdr2-ch2-ledger-v1";
const DIRTY = "frontier-ledger-dirty";
const PT = "frontier-ledger-pt";

// The tracker remembers which chapter was open. A different playthrough starts from its own first open chapter.
export const clearView = () => { try { localStorage.removeItem(KEY + "-view"); } catch { /* ignore */ } };

// Id of the playthrough this device is showing (signed-in accounts only).
export const getPt = () => { try { return localStorage.getItem(PT) || ""; } catch { return ""; } };
export const setPt = (id) => { try { id ? localStorage.setItem(PT, id) : localStorage.removeItem(PT); } catch { /* ignore */ } };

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
