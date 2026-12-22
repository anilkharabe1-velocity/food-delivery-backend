import mongoose from "mongoose";
import {
  createRestaurantService,
  getAllRestaurantService,
  getRestaurantByIdService,
  updateRestaurantByIdService,
  deleteRestaurantByIdService,
} from "./restaurant.service.js";
import { HttpError } from "../common/errors.js";

export const createRestaurant = async (req, res) => {
  const restaurant = await createRestaurantService(req.body);
  res.json({ success: true, data: restaurant });
};

export const getRestaurants = async (req, res) => {
  const result = await getAllRestaurantService(req.query);
  res.status(200).send({ success: true, data: result });
};

export const getRestaurantById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid Restaurant ID");
  }

  const result = await getRestaurantByIdService(id);

  res.json({ success: true, response: result });
};

export const updateRestaurantById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid Restaurant ID");
  }

  const restaurant = await updateRestaurantByIdService(id, req.body);

  if (!restaurant) {
    throw new HttpError(400, "Restaurant not found with Id: " + id);
  }

  res.status(200).json({ success: true, data: restaurant });
};

export const deleteRestaurantById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid Restaurant ID");
  }

  const restaurant = await deleteRestaurantByIdService(id);

  if (!restaurant) {
    throw new HttpError(400, "Restaurant not found with Id: " + id);
  }

  res.status(200).json({ success: true, response: restaurant });
};
