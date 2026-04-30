const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  academicYear: { type: String, required: true, default: '2026/2027' },
  semester: { type: Number, enum: [1, 2], required: true },
  status: { type: String, enum: ['registered', 'pending', 'cancelled'], default: 'registered' }
}, { timestamps: true });

module.exports = mongoose.model('Registration', registrationSchema);
