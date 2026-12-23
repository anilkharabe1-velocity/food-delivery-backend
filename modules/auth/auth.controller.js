import "dotenv/config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { HttpError } from "../common/errors.js";
import { getUserByEmailService } from "../users/user.service.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    throw new HttpError(401, "Email and password is required");
  }

  const user = await getUserByEmailService(email);

  if (!user) {
    throw new HttpError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  // wrong password
  if (!isPasswordValid) {
    throw new HttpError(401, "Invalid email or password");
  }

  // login successfull: now create a jwt token

  const token = jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1hr",
    },
  );

  const data = {
    token,
    user,
  };

  res.success(data, { message: "login successfully" });
};
