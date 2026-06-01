require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/db');

// Read the USERS array directly from the file we just saw
const USERS = [
  { name: 'System Admin', email: 'admin21@gmail.com', password: 'admin@123', role: 'Admin' },
  { name: 'Receptionist', email: 'reception@gmail.com', password: 'admin@123', role: 'Receptionist' },
  {
    name: 'Housekeeping Staff',
    email: 'housekeeping@gmail.com',
    password: 'admin@123',
    role: 'Housekeeping Staff',
  },
  { name: 'Guest Demo', email: 'guest@gmail.com', password: 'admin@123', role: 'Guest' },
];

const syncUsers = async () => {
  try {
    await connectDB();
    for (const u of USERS) {
      // Find by email to prevent duplicate key errors
      let user = await User.findOne({ email: u.email });

      if (!user) {
        console.log(`User ${u.email} not found. Creating...`);
        await User.create(u);
        console.log(`Created: ${u.email}`);
      } else {
        user.name = u.name;
        user.email = u.email;
        user.password = u.password;
        await user.save();
        console.log(`Updated: ${u.email} (Role: ${u.role})`);
      }
    }
    console.log('All users synced successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

syncUsers();
