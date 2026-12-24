import MenuItem from "./menuItem.model.js";

export const getMenuByRestaurantService = async (restaurantId) => {
  return await MenuItem.find({ restaurantId });
};

export const createMenuItemService = async (restaurantId, data) => {
  return await MenuItem.create({ ...data, restaurantId: restaurantId });
};

export const getMenuItemByIdService = async (id) => await MenuItem.findById(id);

export const updateMenuItemByIdService = async (id, data) => {
  return await MenuItem.findByIdAndUpdate(id, data, {
    runValidators: true,
    returnDocument: "after",
  });
};

export const deleteMenuItemByIdService = async (id) =>
  await MenuItem.findByIdAndDelete(id);
