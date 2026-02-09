const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET all schedules
router.get('/', verifyToken, authorizeRoles('admin'), scheduleController.getAllSchedules);

// POST create a new schedule
router.post('/', verifyToken, authorizeRoles('admin'), scheduleController.createSchedule);

// PUT update a schedule
router.put('/:id', verifyToken, authorizeRoles('admin'), scheduleController.updateSchedule);

// DELETE delete a schedule
router.delete('/:id', verifyToken, authorizeRoles('admin'), scheduleController.deleteSchedule);

// GET the currently selected schedule
router.get('/getisselectedschedule', verifyToken, authorizeRoles('employe'), scheduleController.getCurrentSchedule);

// GET Ramadan schedule information
router.get('/getisramadan', verifyToken, authorizeRoles('admin', 'employe'), scheduleController.isRamadanSchedule);

module.exports = router;