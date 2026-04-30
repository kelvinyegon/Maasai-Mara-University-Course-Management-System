const Registration = require('../models/Registration');

exports.registerCourses = async (req, res) => {
  const { courses, academicYear, semester } = req.body;
  const registration = await Registration.create({ student: req.user._id, courses, academicYear, semester });
  res.status(201).json(await registration.populate('courses'));
};

exports.myRegistrations = async (req, res) => {
  const registrations = await Registration.find({ student: req.user._id }).populate('courses').sort('-createdAt');
  res.json(registrations);
};

exports.allRegistrations = async (req, res) => {
  const registrations = await Registration.find().populate('student', 'fullName email admissionNumber').populate('courses').sort('-createdAt');
  res.json(registrations);
};
