const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// API Routes
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Backend is running',
        message: 'Welcome to the Attendance System API',
        timestamp: new Date().toISOString()
    });
});

app.get('/api/config', (req, res) => {
    res.json({
        appName: "نظام حضور وانصراف مناسك النور",
        version: "2.0.0",
        environment: "production"
    });
});

// Serve the main index.html for all other routes
// Use /* instead of /:path* to avoid path-to-regexp errors
app.get('/*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`\x1b[32m%s\x1b[0m`, `=========================================`);
    console.log(`\x1b[36m%s\x1b[0m`, `🚀 Server is running on: http://localhost:${PORT}`);
    console.log(`\x1b[33m%s\x1b[0m`, `📁 Serving files from: ${__dirname}`);
    console.log(`\x1b[32m%s\x1b[0m`, `=========================================`);
});