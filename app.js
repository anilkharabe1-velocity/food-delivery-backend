import express from "express";
import helmet from "helmet";
import cors from "cors";
import userRoute from "./modules/users/user.router.js";
import restaurantRoute from "./modules/restaurant/restaurant.router.js";
import menuItemRoute from "./modules/menuItem/menuItem.router.js";
import authRoute from "./modules/auth/auth.router.js";
import cartRoute from "./modules/cart/cart.router.js";
import errorHandler from "./middleware/errorHandler.js";
import responseHandler from "./middleware/responseHandler.js";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// application level middleware
app.use(express.json());
app.use(helmet());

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
app.use("/menuitem", menuItemRoute);
app.use("/cart", cartRoute);

// after all the routes
// application-level middleware
app.use(errorHandler);

export default app;
