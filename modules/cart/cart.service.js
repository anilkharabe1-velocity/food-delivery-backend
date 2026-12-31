import Cart from "./cart.model.js";
import { HttpError } from "../common/errors.js";
import { getMenuItemByIdService } from "../menuItem/menuItem.service.js";

export const getCartService = async (user_Id) => {
  const cart = await Cart.findOne({ userId: user_Id }).populate(
    "items.menuItemId",
  );
  return cart;
};

export const addCartItemService = async (userId, body) => {
  const { menuItemId, qty } = body;
  const menuItemDetails = await getMenuItemByIdService(menuItemId);
  const restaurantId = menuItemDetails.restaurantId;

  const cart = (await Cart.findOne({ userId })) ?? new Cart({ userId });

  if (cart.items.length > 0 && !restaurantId.equals(cart.restaurantId)) {
    throw new HttpError(
      409,
      "Your cart has items from another restaurant. Clear the cart first",
    );
  }

  const existing = cart.items.find((item) => {
    return item.menuItemId.toString() === menuItemId.toString();
  });

  if (existing) {
    existing.qty += qty;
  } else {
    cart.items.push({ menuItemId, qty });
  }

  await cart.save();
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
