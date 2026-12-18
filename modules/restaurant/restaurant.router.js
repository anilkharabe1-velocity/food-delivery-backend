import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import {
  createRestaurant,
  getRestaurants,
  getRestaurantById,
  updateRestaurantById,
  deleteRestaurantById,
} from "./restaurant.controller.js";

const router = Router();

router.post("/", authMiddleware, createRestaurant);
router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);
router.patch("/:id", authMiddleware, updateRestaurantById);
router.delete("/:id", authMiddleware, deleteRestaurantById);

export default router;
