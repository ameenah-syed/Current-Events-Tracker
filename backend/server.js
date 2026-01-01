const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route: Search for news articles
app.get('/api/news/search', async (req, res) => {
  try {
    const { q } = req.query; // Get search query from frontend

    // Validate input
    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    // Call NewsAPI
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: q,
        sortBy: 'publishedAt',
        language: 'en',
        apiKey: process.env.NEWS_API_KEY,
      },
    });

    // Send articles back to frontend
    res.json({
      success: true,
      articles: response.data.articles,
      totalResults: response.data.totalResults,
    });
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// Health check route (test if server is running)
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});