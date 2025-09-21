require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Manager = require('../src/models/Manager');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/green-cart";

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('✅ Connected to MongoDB');

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const manager = new Manager({
      username: 'admin',
      password: hashedPassword
    });

    await Manager.deleteMany({ username: 'admin' }); // remove existing
    await manager.save();

    console.log('✅ Default manager user created: username="admin", password="admin123"');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Error:', err);
  });
