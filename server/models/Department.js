const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  school: { type: String, required: true },
  name: { type: String, required: true, unique: true },
  code: { type: String, required: true, uppercase: true, unique: true },
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
