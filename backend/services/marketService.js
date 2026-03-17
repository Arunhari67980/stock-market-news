import axios from 'axios';
import dotenv from 'dotenv';
import supabase from '../config/supabase.js';

dotenv.config();

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;
const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1';

const MARKET_SYMBOLS = {
  NIFTY: '^NSEI',    // NIFTY 50 on Finnhub
  SENSEX: '^BSESN'   // BSE Sensex on Finnhub
};

/**
 * Fetch market data from Finnhub
 */
export const fetchMarketDataFromAPI = async (symbol) => {
  try {
    const response = await axios.get(`${FINNHUB_BASE_URL}/quote`, {
      params: {
        symbol: symbol,
        token: FINNHUB_API_KEY
      }
    });

    return response.data;
  } catch (error) {
    console.error(`Error fetching market data for ${symbol}:`, error.message);
    throw error;
  }
};

/**
 * Get all market indices data
 */
export const getAllMarketData = async () => {
  try {
    const marketData = [];

    for (const [indexName, symbol] of Object.entries(MARKET_SYMBOLS)) {
      try {
        const data = await fetchMarketDataFromAPI(symbol);
        
        marketData.push({
          indexName: indexName,
          value: data.c || 0,           // current price
          change: data.d || 0,          // change
          changePercent: data.dp || 0,  // change percent
          high: data.h || 0,
          low: data.l || 0,
          open: data.o || 0,
          timestamp: new Date()
        });

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.warn(`Failed to fetch data for ${indexName}:`, error.message);
      }
    }

    return marketData;
  } catch (error) {
    console.error('Error fetching all market data:', error.message);
    throw error;
  }
};

/**
 * Store market data in Supabase
 */
export const storeMarketData = async (marketData) => {
  try {
    const { data, error } = await supabase
      .from('market_data')
      .insert(
        marketData.map(item => ({
          index_name: item.indexName,
          value: item.value,
          change: item.change,
          change_percent: item.changePercent,
          high: item.high,
          low: item.low,
          open: item.open,
          updated_at: item.timestamp
        }))
      )
      .select();

    if (error) {
      throw error;
    }

    console.log(`Stored market data for ${data?.length || 0} indices`);
    return data || [];
  } catch (error) {
    console.error('Error storing market data in Supabase:', error.message);
    throw error;
  }
};

/**
 * Get latest market data from Supabase
 */
export const getLatestMarketData = async () => {
  try {
    const latestData = {};

    for (const indexName of Object.keys(MARKET_SYMBOLS)) {
      try {
        const { data, error } = await supabase
          .from('market_data')
          .select('*')
          .eq('index_name', indexName)
          .order('updated_at', { ascending: false })
          .limit(1)
          .single();

        if (!error && data) {
          latestData[indexName] = data;
        }
      } catch (err) {
        console.warn(`Could not fetch latest data for ${indexName}:`, err.message);
      }
    }

    return latestData;
  } catch (error) {
    console.error('Error fetching latest market data:', error.message);
    throw error;
  }
};

/**
 * Get market data history
 */
export const getMarketDataHistory = async (indexName, limit = 30) => {
  try {
    const { data, error } = await supabase
      .from('market_data')
      .select('*')
      .eq('index_name', indexName)
      .order('updated_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return (data || []).reverse();
  } catch (error) {
    console.error(`Error fetching market history for ${indexName}:`, error.message);
    throw error;
  }
};

/**
 * Refresh market data
 */
export const refreshMarketData = async () => {
  try {
    console.log('Starting market data refresh...');
    
    const marketData = await getAllMarketData();
    console.log(`Fetched data for ${marketData.length} indices`);
    
    const stored = await storeMarketData(marketData);
    console.log(`Stored market data`);
    
    return {
      count: marketData.length,
      data: marketData
    };
  } catch (error) {
    console.error('Error during market data refresh:', error.message);
    throw error;
  }
};
