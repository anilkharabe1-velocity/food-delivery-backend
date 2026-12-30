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

async function getCartDetails(userId, itemId) {
  const cart = await Cart.findOne({ userId });

  const cartItem = cart.items.find((item) => {
    return item.menuItemId.equals(itemId);
  });
  return { cart, cartItem };
}

export const updateCartItemService = async (userId, itemId, body) => {
  const { qty } = body;

  const { cart, cartItem } = await getCartDetails(userId, itemId);

  cartItem.qty = qty;
  await cart.save();

  return cart;
};

export const deleteCartItemService = async (userId, itemId) => {
  const { cart, cartItem } = await getCartDetails(userId, itemId);

  cartItem.deleteOne();

  if (cart.items.length === 0) {
    cart.restaurantId = undefined;
  }

  await cart.save();
};
