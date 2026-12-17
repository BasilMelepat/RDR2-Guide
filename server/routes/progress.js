import { Router } from "express";
import crypto from "crypto";
import { requireAuth } from "./auth.js";
import User from "../models/User.js";
import Rdr2Progress from "../models/Rdr2Progress.js";

const router = Router();
router.use(requireAuth);

const MAX_KEYS = 5000;
const MAX_PLAYTHROUGHS = 4;
const newId = () => crypto.randomBytes(6).toString("hex");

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

const cleanName = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 30) : "");
const isDuplicateKey = (err) => err && err.code === 11000;

// Earlier versions allowed one document per account (unique on userId). Playthroughs need several,
// so that old index is dropped once per server start and the userId + pid one is made.
let indexes;
function ensureIndexes() {
  if (!indexes) {
    indexes = (async () => {
      try { await Rdr2Progress.collection.dropIndex("userId_1"); } catch { /* already gone or never there */ }
      try { await Rdr2Progress.createIndexes(); } catch { /* retried on the next start */ }
    })();
  }
  return indexes;
}

// All playthroughs of this account, newest-used first. There is always at least one.
// A document saved before playthroughs existed (no pid) becomes the one called Main, and ticks that
// still sit on the user record from before that are copied in the first time they are needed.
async function loadAll(userId) {
  await ensureIndexes();
  let docs = await Rdr2Progress.find({ userId }).sort({ activeAt: -1 });
  const old = docs.find((d) => !d.pid);
  if (old) {
    await Rdr2Progress.updateOne({ _id: old._id }, { $set: { pid: "main", name: "Main", activeAt: new Date() } });
    docs = await Rdr2Progress.find({ userId }).sort({ activeAt: -1 });
  }
  if (docs.length) return docs;

  const legacy = await User.collection.findOne({ _id: userId }, { projection: { checked: 1, progressUpdatedAt: 1 } });
  const ticks = legacy && legacy.checked && typeof legacy.checked === "object" ? clean(legacy.checked) : {};
  try {
    await Rdr2Progress.create({ userId, pid: "main", name: "Main", checked: ticks, updatedAt: (legacy && legacy.progressUpdatedAt) || null });
  } catch (err) {
    if (!isDuplicateKey(err)) throw err;
  }
  return Rdr2Progress.find({ userId }).sort({ activeAt: -1 });
}

const summary = (docs) => ({
  activeId: docs[0].pid,
  playthroughs: docs
    .slice()
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((p) => ({ id: p.pid, name: p.name, count: Object.keys(p.checked || {}).length, updatedAt: p.updatedAt }))
});
const view = (docs) => ({ checked: docs[0].checked || {}, updatedAt: docs[0].updatedAt || null, ...summary(docs) });

router.get("/", async (req, res) => {
  res.json(view(await loadAll(req.user._id)));
});

// Replace the ticks of one playthrough (the client sends the full tick map and the id it is showing,
// so a late save can never land in a playthrough that was switched to on another device).
router.put("/", async (req, res) => {
  const docs = await loadAll(req.user._id);
  const wanted = req.body && typeof req.body.id === "string" ? req.body.id : "";
  const target = docs.find((p) => p.pid === wanted) || docs[0];
  const updatedAt = new Date();
  await Rdr2Progress.updateOne({ _id: target._id }, { $set: { checked: clean(req.body && req.body.checked), updatedAt } });
  res.json({ ok: true, updatedAt, id: target.pid });
});

// Add ticks without removing any (used on sign-in to carry over this device's progress).
router.post("/merge", async (req, res) => {
  const docs = await loadAll(req.user._id);
  const target = docs[0];
  const merged = { ...(target.checked || {}), ...clean(req.body && req.body.checked) };
  const updatedAt = new Date();
  await Rdr2Progress.updateOne({ _id: target._id }, { $set: { checked: merged, updatedAt } });
  res.json({ ...view(await loadAll(req.user._id)), checked: merged, updatedAt });
});

// New empty playthrough, made active.
router.post("/playthroughs", async (req, res) => {
  const name = cleanName(req.body && req.body.name);
  if (!name) return res.status(400).json({ error: "Give the playthrough a name." });
  const docs = await loadAll(req.user._id);
  if (docs.length >= MAX_PLAYTHROUGHS) return res.status(400).json({ error: `You can keep up to ${MAX_PLAYTHROUGHS} playthroughs.` });
  if (docs.some((p) => p.name.toLowerCase() === name.toLowerCase())) return res.status(400).json({ error: "You already have a playthrough with that name." });
  await Rdr2Progress.create({ userId: req.user._id, pid: newId(), name, checked: {}, activeAt: new Date() });
  res.json(view(await loadAll(req.user._id)));
});

router.patch("/playthroughs/:id", async (req, res) => {
  const name = cleanName(req.body && req.body.name);
  if (!name) return res.status(400).json({ error: "Give the playthrough a name." });
  const docs = await loadAll(req.user._id);
  if (!docs.some((p) => p.pid === req.params.id)) return res.status(404).json({ error: "Playthrough not found." });
  if (docs.some((p) => p.pid !== req.params.id && p.name.toLowerCase() === name.toLowerCase())) return res.status(400).json({ error: "You already have a playthrough with that name." });
  await Rdr2Progress.updateOne({ userId: req.user._id, pid: req.params.id }, { $set: { name } });
  res.json(view(await loadAll(req.user._id)));
});

router.delete("/playthroughs/:id", async (req, res) => {
  const docs = await loadAll(req.user._id);
  if (docs.length <= 1) return res.status(400).json({ error: "Keep at least one playthrough." });
  if (!docs.some((p) => p.pid === req.params.id)) return res.status(404).json({ error: "Playthrough not found." });
  await Rdr2Progress.deleteOne({ userId: req.user._id, pid: req.params.id });
  res.json(view(await loadAll(req.user._id)));
});

// Switch the playthrough the tracker shows; returns its ticks.
router.post("/active", async (req, res) => {
  const docs = await loadAll(req.user._id);
  const id = req.body && req.body.id;
  if (!docs.some((p) => p.pid === id)) return res.status(404).json({ error: "Playthrough not found." });
  await Rdr2Progress.updateOne({ userId: req.user._id, pid: id }, { $set: { activeAt: new Date() } });
  res.json(view(await loadAll(req.user._id)));
});

export default router;
