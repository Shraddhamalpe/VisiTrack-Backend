const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.db.databaseName}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    if (error.message.includes('IP address is not whitelisted')) {
      console.error('ACTION REQUIRED: Please whitelist your current IP in the MongoDB Atlas dashboard.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
