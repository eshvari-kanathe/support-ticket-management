
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");

const seedUser = async () => {
  try {
    await connectDB();

    const name = process.env.TEST_USER_NAME;
    const email = process.env.TEST_USER_EMAIL?.toLowerCase();
    const password = process.env.TEST_USER_PASSWORD;

    if (!name || !email || !password) {
      throw new Error("Test user details are missing in .env");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Test user already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    console.log("Default test user created successfully!");
    console.log("Email:", email);
  } catch (error) {
    console.error("Error creating test user:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedUser();
