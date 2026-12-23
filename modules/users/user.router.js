import { Router } from "express";
import {
  registerUser,
  getUsers,
  getUserById,
  updateUserById,
  deleteUserById,
} from "./user.controller.js";
import validateObjectId from "../../middleware/validateObjectId.js";

const router = Router();

const validateId = validateObjectId("User");

router.post("/", registerUser);
router.get("/", getUsers);
router.get("/:id", validateId, getUserById);
router.patch("/:id", validateId, updateUserById);
router.delete("/:id", validateId, deleteUserById);

export default router;
