import mongoose from "mongoose";
import { HttpError } from "../modules/common/errors.js";

const toHttpError = (err) => {
  if (err instanceof HttpError) return err;

  // 400 - client
  if (err instanceof mongoose.Error) {
    return new HttpError(400, err.message);
  }

  // 500 - server
  return new HttpError(500, err.message);
};

const errorHandler = (err, req, res, next) => {
  const { status, message } = toHttpError(err);
  if (status >= 500) {
    console.error("Error: ", err);
  }

  res.status(status).json({
    success: false,
    message,
  });
};

export default errorHandler;
