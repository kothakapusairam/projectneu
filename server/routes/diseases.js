const express = require('express');
const diseaseDatabase = require('../data/diseases');
const router = express.Router();

router.get('/', (req, res) => {
  const { search, type } = req.query;
  let results = diseaseDatabase;
  if (type) results = results.filter(d => d.type === type);
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.affectedCrops.some(c => c.includes(q)) ||
      d.keywords.some(k => k.includes(q))
    );
  }
  res.json(results);
});

router.get('/:id', (req, res) => {
  const disease = diseaseDatabase.find(d => d.id === req.params.id);
  if (!disease) return res.status(404).json({ message: 'Disease not found' });
  res.json(disease);
});

module.exports = router;
