const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/explain - Generate medical explanation
router.post('/explain', aiController.generateExplanation);

// POST /api/ai/chat - Chat with AI about medical topics
router.post('/chat', aiController.chat);

// POST /api/ai/simplify - Simplify medical terminology
router.post('/simplify', aiController.simplifyTerminology);

// POST /api/ai/analyze-report - Analyze a report image and answer a question
router.post('/analyze-report', aiController.analyzeReport);

// POST /api/ai/analyze-report-text - Analyze a report text and extract structure
router.post('/analyze-report-text', aiController.analyzeReportText);

module.exports = router;
