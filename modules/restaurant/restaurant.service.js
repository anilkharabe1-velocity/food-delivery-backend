import Restaurant from "./restaurant.model.js";

export const getAllRestaurantService = async (query) => {
  const { limit, skip, sort, ...filter } = query;
  return await Restaurant.find(filter)
    .limit(Number(limit))
    .skip(Number(skip))
    .sort(sort); // 1/-1
};

export const createRestaurantService = async (data) =>
  await Restaurant.insertOne(data);

export const getRestaurantByIdService = async (id) =>
  await Restaurant.findById(id);

export const updateRestaurantByIdService = async (id, data) => {
  return await Restaurant.findByIdAndUpdate(id, data, {
    runValidators: true,
    returnDocument: "after",
  });
};

export const deleteRestaurantByIdService = async (id) =>
  await Restaurant.findByIdAndDelete(id);
