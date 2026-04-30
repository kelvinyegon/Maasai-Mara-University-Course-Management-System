const mongoose = require('mongoose');

const lecturerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'Lecturer' },
  office: String,
  specialization: String
}, { timestamps: true });

module.exports = mongoose.model('Lecturer', lecturerSchema);
