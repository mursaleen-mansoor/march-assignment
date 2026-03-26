const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET all students
router.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// ADD student
router.post("/students", async (req, res) => {
  const student = new Student(req.body);
  const saved = await student.save();
  res.json(saved);
});

// UPDATE student
router.put("/students/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE student
router.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student Deleted" });
});

module.exports = router;