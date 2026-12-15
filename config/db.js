import mongoose from "mongoose";

async function connectDB() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("Mongo Db is connected successfully");
    })
    .catch((e) => {
      console.log("Mongo db is unable to connect: ", e.message);
    });
}

async function disconnectDB() {
  await mongoose.connection.close();
}

export { connectDB, disconnectDB };
