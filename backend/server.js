const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const bcrypt = require('bcrypt');
const pool = require('./db');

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

// Signup route
app.post('/auth/signup', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    if (!email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }

    // Check if email already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const result = await pool.query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at',
      [email, hashedPassword]
    );

    res.status(201).json({
      message: 'User created successfully!',
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});