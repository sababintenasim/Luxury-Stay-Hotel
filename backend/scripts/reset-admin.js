require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

const resetAdminPassword = async () => {
  try {
    await connectDB();
    const admin = await User.findOne({ email: 'admin21@gmail.com' });
    if (!admin) {
      console.log('Admin user not found! Creating one...');
      await User.create({
        name: 'System Admin',
        email: 'admin21@gmail.com',
        password: 'admin@123',
        role: 'Admin'
      });
      console.log('Admin user created successfully.');
    } else {
      admin.password = 'admin@123';
      await admin.save();
      console.log('Admin password updated successfully.');
    }
    console.log('Email: admin21@gmail.com');
    console.log('Password: admin@123');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

resetAdminPassword();
