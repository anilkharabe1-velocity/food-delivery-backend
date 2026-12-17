import bcrypt from "bcrypt";
import User from "./user.model.js";

const ACCEPTABLE_ROLES = ["customer", "owner"];

export const registerUser = async (req, res) => {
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

    const user = await User.create(req.body);

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
