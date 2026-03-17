import React, { useState, useEffect } from 'react';
import { newsAPI } from '../services/api';
import NewsCard from './NewsCard';

const GainersLosers = () => {
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGainersLosers();
  }, []);

  const fetchGainersLosers = async () => {
    setLoading(true);
    setError(null);
    try {
      const [gainersData, losersData] = await Promise.all([
        newsAPI.getNewsBySentiment('positive', 5),
        newsAPI.getNewsBySentiment('negative', 5)
      ]);

      setGainers(gainersData.data || []);
      setLosers(losersData.data || []);
    } catch (err) {
      console.error('Error fetching gainers/losers:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map(i => (
            <div key={i}>
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-4 animate-pulse"></div>
              <div className="space-y-3">
                {[1, 2, 3].map(j => (
                  <div key={j} className="bg-gray-200 rounded-lg h-32 animate-pulse"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gainers */}
        <div>
          <h3 className="text-2xl font-bold text-green-600 mb-4 flex items-center gap-2">
            <span>📈</span>
            Positive News
          </h3>
          <div className="space-y-3">
            {gainers.length > 0 ? (
              gainers.map(article => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onClick={() => window.open(article.url, '_blank')}
                />
              ))
            ) : (
              <p className="text-gray-500 text-center py-6">No positive news yet</p>
            )}
          </div>
        </div>

        {/* Losers */}
        <div>
          <h3 className="text-2xl font-bold text-red-600 mb-4 flex items-center gap-2">
            <span>📉</span>
            Negative News
          </h3>
          <div className="space-y-3">
            {losers.length > 0 ? (
              losers.map(article => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onClick={() => window.open(article.url, '_blank')}
                />
              ))
            ) : (
              <p className="text-gray-500 text-center py-6">No negative news yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GainersLosers;
