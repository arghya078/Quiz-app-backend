const Question = require("../models/Question");
const mongoose = require("mongoose");

// Create a question
exports.createQuestion = async (req, res) => {
  try {
    const { text, options, correctAnswer, categories } = req.body;

    const question = await Question.create({
      text,
      options,
      correctAnswer,
      categories,
    });

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all questions of a specific category
exports.getQuestionsByCategory = async (req, res) => {
  try {
    const categoryId = new mongoose.Types.ObjectId(req.params.id);

    const questions = await Question.aggregate([
      { $match: { categories: categoryId } },
      {
        $project: {
          text: 1,
          options: 1,
        },
      },
    ]);

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all questions (Admin only)
exports.getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
