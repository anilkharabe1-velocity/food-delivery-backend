import { Router } from "express";
import {
  registerUser,
  getUsers,
  getUserById,
  updateUserById,
  deleteUserById,
} from "./user.controller.js";

const router = Router();

router.post("/", registerUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.patch("/:id", updateUserById);
router.delete("/:id", deleteUserById);

export default router;
