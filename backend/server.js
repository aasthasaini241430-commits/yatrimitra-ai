const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Routes
const chatRoutes = require('./routes/chatRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const authRoutes = require('./routes/authRoutes');
const ocrRoutes = require('./routes/ocr');

// Database
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads folder
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/ocr', ocrRoutes);

// Test API
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API connection successful!'
    });
});

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to YatriMitra AI Backend!');
});

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'YatriMitra AI Backend is working!'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// Server
const PORT = 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`YatriMitra AI server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error);
    });