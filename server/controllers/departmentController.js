const Department = require('../models/Department');
exports.getDepartments = async (req, res) => res.json(await Department.find().sort('name'));
exports.createDepartment = async (req, res) => res.status(201).json(await Department.create(req.body));
exports.updateDepartment = async (req, res) => res.json(await Department.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.deleteDepartment = async (req, res) => { await Department.findByIdAndDelete(req.params.id); res.json({ message: 'Department deleted' }); };
