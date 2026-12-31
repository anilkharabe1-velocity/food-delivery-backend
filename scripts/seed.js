import "dotenv/config";
import bcrypt from "bcrypt";
import User from "../modules/users/user.model.js";
import Restaurant from "../modules/restaurant/restaurant.model.js";
import MenuItem from "../modules/menuItem/menuItem.model.js";
import Order from "../modules/orders/order.model.js";
import Cart from "../modules/cart/cart.model.js";
import { connectDB, disconnectDB } from "../config/db.js";

async function seed() {
  await connectDB();
  await User.deleteMany();

  const password = "Password@123";
  const encryptedPassword = await bcrypt.hash(password, 10);

  const [owner, customer] = await User.create([
    {
      name: "Sample Name",
      email: "sample@gmail.com",
      phone: "9283767125",
      passwordHash: encryptedPassword,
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
    {
      name: "Shweta Singh",
      email: "shweta@gmail.com",
      phone: "9287671234",
      passwordHash: encryptedPassword,
      address: [
        {
          street: "Karve Nagar",
          city: "Pune",
          state: "Maharashtra",
          pincode: "823754",
        },
      ],
      role: "customer",
    },
  ]);
  console.log("owner", owner);
  console.log("customer", customer);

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

  await MenuItem.deleteMany();
  const [menuItem] = await MenuItem.create([
    {
      restaurantId: udupi._id,
      category: "South Indian",
      name: "Idali",
      description: "Delicious South Indian breakfast item",
      price: 50,
      isVeg: true,
      imgURL:
        "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/idli-recipe.jpg",
      rating: 4.5,
    },
    {
      restaurantId: udupi._id,
      category: "South Indian",
      name: "Dosa",
      description: "Delicious South Indian breakfast item",
      price: 100,
      isVeg: true,
      imgURL:
        "https://media-cdn2.greatbritishchefs.com/media/cqfbszpf/pali-hill0064-selects.whqc_1800x1200q90.webp",
      rating: 4.5,
    },
  ]);
  console.log("menuItem", menuItem);

  await Order.deleteMany();
  const [orders] = await Order.create([
    {
      userId: owner._id,
      restaurantId: udupi._id,
      items: [
        {
          menuItemId: menuItem._id,
          qty: 2,
          price: 100,
          name: "Idali",
        },
      ],
      amount: 300,
      status: "CREATED",
      address: {
        street: "Sample Street",
        city: "Sample city",
        state: "Sample State",
        pincode: "823754",
      },
    },
  ]);

  console.log("orders", orders);

  await Cart.deleteMany();
  const [cart] = await Cart.create([
    // {
    //   userId: owner._id,
    //   restaurantId: udupi._id,
    //   items: [
    //     {
    //       menuItemId: menuItem._id,
    //       qty: 2,
    //     },
    //   ],
    // },
    {
      userId: customer._id,
      restaurantId: udupi._id,
      items: [
        {
          menuItemId: menuItem._id,
          qty: 5,
        },
      ],
    },
  ]);
  console.log("cart", cart);

  await disconnectDB();
}

seed();
