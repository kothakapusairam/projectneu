require('dotenv').config({ path: './server/.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/greendoctor');
    const { User } = require('./server/models');

    await User.deleteMany({ email: { $in: ['admin@greendoctor.com', 'farmer@greendoctor.com'] } });

    await User.create([
      { name: 'Admin User', email: 'admin@greendoctor.com', password: await bcrypt.hash('admin123', 10), role: 'admin', language: 'en', location: 'New Delhi' },
      { name: 'Ramesh Kumar', email: 'farmer@greendoctor.com', password: await bcrypt.hash('farmer123', 10), role: 'farmer', language: 'hi', location: 'Punjab' }
    ]);

    console.log('✅ Seed data created successfully!');
    console.log('Admin: admin@greendoctor.com / admin123');
    console.log('Farmer: farmer@greendoctor.com / farmer123');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
