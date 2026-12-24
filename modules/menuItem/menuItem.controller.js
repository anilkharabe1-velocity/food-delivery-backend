import {
  createMenuItemService,
  getMenuByRestaurantService,
  getMenuItemByIdService,
  updateMenuItemByIdService,
  deleteMenuItemByIdService,
} from "./menuItem.service.js";
import { HttpError } from "../common/errors.js";

export const createRestaurantMenuItem = async (req, res) => {
  // req.params.id => restaurantId
  res.success(await createMenuItemService(req.params.id, req.body), {
    status: 201,
  });
};

export const getRestaurantMenuItem = async (req, res) => {
  res.success(await getMenuByRestaurantService(req.params.id));
};

export const getMenuItemById = async (req, res) => {
  res.success(await getMenuItemByIdService(req.params.id));
};

export const updateMenuItemById = async (req, res) => {
  // req.params.id => menu item
  const menuItem = await updateMenuItemByIdService(req.params.id, req.body);

  if (!menuItem) {
    throw new HttpError(400, "Menu Item not found with Id: " + id);
  }

  res.success(menuItem);
};

export const deleteMenuItemById = async (req, res) => {
  const { id } = req.params;
  const menuItem = await deleteMenuItemByIdService(id);

  if (!menuItem) {
    throw new HttpError(400, "Menu Item not found with Id: " + id);
  }

  res.success(menuItem);
};
