// server.js - COMPLETE FIXED VERSION

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = '244837b11d92403ed2d1148d6b2af00a'; // Your API key

// Middleware
app.use(cors());
app.use(express.json());

// ==================== API ROUTES - MUST COME FIRST ====================

// Weather endpoint
app.get('/api/weather', async (req, res) => {
    console.log('📍 Weather API called with:', req.query);
    
    // Set content type to JSON
    res.setHeader('Content-Type', 'application/json');
    
    const { city, lat, lon } = req.query;
    
    // Handle both city name and coordinates
    try {
        let url;
        if (city) {
            url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        } else if (lat && lon) {
            url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        } else {
            return res.status(400).json({ error: 'City name or coordinates required' });
        }
        
        const forecastUrl = city 
            ? `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
            : `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
        
        const [currentRes, forecastRes] = await Promise.all([
            axios.get(url),
            axios.get(forecastUrl)
        ]);
        
        res.json({
            current: currentRes.data,
            forecast: forecastRes.data
        });
    } catch (error) {
        console.error('Weather API Error:', error.message);
        if (error.response?.status === 404) {
            res.status(404).json({ error: 'City not found' });
        } else if (error.response?.status === 401) {
            res.status(401).json({ error: 'Invalid API key' });
        } else {
            res.status(500).json({ error: 'Failed to fetch weather data' });
        }
    }
});

// Test endpoint to verify API is working
app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working!' });
});

// ==================== STATIC FILES - AFTER API ROUTES ====================
app.use(express.static(path.join(__dirname, 'public')));

// ==================== FRONTEND ROUTE - CATCH ALL ====================
app.get('*', (req, res) => {
    // Don't serve HTML for API routes
    if (req.url.startsWith('/api/')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log('\n=================================');
    console.log('✅ Weather App Server Started!');
    console.log('=================================');
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`🌤️  API Key: ${API_KEY.substring(0, 8)}...`);
    console.log(`🔄 Test API: http://localhost:${PORT}/api/test`);
    console.log('=================================\n');
});