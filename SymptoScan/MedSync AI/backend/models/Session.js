const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  patientName: { type: String, default: 'Anonymous' },
  notes: [{
    type: { type: String, enum: ['text', 'explanation', 'diagram'], default: 'text' },
    content: String,
    prompt: String,
    modelType: String,
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

sessionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Session', sessionSchema);
