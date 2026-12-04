const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const mongoose = require("mongoose");
const Admin = require("../models/Admin");
const limiter = require("../middleware/rateLimit");
const sendResetMail = require("../utils/mail");

const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const secret = () => process.env.JWT_SECRET || "dev-secret-change-me";

function ident(s = "") {
  return String(s).trim().toLowerCase();
}

function adminAliases() {
  return [
    process.env.ADMIN_EMAIL,
    process.env.ADMIN_EMAIL_2,
    process.env.ADMIN_RESET_EMAIL,
    process.env.NOTIFICATION_EMAIL,
    process.env.EMAIL_USER,
  ]
    .filter(Boolean)
    .map(ident);
}

async function findAdmin(raw) {
  const q = ident(raw);
  if (!q) return null;
  const direct = await Admin.findOne({ email: q });
  if (direct) return direct;
  if (adminAliases().includes(q)) {
    const primary = ident(process.env.ADMIN_EMAIL || "");
    if (primary) return Admin.findOne({ email: primary });
  }
  return null;
}

function resetInbox(admin) {
  const explicit = ident(process.env.ADMIN_RESET_EMAIL || "");
  if (explicit.includes("@")) return explicit;
  if (admin.email && admin.email.includes("@")) return admin.email;
  return ident(process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER || "");
}

function resetLink(token) {
  const base = String(process.env.ADMIN_URL || "http://localhost:3003").replace(/\/$/, "");
  return `${base}/reset-password/${token}`;
}

function dbReady(res) {
  if (mongoose.connection.readyState === 1) return true;
  res.status(503).json({ message: "Database is temporarily unavailable. Please try again in a moment." });
  return false;
}

router.post("/login", limiter(10, 60_000), async (req, res) => {
  try {
    if (!dbReady(res)) return;
    const { email = "", password = "" } = req.body || {};
    const admin = await findAdmin(email);
    if (!admin || !bcrypt.compareSync(password, admin.passwordHash)) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({
      token: jwt.sign({ id: String(admin._id), email: admin.email }, secret(), { expiresIn: "7d" }),
      email: admin.email,
    });
  } catch (e) {
    console.error("Login error:", e.message);
    res.status(503).json({ message: "Database is temporarily unavailable. Please try again in a moment." });
  }
});

router.post("/forgot-password", limiter(5, 60_000), async (req, res) => {
  try {
    if (!dbReady(res)) return;
    const admin = await findAdmin(req.body?.email);
    if (admin) {
      const token = crypto.randomBytes(32).toString("hex");
      admin.resetHash = sha(token);
      admin.resetExpires = new Date(Date.now() + 30 * 60_000);
      await admin.save();
      const to = resetInbox(admin);
      const link = resetLink(token);
      try {
        if (!to || !to.includes("@")) throw new Error("No admin mailbox configured (ADMIN_RESET_EMAIL / NOTIFICATION_EMAIL)");
        await sendResetMail(to, link);
      } catch (e) {
        console.error("Could not send reset email:", e.message);
        console.error(`[mail] Reset link for ${to || admin.email}: ${link}`);
      }
    }
    res.json({ message: "If that email exists, a reset link has been sent." });
  } catch (e) {
    console.error("Forgot-password error:", e.message);
    res.status(503).json({ message: "Database is temporarily unavailable. Please try again in a moment." });
  }
});

router.post("/reset-password", limiter(10, 60_000), async (req, res) => {
  try {
    if (!dbReady(res)) return;
    const { token = "", password = "" } = req.body || {};
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
    const admin = await Admin.findOne({ resetHash: sha(token), resetExpires: { $gt: new Date() } });
    if (!admin) return res.status(400).json({ message: "This reset link is invalid or has expired." });
    admin.passwordHash = bcrypt.hashSync(password, 10);
    admin.resetHash = undefined;
    admin.resetExpires = undefined;
    await admin.save();
    res.json({ message: "Password updated." });
  } catch (e) {
    console.error("Reset-password error:", e.message);
    res.status(503).json({ message: "Database is temporarily unavailable. Please try again in a moment." });
  }
});

module.exports = router;
