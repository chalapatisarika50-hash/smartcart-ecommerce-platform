const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load env variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Connect to Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static route for uploaded images
app.use('/uploads', express.static(uploadsDir));

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the SmartCart Backend API Platform',
    version: '1.0.0',
    status: 'ONLINE'
  });
});

// Route imports
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

// API Routes Registration
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Fallback for Undefined Routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API Endpoint not found or method is incorrect.'
  });
});

// Global Error Handler Middleware
app.use(errorHandler);

// Listen on Port
app.listen(PORT, () => {
  console.log(`SmartCart Backend Server running on port ${PORT}...`);
  console.log(`Mode: ${process.env.NODE_ENV || 'development'}`);
});
