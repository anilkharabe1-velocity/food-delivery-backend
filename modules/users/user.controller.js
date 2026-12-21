import bcrypt from "bcrypt";
import {
  createUserService,
  getAllUserService,
  getUserByIdService,
  updateUserByIdService,
  deleteUserByIdService,
} from "./user.service.js";

const ACCEPTABLE_ROLES = ["customer", "owner"];

export const registerUser = async (req, res) => {
  // throw Error("some error");

  try {
    const { password, role } = req.body;
    // encrypt

    if (typeof password !== "string" || password.length < 8) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    if (!ACCEPTABLE_ROLES.includes(role)) {
      res.status(400).json({
        success: false,
        message: "Role must be customer or owner",
      });
    }

    const encryptedPassword = await bcrypt.hash(password, 10);
    req.body.passwordHash = encryptedPassword;
    delete req.body.password;

    const user = await createUserService(req.body);

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const result = await getAllUserService(req.query);
    res.status(200).send({ success: true, data: result });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });
    }

    const result = await getUserByIdService(id);

    res.json({ success: true, response: result });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });
    }

    const user = await updateUserByIdService(id, req.body);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found with Id: " + id,
      });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID",
      });
    }

    const user = await deleteUserByIdService(id);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found with Id: " + id,
      });
    }

    res.status(200).json({ success: true, response: user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
