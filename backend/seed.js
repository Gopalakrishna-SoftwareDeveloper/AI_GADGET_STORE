import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Apple iPhone 16 Pro",
    brand: "Apple",
    category: "Smartphones",
    price: 119900,
    rating: 4.9,
    stock: 15,
    featured: true,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600",
    description: "Premium smartphone with advanced camera and powerful performance."
  },
  {
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Audio",
    price: 29990,
    rating: 4.8,
    stock: 20,
    featured: true,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    description: "Premium wireless headphones with noise cancellation."
  },
  {
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    price: 109900,
    rating: 4.9,
    stock: 10,
    featured: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    description: "Lightweight laptop for productivity and creative work."
  },
  {
    name: "Samsung Galaxy Watch",
    brand: "Samsung",
    category: "Wearables",
    price: 24999,
    rating: 4.6,
    stock: 12,
    featured: false,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Smart wearable with fitness tracking and notifications."
  },
  {
    name: "JBL Bluetooth Speaker",
    brand: "JBL",
    category: "Audio",
    price: 4999,
    rating: 4.5,
    stock: 25,
    featured: false,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Portable Bluetooth speaker with rich sound."
  },
  {
    name: "iPad Pro",
    brand: "Apple",
    category: "Tablets",
    price: 89900,
    rating: 4.8,
    stock: 8,
    featured: true,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    description: "Powerful tablet for creativity and everyday productivity."
  }
];

const seedData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Sample products inserted successfully!");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();