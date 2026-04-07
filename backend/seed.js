require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require('mongoose');
const User = require('./models/User');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const existing = await User.findOne({ email: 'admin@todo.com' });
    if (existing) {
      console.log('Admin account already exists');
    } else {
      await User.create({
        name: 'Admin',
        email: 'admin@todo.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin account created: admin@todo.com / admin123');
    }

    await mongoose.disconnect();
    console.log('Done');
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();
