import { HttpError } from "../common/errors.js";
import { getCartService, clearCartService } from "./cart.service.js";

export const getCart = async (req, res) => {
  // res.success();
  res.success(await getCartService(req.user.id));
};

export const clearCart = async (req, res) => {
  res.success(await clearCartService(req.user.id));
};
