import mongoose from "mongoose";
import { HttpError } from "../modules/common/errors.js";

const validateObjectId = (resourceName) => {
  return (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new HttpError(400, `Invalid ${resourceName} ID`);
    }
    next();
  };
};

export default validateObjectId;
