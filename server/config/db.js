const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas using Mongoose.
 * Caches the connection state so serverless environments (like Vercel)
 * reuse an existing connection instead of opening a new one per request.
 */
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const uri = process.env.MONGO_URI;
  if (!uri || uri.includes('<username>')) {
    throw new Error(
      'MONGO_URI is not configured. Add your MongoDB Atlas connection string to server/.env'
    );
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn.connection;
};

module.exports = connectDB;
