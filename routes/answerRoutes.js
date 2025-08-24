const express = require("express");
const { submitAnswer, searchQuestionWithAnswer } = require("../controllers/answerController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/submit", protect, submitAnswer);
router.get("/search", protect, searchQuestionWithAnswer);

module.exports = router;
