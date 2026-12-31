import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import {
  getCart,
  clearCart,
  updateCartItem,
  deleteCartItem,
  addCartItem,
} from "./cart.controller.js";

const router = Router();

// router level middleware
router.use(authMiddleware);

router.get("/", getCart);
router.post("/items", addCartItem);
router.delete("/", clearCart);
router.patch("/items/:itemId", updateCartItem);
router.delete("/items/:itemId", deleteCartItem);

export default router;
