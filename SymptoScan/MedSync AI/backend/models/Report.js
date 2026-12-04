const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  patientName: { type: String, default: 'Anonymous' },
  reportType: { type: String, default: 'general' },
  fileUrl: String,
  analyses: [{
    question: String,
    section: String,
    answer: String,
    analyzedAt: { type: Date, default: Date.now }
  }],
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
