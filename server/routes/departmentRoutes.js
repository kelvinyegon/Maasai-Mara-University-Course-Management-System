const express = require('express');
const ctrl = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, ctrl.getDepartments);
router.post('/', protect, authorize('admin'), ctrl.createDepartment);
router.put('/:id', protect, authorize('admin'), ctrl.updateDepartment);
router.delete('/:id', protect, authorize('admin'), ctrl.deleteDepartment);
module.exports = router;
