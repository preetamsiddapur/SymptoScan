const aiService = require('../services/aiService');

const aiController = {
  // POST /api/ai/explain — Generate explanation for medical terms
  generateExplanation: async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ success: false, message: 'Prompt is required' });
      }

      const apiKey = req.headers['x-openai-api-key'] || process.env.OPENAI_API_KEY;
      const result = await aiService.generateMedicalExplanation(prompt, apiKey);
      res.json({
        success: true,
        data: {
          prompt,
          explanation: result.explanation,
          model: result.model,
          generatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error in generateExplanation:', error);
      res.status(500).json({ success: false, message: 'Failed to generate explanation', error: error.message });
    }
  },

  // POST /api/ai/chat — Interactive chat
  chat: async (req, res) => {
    try {
      const { message, context } = req.body;
      if (!message) {
        return res.status(400).json({ success: false, message: 'Message is required' });
      }

      const apiKey = req.headers['x-openai-api-key'] || process.env.OPENAI_API_KEY;
      const result = await aiService.chatWithAI(message, context, apiKey);
      res.json({
        success: true,
        data: {
          userMessage: message,
          aiResponse: result.response,
          generatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error in chat:', error);
      res.status(500).json({ success: false, message: 'Failed to complete chat', error: error.message });
    }
  },

  // POST /api/ai/simplify — Simplify medical terminology
  simplifyTerminology: async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ success: false, message: 'Text is required' });
      }

      const apiKey = req.headers['x-openai-api-key'] || process.env.OPENAI_API_KEY;
      const result = await aiService.simplifyMedicalText(text, 'basic', apiKey);
      res.json({
        success: true,
        data: {
          original: text,
          simplified: result.simplified,
          generatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error in simplifyTerminology:', error);
      res.status(500).json({ success: false, message: 'Failed to simplify text', error: error.message });
    }
  },

  // POST /api/ai/analyze-report — Analyze report image
  analyzeReport: async (req, res) => {
    try {
      const { image, question, pageText } = req.body;
      if (!image || !question) {
        return res.status(400).json({ success: false, message: 'Image and question are required' });
      }

      const openAIKey = req.headers['x-openai-api-key'] || process.env.OPENAI_API_KEY;
      const edenAIKey = req.headers['x-edenai-api-key'] || process.env.EDENAI_API_KEY;

      const result = await aiService.analyzeReportImage(
        image, 
        question, 
        pageText,
        openAIKey, 
        edenAIKey
      );
      res.json({
        success: true,
        data: {
          answer: result.answer,
          provider: result.provider,
          generatedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('Error in analyzeReport:', error);
      res.status(500).json({ success: false, message: 'Failed to analyze report', error: error.message });
    }
  },

  // POST /api/ai/analyze-report-text - Analyze report text
  analyzeReportText: async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ success: false, message: 'Text is required' });
      }

      const openAIKey = req.headers['x-openai-api-key'] || process.env.OPENAI_API_KEY;
      const edenAIKey = req.headers['x-edenai-api-key'] || process.env.EDENAI_API_KEY;

      const result = await aiService.analyzeReportText(text, openAIKey, edenAIKey);
      res.json({
        success: true,
        data: result.data,
        provider: result.provider,
        generatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error in analyzeReportText:', error);
      res.status(500).json({ success: false, message: 'Failed to analyze report text', error: error.message });
    }
  }
};

module.exports = aiController;
