import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import {
  getCart,
  clearCart,
  updateCartItem,
  deleteCartItem,
} from "./cart.controller.js";

const router = Router();

// router level middleware
router.use(authMiddleware);

router.get("/", getCart);
router.delete("/", clearCart);
router.patch("/items/:itemId", updateCartItem);
router.delete("/items/:itemId", deleteCartItem);

export default router;
