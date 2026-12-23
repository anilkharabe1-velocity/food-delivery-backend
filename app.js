import express from "express";
import userRoute from "./modules/users/user.router.js";
import restaurantRoute from "./modules/restaurant/restaurant.router.js";
import authRoute from "./modules/auth/auth.router.js";
import errorHandler from "./middleware/errorHandler.js";
import responseHandler from "./middleware/responseHandler.js";
const app = express();

// application level middleware
app.use(express.json());

app.use(responseHandler);

app.get("/health", (req, res) => {
  res.json({
    status: "okey",
    message: "everything is fine",
  });
});

app.use("/user", userRoute);
app.use("/auth", authRoute);
app.use("/restaurant", restaurantRoute);

// after all the routes

app.use(errorHandler);

export default app;
