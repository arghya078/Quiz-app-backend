// seed.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const adminExists = await User.findOne({ email: "admin@example.com" });

    if (adminExists) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    const admin = new User({
      name: "Arghya Admin",
      email: "admin@gmail.com",
      password: "123456", // 🔒 will be hashed by pre("save") hook
      role: "Admin",
      isVerified: true,
    });

    await admin.save();

    console.log("✅ Admin user created successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
