const mongoose = require('mongoose');
const { MONGODB_URI, NODE_ENV } = require('./env');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      // Mongoose 6+ handles these internally, but explicit is better
      maxPoolSize: 10,
    });

    console.log(`✓ MongoDB connected: ${conn.connection.host}`);

    // Log query details in development only
    if (NODE_ENV === 'development') {
      mongoose.set('debug', true);
    }
  } catch (error) {
    console.error(`✗ MongoDB connection failed: ${error.message}`);
    process.exit(1); // Crash fast — don't run without a DB
  }
};

// Clean shutdown when process is killed
mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed (app termination)');
  process.exit(0);
});

module.exports = connectDB;
