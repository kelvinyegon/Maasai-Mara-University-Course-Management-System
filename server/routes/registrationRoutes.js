const express = require('express');
const ctrl = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();
router.post('/', protect, authorize('student'), ctrl.registerCourses);
router.get('/mine', protect, authorize('student'), ctrl.myRegistrations);
router.get('/', protect, authorize('admin'), ctrl.allRegistrations);
module.exports = router;
