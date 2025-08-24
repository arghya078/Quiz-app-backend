const express = require("express");
const { createCategory, getCategoriesWithQuestionCount } = require("../controllers/categoryController");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/create", protect, authorize("Admin"), createCategory); // Admin create category
router.get("/getAll", getCategoriesWithQuestionCount);   // List with question count

module.exports = router;
