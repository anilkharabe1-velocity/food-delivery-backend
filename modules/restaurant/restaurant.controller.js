import mongoose from "mongoose";
import {
  createRestaurantService,
  getAllRestaurantService,
  getRestaurantByIdService,
  updateRestaurantByIdService,
  deleteRestaurantByIdService,
} from "./restaurant.service.js";

export const createRestaurant = async (req, res) => {
  try {
    const restaurant = await createRestaurantService(req.body);

    res.json({ success: true, data: restaurant });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRestaurants = async (req, res) => {
  try {
    const result = await getAllRestaurantService(req.query);
    res.status(200).send({ success: true, data: result });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Restaurant ID",
      });
    }

    const result = await getRestaurantByIdService(id);

    res.json({ success: true, response: result });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Restaurant ID",
      });
    }

    const restaurant = await updateRestaurantByIdService(id, req.body);

    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaurant not found with Id: " + id,
      });
    }

    res.status(200).json({ success: true, data: restaurant });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Restaurant ID",
      });
    }

    const restaurant = await deleteRestaurantByIdService(id);

    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaurant not found with Id: " + id,
      });
    }

    res.status(200).json({ success: true, response: restaurant });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
