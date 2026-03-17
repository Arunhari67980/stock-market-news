import express from 'express';
import {
  getLatestMarketData,
  getMarketDataHistory,
  refreshMarketData
} from '../services/marketService.js';

const router = express.Router();

/**
 * GET /api/market
 * Returns latest market data for all indices
 */
router.get('/', async (req, res) => {
  try {
    const marketData = await getLatestMarketData();
    
    res.json({
      success: true,
      data: marketData
    });
  } catch (error) {
    console.error('Error in GET /api/market:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/market/history/:indexName
 * Returns market data history for a specific index
 */
router.get('/history/:indexName', async (req, res) => {
  try {
    const { indexName } = req.params;
    const limit = parseInt(req.query.limit) || 30;

    if (!['NIFTY', 'SENSEX'].includes(indexName.toUpperCase())) {
      return res.status(400).json({
        success: false,
        error: 'Invalid index name. Must be: NIFTY or SENSEX'
      });
    }

    const history = await getMarketDataHistory(indexName.toUpperCase(), limit);
    
    res.json({
      success: true,
      indexName: indexName.toUpperCase(),
      count: history.length,
      data: history
    });
  } catch (error) {
    console.error('Error in GET /api/market/history:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/market/refresh
 * Refresh market data
 */
router.post('/refresh', async (req, res) => {
  try {
    const result = await refreshMarketData();
    
    res.json({
      success: true,
      message: 'Market data refreshed successfully',
      data: result.data
    });
  } catch (error) {
    console.error('Error in POST /api/market/refresh:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
