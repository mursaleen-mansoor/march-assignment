const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);