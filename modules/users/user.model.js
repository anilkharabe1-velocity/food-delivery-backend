import mongoose from "mongoose";
import { addressSchema } from "../common/schemas.js";

const ROLES = ["customer", "owner", "admin"];

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxLength: 80,
  },
  photoUrl: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email address"],
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    match: [/^[0-9]{10}$/, "Invalid mobile number"],
  },
  passwordHash: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ROLES,
    default: "customer",
  },
  address: { type: [addressSchema], default: [] },
});

const User = mongoose.model("users", userSchema);
export default User;
