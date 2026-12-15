import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";

dotenv.config();

async function start() {
  connectDB();
  app.listen(process.env.PORT, () => {
    console.log(`API is running on http://localhost:${process.env.PORT}`);
  });
}

start();
