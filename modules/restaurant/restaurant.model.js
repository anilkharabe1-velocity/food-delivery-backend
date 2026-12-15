import mongoose from "mongoose";
import { addressSchema } from "../common/schemas.js";

const restaurantSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    trim: true,
    required: true,
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  address: { type: addressSchema },
  cuisine: {
    type: [String],
    default: [],
  },
  costForTwo: {
    type: Number,
    required: true,
  },
  imageURL: {
    type: String,
    trim: true,
  },
  estimateTime: {
    type: Number,
    min: 0,
    default: 30,
  },
});

const Restaurant = mongoose.model("restaurant", restaurantSchema);
export default Restaurant;
