import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import { getCart, clearCart } from "./cart.controller.js";

const router = Router();

router.get("/", authMiddleware, getCart);
router.delete("/", authMiddleware, clearCart);

export default router;
