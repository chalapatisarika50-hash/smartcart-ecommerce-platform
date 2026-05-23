const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const dbUri = process.env.MONGO_URI;
    if (!dbUri) {
      console.warn('WARNING: MONGO_URI is not defined in your environment variables.');
      console.warn('Attempting local connection: mongodb://127.0.0.1:27017/smartcart');
    }
    
    const conn = await mongoose.connect(dbUri || 'mongodb://127.0.0.1:27017/smartcart');
    console.log(`MongoDB Database Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection critical failure: ${error.message}`);
    // If we're inside a development pipeline we don't necessarily want to force crash,
    // but standard behavior is to exit in production.
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
