require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/diagnosis', require('./routes/diagnosis'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/diseases', require('./routes/diseases'));

app.get('/api/health', (req, res) => res.json({ status: 'GREEN DOCTOR API Running' }));

// Weather mock endpoint
app.get('/api/weather', (req, res) => {
  res.json({
    location: req.query.location || 'India',
    temperature: Math.floor(Math.random() * 15) + 22,
    humidity: Math.floor(Math.random() * 30) + 55,
    condition: ['Sunny', 'Partly Cloudy', 'Humid', 'Light Rain'][Math.floor(Math.random() * 4)],
    windSpeed: Math.floor(Math.random() * 20) + 5,
    diseaseRisk: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
  });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`GREEN DOCTOR Server running on port ${PORT}`));
  })
  .catch(err => {
    console.log('MongoDB not available, running without DB (demo mode)');
    app.listen(PORT, () => console.log(`GREEN DOCTOR Server running on port ${PORT} (demo mode)`));
  });
