require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

const resetReceptionist = async () => {
  try {
    await connectDB();
    const email = 'reception@luxurystay.com';
    let receptionist = await User.findOne({ email });
    
    if (!receptionist) {
      console.log('Receptionist user not found! Creating one...');
      await User.create({
        name: 'Receptionist',
        email: email,
        password: 'password123',
        role: 'Receptionist'
      });
      console.log('Receptionist user created successfully.');
    } else {
      receptionist.password = 'password123';
      receptionist.role = 'Receptionist';
      await receptionist.save();
      console.log('Receptionist password updated successfully.');
    }
    console.log('Email: reception@luxurystay.com');
    console.log('Password: password123');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

resetReceptionist();
