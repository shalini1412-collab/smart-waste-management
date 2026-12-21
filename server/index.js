import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, Report } from "./models.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }), express.json());
const fail = (res, code, message) => res.status(code).json({ message });

app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!password || password.length < 6) return fail(res, 400, "Password needs 6+ characters");
  await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ message: "Registered" });
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return fail(res, 401, "Wrong email or password");
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, role: user.role, name: user.name });
});

function auth(req, res, next) {
  try {
    req.user = jwt.verify(req.headers.authorization?.split(" ")[1], process.env.JWT_SECRET);
    next();
  } catch { fail(res, 401, "Please log in"); }
}
const only = (role) => (req, res, next) => req.user.role === role ? next() : fail(res, 403, "Not allowed");
const pick = ({ area, landmark, description, wasteType } = {}) => ({ area, landmark, description, wasteType });
const mine = (req) => ({ _id: req.params.id, reportedBy: req.user.id, status: "Reported" });

app.post("/api/reports", auth, only("user"), async (req, res) =>
  res.status(201).json(await Report.create({ ...pick(req.body), reportedBy: req.user.id })));

app.get("/api/reports", auth, async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { reportedBy: req.user.id };
  res.json(await Report.find(filter).populate("reportedBy", "name").sort({ date: -1 }));
});

app.put("/api/reports/:id", auth, only("user"), async (req, res) => {
  const r = await Report.findOneAndUpdate(mine(req), pick(req.body), { new: true, runValidators: true });
  r ? res.json(r) : fail(res, 403, "Only your own Reported items can be edited");
});

app.patch("/api/reports/:id/status", auth, only("admin"), async (req, res) => {
  const next = { Reported: "In Progress", "In Progress": "Collected" };
  const r = await Report.findById(req.params.id);
  if (!r) return fail(res, 404, "Report not found");
  if (next[r.status] !== req.body?.status) return fail(res, 400, "Invalid status change");
  r.status = req.body.status;
  res.json(await r.save());
});

app.delete("/api/reports/:id", auth, async (req, res) => {
  const r = await Report.findOneAndDelete(req.user.role === "admin" ? { _id: req.params.id } : mine(req));
  r ? res.json({ message: "Deleted" }) : fail(res, 403, "Cannot delete this report");
});

app.patch("/api/reports/:id/feedback", auth, only("user"), async (req, res) => {
  const rating = Number(req.body?.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail(res, 400, "Rating must be 1 to 5");
  const feedback = String(req.body.feedback || "").slice(0, 300);
  const r = await Report.findOneAndUpdate(
    { _id: req.params.id, reportedBy: req.user.id, status: "Collected", rating: { $exists: false } },
    { rating, feedback }, { new: true, runValidators: true });
  r ? res.json(r) : fail(res, 403, "Feedback can be given once, on your own Collected report");
});

app.use((err, req, res, next) =>
  fail(res, err.code === 11000 || ["ValidationError", "CastError"].includes(err.name) ? 400 : 500,
    err.code === 11000 ? "Email already registered" : err.message));
 
app.get("/api/stats", async (req, res) => {
  const rows = await Report.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]);
  const count = (s) => rows.find((r) => r._id === s)?.n || 0;
  res.json({ Reported: count("Reported"), "In Progress": count("In Progress"), Collected: count("Collected") });
});    

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log("Server running"));
