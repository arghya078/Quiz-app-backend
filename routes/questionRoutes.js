const express = require("express");
const { createQuestion, getQuestionsByCategory, getAllQuestions } = require("../controllers/questionController");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/create", protect, authorize("Admin"), createQuestion);
router.get("/category/:id", protect, getQuestionsByCategory);
router.get("/getall", protect, authorize("Admin"), getAllQuestions);

module.exports = router;
