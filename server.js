const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Database Connection
connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // JSON Body-ஐ படிக்க

// Routes
app.use('/api/auth', authRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('MERN Practice Backend API is Running...');
});

// 404 Catch-All Handler (எந்த தவறான URL / Method அடித்தாலும் JSON Error தரும்)
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `API Route Not Found: [${req.method}] ${req.originalUrl}`,
    });
});

// Routes-க்கு கீழே இதை வைக்க வேண்டும்
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});