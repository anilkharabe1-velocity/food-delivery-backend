import { getMenuItemByIdService } from "./menuItem.service.js";
import { getRestaurantByIdService } from "../restaurant/restaurant.service.js";
const authrorizedMenuOwner = async (req, res, next) => {
  const menuItem = await getMenuItemByIdService(req.params.id);
  // menuItem.restaurantId
  const restaurant = await getRestaurantByIdService(menuItem.restaurantId);

  if (restaurant && restaurant.ownerId.toString !== req.user.id) {
    return res.status(401).json({
      success: false,
      message: `You are not authorise to perform this operation. 
        You are only manage your own restaurant menu item`,
    });
  }
  next();
};

export default authrorizedMenuOwner;
