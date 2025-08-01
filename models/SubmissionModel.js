// Submission model

const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  code: String,
  languageId: Number,
  result: Object,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Submission", SubmissionSchema);
