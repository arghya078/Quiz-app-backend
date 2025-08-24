const Answer = require("../models/Answer");
const Question = require("../models/Question");
const mongoose = require("mongoose");

// Submit answer
exports.submitAnswer = async (req, res) => {
  try {
    const { questionId, answer, timeZone } = req.body;

    const newAnswer = await Answer.create({
      user: req.user._id,
      question: questionId,
      answer,
      timeZone,
    });

    res.status(201).json(newAnswer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search by question with user's answer & submit time
exports.searchQuestionWithAnswer = async (req, res) => {
  try {
    const searchText = req.query.q;

    const results = await Question.aggregate([
      { $match: { text: { $regex: searchText, $options: "i" } } },
      {
        $lookup: {
          from: "answers",
          let: { qid: "$_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$question", "$$qid"] } } },
            { $match: { user: req.user._id } },
            {
              $project: {
                answer: 1,
                submittedAt: {
                  $dateToString: {
                    format: "%Y-%m-%d %H:%M:%S",
                    date: "$submittedAt",
                    timezone: "$timeZone",
                  },
                },
              },
            },
          ],
          as: "userAnswers",
        },
      },
      { $unwind: { path: "$userAnswers", preserveNullAndEmptyArrays: true } },
    ]);

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
