import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import progressRoutes from "./routes/progress.js";

const app = express();
const dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(dirname, "..", "client", "dist");

app.set("trust proxy", 1);
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
if (process.env.NODE_ENV !== "production" || process.env.CLIENT_ORIGIN) {
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
}

// One MongoDB connection, reused across requests (needed on serverless hosts like Vercel).
let connecting;
export function connectDb() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  connecting = connecting || mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 }).catch((e) => { connecting = null; throw e; });
  return connecting;
}

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api", async (req, res, next) => {
  try { await connectDb(); next(); } catch { res.status(503).json({ error: "Database unavailable" }); }
});
app.use("/api", rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// When the built React app sits next to the server (single-host deploy), serve it too.
app.use(express.static(dist, { index: false, maxAge: "1h" }));
app.get("*", (req, res, next) => {
  res.sendFile(path.join(dist, "index.html"), (err) => err && next());
});

export default app;
