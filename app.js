import express from "express";
import userRoute from "./modules/users/user.router.js";
import authRoute from "./modules/auth/auth.router.js";

const app = express();

// application level middleware
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "okey",
    message: "everything is fine",
  });
});

app.use("/user", userRoute);
app.use("/auth", authRoute);

export default app;
