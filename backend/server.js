import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import newsRoutes from './routes/newsRoutes.js';
import marketRoutes from './routes/marketRoutes.js';
import { refreshNewsData } from './services/newsService.js';
import { refreshMarketData } from './services/marketService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/news', newsRoutes);
app.use('/api/market', marketRoutes);

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Summary endpoint - combines news and market data
 */
app.get('/api/summary', async (req, res) => {
  try {
    const { getFilteredNews } = await import('./services/newsService.js');
    const { getLatestMarketData } = await import('./services/marketService.js');

    const topNews = await getFilteredNews(5);
    const marketData = await getLatestMarketData();

    // Generate simple summary
    const positiveSentiments = topNews.filter(n => n.sentiment === 'positive').length;
    const negativeSentiments = topNews.filter(n => n.sentiment === 'negative').length;
    const overallMood = positiveSentiments > negativeSentiments ? 'Bullish' : negativeSentiments > positiveSentiments ? 'Bearish' : 'Neutral';

    res.json({
      success: true,
      summary: {
        overallMood,
        topNewsCount: topNews.length,
        positiveSentiments,
        negativeSentiments,
        marketData,
        marketSummary: Object.entries(marketData).map(([indexName, data]) => ({
          index: indexName,
          value: data?.value || 'N/A',
          change: data?.change || 'N/A',
          changePercent: data?.change_percent || 'N/A'
        }))
      },
      topNews: topNews.slice(0, 3)
    });
  } catch (error) {
    console.error('Error in GET /api/summary:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Initial data load endpoint
 */
app.post('/api/init', async (req, res) => {
  try {
    console.log('Initializing data...');
    
    const newsResult = await refreshNewsData();
    console.log('News refreshed:', newsResult);
    
    const marketResult = await refreshMarketData();
    console.log('Market data refreshed:', marketResult);

    res.json({
      success: true,
      message: 'Application initialized successfully',
      news: newsResult,
      market: marketResult
    });
  } catch (error) {
    console.error('Error during initialization:', error);
    res.status(500).json({
      success: false,
      error: error.message,
      message: 'Initialization failed - check API keys and network connection'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Stock Market News Backend Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Visit http://localhost:${PORT}/api/health to check the server`);
});
