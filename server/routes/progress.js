import { Router } from "express";
import { requireAuth } from "./auth.js";

const router = Router();
router.use(requireAuth);

const MAX_KEYS = 5000;

// Keep only { id: true } entries with short string ids.
function clean(input) {
  const out = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return out;
  let n = 0;
  for (const k of Object.keys(input)) {
    if (input[k] !== true) continue;
    if (k.length > 40 || /[.$]/.test(k) || k.startsWith("__")) continue;
    out[k] = true;
    if (++n >= MAX_KEYS) break;
  }
  return out;
}

router.get("/", (req, res) => {
  res.json({
    checked: Object.fromEntries(req.user.checked || []),
    updatedAt: req.user.progressUpdatedAt
  });
});

// Replace the saved progress (the client sends the full tick map).
router.put("/", async (req, res) => {
  req.user.checked = clean(req.body && req.body.checked);
  req.user.progressUpdatedAt = new Date();
  await req.user.save();
  res.json({ ok: true, updatedAt: req.user.progressUpdatedAt });
});

// Add ticks without removing any (used on first sign-in to carry over local progress).
router.post("/merge", async (req, res) => {
  const incoming = clean(req.body && req.body.checked);
  const merged = { ...Object.fromEntries(req.user.checked || []), ...incoming };
  req.user.checked = merged;
  req.user.progressUpdatedAt = new Date();
  await req.user.save();
  res.json({ checked: merged, updatedAt: req.user.progressUpdatedAt });
});

export default router;
