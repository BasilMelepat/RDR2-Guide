import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import User from "../models/User.js";

const router = Router();
const COOKIE = "fl_session";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Used so a login for an unknown email takes as long as a real one.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

const cookieOpts = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: WEEK,
  path: "/"
});

const publicUser = (u) => ({ id: String(u._id), email: u.email, name: u.name });

function startSession(res, user) {
  const token = jwt.sign({ sub: String(user._id) }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie(COOKIE, token, cookieOpts());
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies[COOKIE];
    if (!token) return res.status(401).json({ error: "Not signed in" });
    const { sub } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(sub);
    if (!user) return res.status(401).json({ error: "Not signed in" });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Not signed in" });
  }
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many attempts. Try again in a few minutes." }
});

function readCredentials(body) {
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  return { email, password };
}

router.post("/signup", authLimiter, async (req, res) => {
  try {
    const { email, password } = readCredentials(req.body);
    const name = typeof req.body?.name === "string" ? req.body.name.trim().slice(0, 60) : "";
    if (!EMAIL.test(email) || email.length > 254) return res.status(400).json({ error: "Enter a valid email address." });
    if (password.length < 8) return res.status(400).json({ error: "Password must be at least 8 characters." });
    if (password.length > 72) return res.status(400).json({ error: "Password must be 72 characters or fewer." });
    if (await User.exists({ email })) return res.status(409).json({ error: "That email is already registered. Try signing in." });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, name, passwordHash });
    startSession(res, user);
    res.status(201).json({ user: publicUser(user) });
  } catch (e) {
    if (e && e.code === 11000) return res.status(409).json({ error: "That email is already registered. Try signing in." });
    res.status(500).json({ error: "Could not create the account." });
  }
});

router.post("/login", authLimiter, async (req, res) => {
  try {
    const { email, password } = readCredentials(req.body);
    const user = email ? await User.findOne({ email }).select("+passwordHash") : null;
    const ok = await bcrypt.compare(password.slice(0, 72), user ? user.passwordHash : DUMMY_HASH);
    if (!user || !ok) return res.status(401).json({ error: "Email or password is wrong." });
    startSession(res, user);
    res.json({ user: publicUser(user) });
  } catch {
    res.status(500).json({ error: "Could not sign in." });
  }
});

router.get("/me", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

router.patch("/me", requireAuth, async (req, res) => {
  const raw = req.body && req.body.name;
  if (typeof raw !== "string") return res.status(400).json({ error: "Enter a name." });
  const name = raw.replace(/[\u0000-\u001f\u007f]/g, "").trim();
  if (name.length > 60) return res.status(400).json({ error: "Name must be 60 characters or fewer." });
  req.user.name = name;
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});

router.post("/logout", (req, res) => {
  res.clearCookie(COOKIE, { ...cookieOpts(), maxAge: undefined });
  res.json({ ok: true });
});

export default router;
