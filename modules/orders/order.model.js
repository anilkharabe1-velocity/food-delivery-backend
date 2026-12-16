import mongoose from "mongoose";
import { addressSchema } from "../common/schemas.js";

const ORDER_STATUS = [
  "CREATED",
  "DELIVERED",
  "CANCELLED",
  "TRANSIT",
  "PREPARING",
  "READY_FOR_PICK_UP",
  "PICK_UP",
  "OUT_FOR_DELIVERY",
];
const orderItemSchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "MenuItem",
    required: true,
  },
  qty: {
    type: Number,
    required: true,
    min: [1, "Quantity must be at least 1"],
    max: [10, "Quantity connot exceed 10"],
  },
  price: Number,
  name: {
    type: String,
    required: true,
  },
});

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
    required: true,
  },
  items: { type: [orderItemSchema] },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ORDER_STATUS,
    default: "CREATED",
  },
  address: { type: addressSchema },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
