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
  res.success(restaurant, { status: 201 });
};

export const getRestaurants = async (req, res) => {
  const result = await getAllRestaurantService(req.query);
  res.success(result);
};

export const getRestaurantById = async (req, res) => {
  const { id } = req.params;

  const result = await getRestaurantByIdService(id);

  res.success(result);
};

export const updateRestaurantById = async (req, res) => {
  const { id } = req.params;

  const restaurant = await updateRestaurantByIdService(id, req.body);

  if (!restaurant) {
    throw new HttpError(400, "Restaurant not found with Id: " + id);
  }

  res.success(restaurant);
};

export const deleteRestaurantById = async (req, res) => {
  const { id } = req.params;

  const restaurant = await deleteRestaurantByIdService(id);

  if (!restaurant) {
    throw new HttpError(400, "Restaurant not found with Id: " + id);
  }

  res.success(restaurant);
};
