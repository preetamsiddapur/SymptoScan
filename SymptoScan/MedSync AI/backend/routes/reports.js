const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// GET /api/reports - List all reports
router.get('/', reportController.getAllReports);

// GET /api/reports/:id - Get report by ID
router.get('/:id', reportController.getReportById);

// POST /api/reports/upload - Upload a new report
router.post('/upload', reportController.uploadReport);

// POST /api/reports/:id/analyze - Analyze a specific section
router.post('/:id/analyze', reportController.analyzeSection);

// DELETE /api/reports/:id - Delete a report
router.delete('/:id', reportController.deleteReport);

module.exports = router;
