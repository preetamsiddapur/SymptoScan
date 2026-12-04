const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' },
  profileImage: String,
  preferences: {
    language: { type: String, default: 'en' },
    simplificationLevel: { type: String, enum: ['basic', 'intermediate', 'advanced'], default: 'basic' }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
