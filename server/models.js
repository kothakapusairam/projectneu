const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['farmer', 'admin'], default: 'farmer' },
  language: { type: String, default: 'en' },
  location: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const diagnosisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  imageUrl: { type: String },
  imageName: { type: String },
  cropType: { type: String },
  diseaseId: { type: String },
  diseaseName: { type: String },
  severity: { type: String },
  confidence: { type: Number },
  result: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Diagnosis = mongoose.model('Diagnosis', diagnosisSchema);

module.exports = { User, Diagnosis };
