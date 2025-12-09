const path = require('path');
const express = require('express');
const mongoose = require('mongoose'); // Import the database tool
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
// Allow access to the 'public' folder
// Access videos via: http://localhost:3000/videos/test.mp4
app.use(express.static(path.join(__dirname, 'public')));

// --- CONNECT TO MONGODB ---
// This connects to your local database named "StreamZone"
mongoose.connect('mongodb://localhost:27017/StreamZone')
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Test Route
app.get('/', (req, res) => {
    res.send('StreamZone Server is Running! 🚀');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});