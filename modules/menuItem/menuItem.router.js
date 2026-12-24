import { Router } from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import authorize from "../../middleware/authorize.js";
import authrorizedMenuOwnerMiddleware from "./menuItem.middleware.js";

import {
  createRestaurantMenuItem,
  getRestaurantMenuItem,
  getMenuItemById,
  updateMenuItemById,
  deleteMenuItemById,
} from "./menuItem.controller.js";

import validateObjectId from "../../middleware/validateObjectId.js";

const router = Router();

const validateId = validateObjectId("Manu item");

router.post(
  "/:id",
  authMiddleware,
  authorize("owner"),
  createRestaurantMenuItem,
);
router.get("/menuitemlist/:id", getRestaurantMenuItem);
router.get("/menuitem/:id", validateId, getMenuItemById);

router.patch(
  "/:id",
  authMiddleware,
  authorize("owner"),
  authrorizedMenuOwnerMiddleware,
  validateId,
  updateMenuItemById,
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("owner"),
  authrorizedMenuOwnerMiddleware,
  validateId,
  deleteMenuItemById,
);

export default router;
