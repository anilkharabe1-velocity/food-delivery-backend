import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import authorize from "../../middleware/authorize.js";
import authorizedResOnwerMiddleware from "./restaurant.middleware.js";
import {
  createRestaurant,
  getRestaurants,
  getRestaurantById,
  updateRestaurantById,
  deleteRestaurantById,
} from "./restaurant.controller.js";
import validateObjectId from "../../middleware/validateObjectId.js";

const router = Router();

const validateId = validateObjectId("Restaurant");

router.post("/", authMiddleware, authorize("owner", "admin"), createRestaurant);
router.get("/", getRestaurants);
router.get("/:id", validateId, getRestaurantById);

router.patch(
  "/:id",
  authMiddleware,
  authorize("owner", "admin"),
  authorizedResOnwerMiddleware,
  validateId,
  updateRestaurantById,
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("owner", "admin"),
  authorizedResOnwerMiddleware,
  validateId,
  deleteRestaurantById,
);

export default router;

// create
// owner + admin + authenitcate

// patch + delete
// owner + admin + authenitcate + authorizedResOwner;
