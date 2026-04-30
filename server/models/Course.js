const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, uppercase: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  year: { type: Number, enum: [1, 2, 3, 4], required: true },
  semester: { type: Number, enum: [1, 2], required: true },
  credits: { type: Number, default: 3 },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  lecturer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
