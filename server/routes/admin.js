const express = require('express');
const { User, Diagnosis } = require('../models');
const { adminAuth } = require('../middleware/auth');
const diseaseDatabase = require('../data/diseases');
const router = express.Router();

router.get('/stats', adminAuth, async (req, res) => {
  const [totalUsers, totalDiagnoses] = await Promise.all([
    User.countDocuments(),
    Diagnosis.countDocuments()
  ]);
  const recentDiagnoses = await Diagnosis.find().sort({ createdAt: -1 }).limit(5).populate('userId', 'name email');
  const diseaseCounts = await Diagnosis.aggregate([
    { $group: { _id: '$diseaseName', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  res.json({ totalUsers, totalDiagnoses, recentDiagnoses, diseaseCounts });
});

router.get('/users', adminAuth, async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
});

router.delete('/users/:id', adminAuth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});

router.get('/diagnoses', adminAuth, async (req, res) => {
  const diagnoses = await Diagnosis.find().sort({ createdAt: -1 }).populate('userId', 'name email');
  res.json(diagnoses);
});

router.get('/diseases', adminAuth, (req, res) => {
  res.json(diseaseDatabase);
});

module.exports = router;
