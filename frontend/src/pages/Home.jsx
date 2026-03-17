import React, { useState, useEffect } from 'react';
import { summaryAPI, marketAPI, newsAPI } from '../services/api';
import SummaryCard from '../components/SummaryCard';
import MarketOverview from '../components/MarketOverview';
import GainersLosers from '../components/GainersLosers';

const Home = () => {
  const [summary, setSummary] = useState(null);
  const [marketData, setMarketData] = useState({});
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingMarket, setLoadingMarket] = useState(true);
  const [errorSummary, setErrorSummary] = useState(null);
  const [errorMarket, setErrorMarket] = useState(null);

  useEffect(() => {
    fetchData();
    
    // Set auto-refresh interval (every 5 minutes)
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    await Promise.all([
      fetchSummary(),
      fetchMarketData()
    ]);
  };

  const fetchSummary = async () => {
    setLoadingSummary(true);
    setErrorSummary(null);
    try {
      const data = await summaryAPI.getSummary();
      setSummary(data.summary);
    } catch (err) {
      console.error('Error fetching summary:', err);
      setErrorSummary(err.message);
    } finally {
      setLoadingSummary(false);
    }
  };

  const fetchMarketData = async () => {
    setLoadingMarket(true);
    setErrorMarket(null);
    try {
      const data = await marketAPI.getMarketData();
      setMarketData(data.data || {});
    } catch (err) {
      console.error('Error fetching market data:', err);
      setErrorMarket(err.message);
    } finally {
      setLoadingMarket(false);
    }
  };

  const handleInitialize = async () => {
    try {
      await summaryAPI.initializeApp();
      await fetchData();
    } catch (err) {
      console.error('Initialization error:', err);
      alert('Error initializing app. Please check your API keys and ensure the backend is running.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Introduction Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-6 mb-6 shadow-lg">
          <h2 className="text-3xl font-bold mb-2">Welcome to Stock Market Insights 📊</h2>
          <p className="text-lg text-blue-100 mb-4">
            Get ONLY relevant, filtered stock market news focused on Indian markets (Nifty, Sensex)
          </p>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={handleInitialize}
              className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Initialize App
            </button>
            <button
              onClick={fetchData}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <SummaryCard
        summary={summary}
        loading={loadingSummary}
        error={errorSummary}
      />

      {/* Market Overview Section */}
      <MarketOverview
        marketData={marketData}
        loading={loadingMarket}
        error={errorMarket}
      />

      {/* Gainers and Losers Section */}
      <div className="py-6">
        <GainersLosers />
      </div>
    </div>
  );
};

export default Home;
