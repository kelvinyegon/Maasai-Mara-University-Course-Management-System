const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, async (req, res) => {
  const courses = await Course.find({ isActive: true })
    .populate("department lecturer", "name code fullName email")
    .sort("year semester code");

  res.json({ courses });
});

router.post("/", protect, authorize("admin"), async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

router.put("/:id", protect, authorize("admin"), async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });

  res.json(course);
});

router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  await Course.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ message: "Course deleted" });
});

module.exports = router;