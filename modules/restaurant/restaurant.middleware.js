import { getRestaurantByIdService } from "./restaurant.service.js";

const authrorizedRestaurantOwner = async (req, res, next) => {
  const { id } = req.params;
  if (req.user.role === "admin") {
    return next();
  }

  const restaurant = await getRestaurantByIdService(id);

  if (restaurant && restaurant.ownerId.toString !== req.user.id) {
    return res.status(401).json({
      success: false,
      message: `You are not authorise to perform this operation. 
        You are only manage your own restaurant`,
    });
  }
  next();
};

export default authrorizedRestaurantOwner;
