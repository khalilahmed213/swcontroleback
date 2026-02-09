const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// Get all agents (admin only)
router.get('/', verifyToken, authorizeRoles('admin'), agentController.getAgents);

// Create a new agent (admin only)
router.post('/', verifyToken, authorizeRoles('admin'), agentController.createAgent);

// Update an agent (admin only)
router.put('/:id', verifyToken, authorizeRoles('admin'), agentController.updateAgent);

// Delete an agent (admin only)
router.delete('/:id', verifyToken, authorizeRoles('admin'), agentController.deleteAgent);

// Get agent information (admin only)
router.get('/userinfo', verifyToken, authorizeRoles('employe'), agentController.AgentInfo);

// Get all employee users (admin only)
router.get('/allagents', verifyToken, authorizeRoles('admin'), agentController.getEmployeUsers);

module.exports = router;
