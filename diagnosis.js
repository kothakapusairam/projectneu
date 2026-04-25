const express = require('express');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { Diagnosis } = require('../models');
const { auth } = require('../middleware/auth');
const diseaseDatabase = require('../data/diseases');
const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, `${uuidv4()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Mock AI analysis - simulates ML model response
function analyzeImage(filename, cropType) {
  const diseases = diseaseDatabase;
  // Simulate analysis based on crop type or random selection
  let candidates = cropType
    ? diseases.filter(d => d.affectedCrops.some(c => c.toLowerCase().includes(cropType.toLowerCase())))
    : diseases;
  if (!candidates.length) candidates = diseases;
  const disease = candidates[Math.floor(Math.random() * candidates.length)];
  const confidence = Math.floor(Math.random() * 20) + 78; // 78-98%
  return { disease, confidence };
}

router.post('/analyze', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image uploaded' });
    const { cropType } = req.body;
    const { disease, confidence } = analyzeImage(req.file.filename, cropType);
    const diagnosis = await Diagnosis.create({
      userId: req.user.id,
      imageUrl: `/uploads/${req.file.filename}`,
      imageName: req.file.originalname,
      cropType: cropType || 'Unknown',
      diseaseId: disease.id,
      diseaseName: disease.name,
      severity: disease.severity,
      confidence,
      result: disease
    });
    res.json({ diagnosisId: diagnosis._id, confidence, disease });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/history', auth, async (req, res) => {
  const history = await Diagnosis.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(20);
  res.json(history);
});

router.get('/:id', auth, async (req, res) => {
  const diagnosis = await Diagnosis.findById(req.params.id);
  if (!diagnosis) return res.status(404).json({ message: 'Not found' });
  res.json(diagnosis);
});

router.delete('/:id', auth, async (req, res) => {
  await Diagnosis.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  res.json({ message: 'Deleted' });
});

module.exports = router;
