import express from 'express';
import { 
  getFilteredNews, 
  getNewsBySentiment, 
  refreshNewsData 
} from '../services/newsService.js';

const router = express.Router();

/**
 * GET /api/news
 * Returns filtered and simplified news
 */
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const news = await getFilteredNews(limit);
    
    res.json({
      success: true,
      count: news.length,
      data: news
    });
  } catch (error) {
    console.error('Error in GET /api/news:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/news/sentiment/:sentiment
 * Returns news filtered by sentiment
 */
router.get('/sentiment/:sentiment', async (req, res) => {
  try {
    const { sentiment } = req.params;
    const limit = parseInt(req.query.limit) || 20;

    if (!['positive', 'negative', 'neutral'].includes(sentiment)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid sentiment. Must be: positive, negative, or neutral'
      });
    }

    const news = await getNewsBySentiment(sentiment, limit);
    
    res.json({
      success: true,
      sentiment,
      count: news.length,
      data: news
    });
  } catch (error) {
    console.error('Error in GET /api/news/sentiment:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/news/refresh
 * Refresh news data (fetch from API and store)
 */
router.post('/refresh', async (req, res) => {
  try {
    const result = await refreshNewsData();
    
    res.json({
      success: true,
      message: 'News refreshed successfully',
      stats: result
    });
  } catch (error) {
    console.error('Error in POST /api/news/refresh:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/news/top/:count
 * Returns top N news articles
 */
router.get('/top/:count', async (req, res) => {
  try {
    const count = Math.min(parseInt(req.params.count) || 5, 20);
    const news = await getFilteredNews(count);
    
    res.json({
      success: true,
      count: news.length,
      data: news
    });
  } catch (error) {
    console.error('Error in GET /api/news/top:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
