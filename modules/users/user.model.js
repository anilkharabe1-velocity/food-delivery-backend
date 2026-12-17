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

// this code will never send a password hash in API response
userSchema.set("toJSON", {
  transform(doc, ret) {
    delete doc.passwordHash;
    return ret;
  },
});

const User = mongoose.model("User", userSchema);
export default User;
