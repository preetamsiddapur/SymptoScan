const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');

// GET /api/sessions - List all sessions
router.get('/', sessionController.getAllSessions);

// GET /api/sessions/:id - Get session by ID
router.get('/:id', sessionController.getSessionById);

// POST /api/sessions - Create a new session
router.post('/', sessionController.createSession);

// PUT /api/sessions/:id - Update a session
router.put('/:id', sessionController.updateSession);

// DELETE /api/sessions/:id - Delete a session
router.delete('/:id', sessionController.deleteSession);

module.exports = router;
