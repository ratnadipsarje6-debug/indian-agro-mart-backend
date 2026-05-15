const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');  
const enquiryRoutes = require('./routes/enquiryRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Enable Cross Origin Resource Sharing (CORS) for all routes
app.use(cors());

// Define API routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);  
app.use('/api/enquiries', enquiryRoutes);
// Simple root route to verify API is running
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Middleware for handling 404 errors
app.use(notFound);

// Generic error handling middleware
app.use(errorHandler);

// Determine the port from environment variables or default to 5000
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});