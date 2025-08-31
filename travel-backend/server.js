const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

// Import routes
const packageRoutes = require('./routes/packageRoutes'); // Make sure this path is correct
const bookingRoutes = require('./routes/bookingRoutes');

// Enhanced error handling
process.on('uncaughtException', (error) => {
    console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.error(error.name, error.message);
    process.exit(1);
});

// Load environment variables
dotenv.config({ path: './.env' });``

const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// Database Connection
const DB = process.env.MONGO_URI;

// Validate database connection string
if (!DB) {
    console.error('❌ CRITICAL: Database connection string is not defined!');
    process.exit(1);
}

mongoose.connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('Database connection successful! 🌟'))
  .catch(err => console.error('Database Connection Error:', err));

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Welcome to Travel Backend API'
    });
});

// Mount the package routes
app.use('/api/packages', packageRoutes);
app.use('/api/bookings', bookingRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});

// Graceful shutdown
process.on('unhandledRejection', (error) => {
    console.error('UNHANDLED REJECTION! 💥 Shutting down...');
    console.error(error.name, error.message);
    server.close(() => {
        process.exit(1);
    });
});
