import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiInstance = axios.create({
  baseURL: API_BASE,
});

apiInstance.interceptors.request.use((config) => {
  const openAIKey = localStorage.getItem('openai_api_key');
  const edenAIKey = localStorage.getItem('edenai_api_key');
  const biodigitalKey = localStorage.getItem('biodigital_api_key');

  if (openAIKey) {
    config.headers['x-openai-api-key'] = openAIKey;
  }
  if (edenAIKey) {
    config.headers['x-edenai-api-key'] = edenAIKey;
  }
  if (biodigitalKey) {
    config.headers['x-biodigital-api-key'] = biodigitalKey;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

/**
 * API service for backend communication.
 */
const api = {
  // Sessions
  getSessions: () => apiInstance.get('/sessions'),
  getSession: (id) => apiInstance.get(`/sessions/${id}`),
  createSession: (data) => apiInstance.post('/sessions', data),
  updateSession: (id, data) => apiInstance.put(`/sessions/${id}`, data),
  deleteSession: (id) => apiInstance.delete(`/sessions/${id}`),

  // Reports
  getReports: () => apiInstance.get('/reports'),
  uploadReport: (data) => apiInstance.post('/reports/upload', data),
  analyzeReport: (id, data) => apiInstance.post(`/reports/${id}/analyze`, data),

  // AI
  explain: (prompt) => apiInstance.post('/ai/explain', { prompt }),
  chat: (message, context) => apiInstance.post('/ai/chat', { message, context }),
  simplify: (text) => apiInstance.post('/ai/simplify', { text }),
  analyzeReportImage: (image, question, pageText) => apiInstance.post('/ai/analyze-report', { image, question, pageText }),
  analyzeReportText: (text) => apiInstance.post('/ai/analyze-report-text', { text }),

  // Health
  health: () => apiInstance.get('/health'),
};

export default api;
