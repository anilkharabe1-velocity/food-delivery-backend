import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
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
    validate: {
      validator: Number.isInteger,
      message: "Quantity must be a whole number",
    },
  },
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
  },
  items: {
    type: [cartItemSchema],
    default: [],
  },
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
