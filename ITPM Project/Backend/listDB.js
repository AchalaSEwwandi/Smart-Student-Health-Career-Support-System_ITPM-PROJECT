import mongoose from "mongoose";
import dotenv from "dotenv";

import User from "./models/User.js";
import Doctor from "./models/Doctor.js";
import Shop from "./models/Shop.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

const listData = async () => {
    try {
        console.log("Connecting to Database...");
        await mongoose.connect("mongodb+srv://admin:ITPMproject%40..2026@cluster0.8o9mmpy.mongodb.net/sshcs?retryWrites=true&w=majority&appName=Cluster0");
        console.log("Connected!\n");

        console.log("--- USERS ---");
        const users = await User.find({}).select("+password +email +role");
        users.forEach(u => {
            console.log("[" + u.role.toUpperCase() + "] " + u.name + " | Email: " + u.email + " | Hash Length: " + u.password.length);
        });

        console.log("\n--- SHOPS ---");
        const shops = await Shop.find({});
        shops.forEach(s => console.log(s.name + " - Location: " + s.location));

        console.log("\n--- PRODUCTS ---");
        const products = await Product.find({});
        products.forEach(p => console.log(p.name + " - Rs." + p.price + " [Shop ID: " + p.shop + "]"));

        console.log("\n--- DOCTORS ---");
        const doctors = await Doctor.find({});
        doctors.forEach(d => console.log("Doctor ID: " + d._id + " | Specialization: " + d.specialization));

        console.log("\nListing complete.");
        mongoose.connection.close();
    } catch(err) {
        console.error("Error listing database:", err);
        mongoose.connection.close();
    }
}

listData();

