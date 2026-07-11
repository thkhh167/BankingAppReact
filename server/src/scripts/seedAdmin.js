require('dotenv').config();

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

const connectDatabase = require('../config/database');
const User = require('../models/User');

const requiredEnvironment = ['ADMIN_FIRST_NAME', 'ADMIN_LAST_NAME', 'ADMIN_EMAIL', 'ADMIN_PHONE', 'ADMIN_PASSWORD'];

const seedAdmin = async () => {
  const missing = requiredEnvironment.filter((name) => !process.env[name]);
  if (missing.length) throw new Error(`Missing administrator environment variables: ${missing.join(', ')}`);

  await connectDatabase();
  const id = process.env.ADMIN_ID || '123';
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  const admin = await User.findOneAndUpdate(
    { id },
    {
      firstName: process.env.ADMIN_FIRST_NAME.trim(),
      lastName: process.env.ADMIN_LAST_NAME.trim(),
      id,
      email: process.env.ADMIN_EMAIL.trim().toLowerCase(),
      phone: process.env.ADMIN_PHONE.trim(),
      passwordHash
    },
    { returnDocument: 'after', runValidators: true, setDefaultsOnInsert: true, upsert: true }
  );

  console.log(`Administrator account ${admin.id} is ready`);
};

seedAdmin()
  .catch((error) => {
    console.error('Administrator seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
