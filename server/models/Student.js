const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  program: { type: String, default: 'Bachelor of Science in Information Technology' },
  yearOfStudy: { type: Number, enum: [1, 2, 3, 4], default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
