// One-time move of the RDR2 ticks out of the shared `users` collection:
//   users          (email, name, password only)
//   rdr2-progress  (was: ticks stored on each user record)
//
// Usage (from the server folder, with MONGODB_URI set):
//   node scripts/migrate-progress.js            dry run: only prints what it would copy
//   node scripts/migrate-progress.js --apply    copy the data (nothing is deleted)
//   node scripts/migrate-progress.js --apply --cleanup
//                                               also remove the old tick fields from users
// Run it with --apply first, deploy, check the app, then run --cleanup.
import mongoose from "mongoose";

const apply = process.argv.includes("--apply");
const cleanup = process.argv.includes("--cleanup");
if (cleanup && !apply) { console.error("--cleanup needs --apply."); process.exit(1); }
if (!process.env.MONGODB_URI) { console.error("MONGODB_URI is not set."); process.exit(1); }

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;
const say = (m) => console.log((apply ? "" : "[dry run] ") + m);

// 1. RDR2 ticks: users.checked -> rdr2-progress
const users = db.collection("users");
const rdr2 = db.collection("rdr2-progress");
if (apply) {
  try { await rdr2.dropIndex("userId_1"); } catch { /* not there */ }
  await rdr2.createIndex({ userId: 1, pid: 1 }, { unique: true });
}
let rdr2Copied = 0;
for await (const u of users.find({ checked: { $exists: true } }, { projection: { checked: 1, progressUpdatedAt: 1, updatedAt: 1 } })) {
  const checked = u.checked && typeof u.checked === "object" ? u.checked : {};
  if (!Object.keys(checked).length) continue;
  rdr2Copied++;
  if (apply) {
    await rdr2.updateOne(
      { userId: u._id },
      { $setOnInsert: { userId: u._id, pid: "main", name: "Main", activeAt: new Date(), checked, updatedAt: u.progressUpdatedAt || u.updatedAt || new Date(), createdAt: new Date() } },
      { upsert: true }
    );
  }
}
say(`rdr2-progress: ${rdr2Copied} account(s) with ticks`);

// 2. Optional cleanup
if (cleanup) {
  const r = await users.updateMany({}, { $unset: { checked: "", progressUpdatedAt: "" } });
  console.log(`users: removed old tick fields from ${r.modifiedCount} record(s)`);
} else if (apply) {
  console.log("Nothing was deleted. Run again with --cleanup once the app is deployed and checked.");
}
await mongoose.disconnect();
