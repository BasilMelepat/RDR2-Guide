import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import progressRoutes from "./routes/progress.js";

for (const v of ["MONGODB_URI", "JWT_SECRET"]) {
  if (!process.env[v]) { console.error(`Missing ${v} in server/.env`); process.exit(1); }
}

const app = express();
const dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(dirname, "..", "client", "dist");

app.set("trust proxy", 1);
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
}

app.use("/api", rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

// In production the built React app is served by Express.
app.use(express.static(dist, { index: false, maxAge: "1h" }));
app.get("*", (req, res, next) => {
  res.sendFile(path.join(dist, "index.html"), (err) => err && next());
});

const port = Number(process.env.PORT) || 5000;
mongoose.connect(process.env.MONGODB_URI).then(() => {
  app.listen(port, () => console.log(`Frontier Ledger API on http://localhost:${port}`));
}).catch((e) => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
