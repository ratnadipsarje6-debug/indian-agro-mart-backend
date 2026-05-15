const mongoose = require('mongoose');

/**
 * Connects to the MongoDB database using the connection string provided
 * in the MONGODB_URI environment variable. If the connection fails the
 * process will exit with a non‑zero exit code so that container orchestrators
 * (like PM2 or Docker) can restart the application.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;