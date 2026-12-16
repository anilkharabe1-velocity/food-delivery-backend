import "dotenv/config";
import User from "../modules/users/user.model.js";
import Restaurant from "../modules/restaurant/restaurant.model.js";
import { connectDB } from "../config/db.js";

async function seed() {
  await connectDB();
  await User.deleteMany();
  const [owner] = await User.create([
    {
      name: "Sample Name",
      email: "sample@gmail.com",
      phone: "9283767125",
      passwordHash: "paslsjflskdfsykahsdf",
      address: [
        {
          street: "Sample Street",
          city: "Sample city",
          state: "Sample State",
          pincode: "823754",
        },
      ],
      role: "owner",
    },
  ]);
  console.log("owner", owner);

  await Restaurant.deleteMany();
  const [udupi] = await Restaurant.create([
    {
      ownerId: owner._id,
      name: "Udupi Bhavan",
      rating: 4.3,
      address: {
        street: "Sample Street",
        city: "Sample city",
        state: "Sample State",
        pincode: "823754",
      },
      cuisine: ["Sount Indian", "North Indian"],
      costForTwo: 500,
      estimateTime: 20,
    },
  ]);

  console.log("udupi", udupi);
}

seed();
