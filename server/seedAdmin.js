import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { User } from "./models.js";
await mongoose.connect(process.env.MONGO_URI);
const { ADMIN_EMAIL: email, ADMIN_PASSWORD } = process.env;
await User.findOneAndUpdate({ email },
  { name: "Admin", email, role: "admin", password: await bcrypt.hash(ADMIN_PASSWORD, 10) }, { upsert: true });
console.log("Admin ready");
await mongoose.disconnect();
