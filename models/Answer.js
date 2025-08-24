const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  question: { type: mongoose.Schema.Types.ObjectId, ref: "Question", required: true },
  answer: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  timeZone: { type: String }, // user's time zone
});

module.exports = mongoose.model("Answer", answerSchema);
