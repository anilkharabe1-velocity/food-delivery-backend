import { HttpError } from "../common/errors.js";
import {
  getCartService,
  clearCartService,
  updateCartItemService,
  deleteCartItemService,
  addCartItemService,
} from "./cart.service.js";

export const getCart = async (req, res) => {
  // res.success();
  res.success(await getCartService(req.user.id));
};

export const addCartItem = async (req, res) => {
  res.success(await addCartItemService(req.user.id, req.body));
};

export const clearCart = async (req, res) => {
  res.success(await clearCartService(req.user.id));
};

export const updateCartItem = async (req, res) => {
  res.success(
    await updateCartItemService(req.user.id, req.params.itemId, req.body),
  );
};

export const deleteCartItem = async (req, res) => {
  res.success(await deleteCartItemService(req.user.id, req.params.itemId));
};
