import Cart from "./cart.model.js";

export const getCartService = async (user_Id) => {
  const cart = await Cart.findOne({ userId: user_Id }).populate(
    "items.menuItemId",
  );
  return cart;
};

export const clearCartService = async (userId) => {
  await Cart.deleteOne({ userId });
};
