import { Router } from "express";
import { requireAuth } from "./auth.js";
import User from "../models/User.js";
import Rdr2Progress from "../models/Rdr2Progress.js";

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

const isDuplicateKey = (err) => err && err.code === 11000;

// Progress document for this account. Ticks saved before the split lived on the user record;
// the first time they are needed they are copied into rdr2-progress (the old fields are left alone).
async function loadProgress(userId) {
  let doc = await Rdr2Progress.findOne({ userId });
  if (doc) return doc;
  const legacy = await User.collection.findOne({ _id: userId }, { projection: { checked: 1, progressUpdatedAt: 1 } });
  const old = legacy && legacy.checked && typeof legacy.checked === "object" ? legacy.checked : null;
  if (!old || !Object.keys(old).length) return null;
  try {
    doc = await Rdr2Progress.create({ userId, checked: old, updatedAt: legacy.progressUpdatedAt || new Date() });
  } catch (err) {
    if (!isDuplicateKey(err)) throw err;
    doc = await Rdr2Progress.findOne({ userId });
  }
  return doc;
}

router.get("/", async (req, res) => {
  const doc = await loadProgress(req.user._id);
  res.json({ checked: (doc && doc.checked) || {}, updatedAt: doc ? doc.updatedAt : null });
});

// Replace the saved progress (the client sends the full tick map).
router.put("/", async (req, res) => {
  const updatedAt = new Date();
  await Rdr2Progress.findOneAndUpdate(
    { userId: req.user._id },
    { $set: { checked: clean(req.body && req.body.checked), updatedAt } },
    { upsert: true, new: true }
  );
  res.json({ ok: true, updatedAt });
});

// Add ticks without removing any (used on first sign-in to carry over local progress).
router.post("/merge", async (req, res) => {
  const incoming = clean(req.body && req.body.checked);
  const doc = await loadProgress(req.user._id);
  const merged = { ...((doc && doc.checked) || {}), ...incoming };
  const updatedAt = new Date();
  await Rdr2Progress.findOneAndUpdate(
    { userId: req.user._id },
    { $set: { checked: merged, updatedAt } },
    { upsert: true, new: true }
  );
  res.json({ checked: merged, updatedAt });
});

export default router;
