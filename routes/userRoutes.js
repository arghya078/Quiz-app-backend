const express = require("express");
const {
  getProfile,
  getAllUsers,
  getUserById,
  updateProfile,
  deleteUser,
} = require("../controllers/userController");
const { protect, authorize } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const router = express.Router();

// 📌 User can view own profile
router.get("/me", protect, authorize("User", "Admin"), getProfile);

// 📌 Admin: Get all users
router.get("/getAll", protect, authorize("Admin"), getAllUsers);

// 📌 Admin Get single user by ID
router.get("/:id", protect, authorize("Admin"), getUserById);

// User and Admin Update their own profile
router.put(
  "/update",
  protect,
  authorize("User", "Admin"),
  upload.single("profilePic"),
  updateProfile
);

// 📌 Admin: Delete any user
router.delete("/delete/:id", protect, authorize("Admin"), deleteUser);

module.exports = router;

