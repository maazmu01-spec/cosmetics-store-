require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cosmetics-store';

async function makeAdmin(email) {
  try {
    await mongoose.connect(MONGO_URI);
    const user = await User.findOne({ email });
    if (!user) {
      console.log(`\n❌ User with email '${email}' not found in the database.`);
      console.log(`💡 Please go to http://localhost:5173/login and click "Sign Up" to register this email first!`);
      console.log(`   Once registered, run this command again to grant Admin privileges.\n`);
      process.exit(1);
    }
    user.isAdmin = true;
    await user.save();
    console.log(`✅ Successfully made ${user.email} an admin!`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

const email = process.argv[2];
if (!email) {
  console.log('Usage: node makeAdmin.js <user-email>');
  process.exit(1);
}

makeAdmin(email);
