// Questions model

const mongoose = require("mongoose");
const QuestionSchema = new mongoose.Schema({
  title: String,
  description: String,
  difficulty: String,
  testCases: [{ input: String, expectedOutput: String }],
});

module.export = mongoose.model("Question", QuestionSchema);
