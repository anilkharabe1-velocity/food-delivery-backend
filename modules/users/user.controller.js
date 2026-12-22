import bcrypt from "bcrypt";
import {
  createUserService,
  getAllUserService,
  getUserByIdService,
  updateUserByIdService,
  deleteUserByIdService,
} from "./user.service.js";
import { HttpError } from "../common/errors.js";

const ACCEPTABLE_ROLES = ["customer", "owner"];

export const registerUser = async (req, res) => {
  // throw Error("some error");

  const { password, role } = req.body;
  // encrypt

  if (typeof password !== "string" || password.length < 8) {
    throw new HttpError(400, "Password must be at least 8 characters");
  }

  if (!ACCEPTABLE_ROLES.includes(role)) {
    throw new HttpError(400, "Role must be customer or owner");
  }

  const encryptedPassword = await bcrypt.hash(password, 10);
  req.body.passwordHash = encryptedPassword;
  delete req.body.password;

  const user = await createUserService(req.body);

  res.json({ success: true, data: user });
};

export const getUsers = async (req, res) => {
  const result = await getAllUserService(req.query);
  res.status(200).send({ success: true, data });
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid User ID");
  }

  const result = await getUserByIdService(id);

  res.json({ success: true, response: result });
};

export const updateUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid User ID");
  }

  const user = await updateUserByIdService(id, req.body);

  if (!user) {
    throw new HttpError(400, "User not found with Id: " + id);
  }

  res.status(200).json({ success: true, data: user });
};

export const deleteUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid User ID");
  }

  const user = await deleteUserByIdService(id);

  if (!user) {
    throw new HttpError(400, "User not found with Id: " + id);
  }

  res.status(200).json({ success: true, response: user });
};
