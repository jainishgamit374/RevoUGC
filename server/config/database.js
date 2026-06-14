const mongoose = require('mongoose');

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

  if (
    !mongoUri ||
    mongoUri === 'your_mongodb_connection_string' ||
    mongoUri.includes('<user>') ||
    mongoUri.includes('<pass>')
  ) {
    console.warn('MongoDB connection string is not configured yet. Skipping MongoDB connection.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      maxPoolSize: 20,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
  }
}

module.exports = {
  connectDatabase,
};
