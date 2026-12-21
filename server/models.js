import mongoose from "mongoose";
const req = { type: String, required: true, trim: true };
export const User = mongoose.model("User", new mongoose.Schema({
  name: req,
  email: { ...req, unique: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
}));
export const Report = mongoose.model("WasteReport", new mongoose.Schema({
  area: req,
  landmark: req,
  description: { ...req, minlength: 10 },
  wasteType: { type: String, required: true, enum: ["Household", "Plastic", "Construction", "Other"] },
  status: { type: String, enum: ["Reported", "In Progress", "Collected"], default: "Reported" },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
    rating: { type: Number, min: 1, max: 5 },
  feedback: { type: String, trim: true, maxlength: 300 },
}));
  
