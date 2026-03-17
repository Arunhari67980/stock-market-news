import React from 'react';

const MarketOverview = ({ marketData, loading, error }) => {
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold mb-4">Market Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map(i => (
            <div key={i} className="bg-gray-200 rounded-lg h-32 animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          <p>Error loading market data: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">Market Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(marketData).map(([indexName, data]) => {
          if (!data) return null;
          
          const isPositive = data.change >= 0;
          const changeColor = isPositive ? 'text-green-600' : 'text-red-600';
          const bgColor = isPositive ? 'bg-green-50' : 'bg-red-50';
          const borderColor = isPositive ? 'border-green-200' : 'border-red-200';
          
          return (
            <div
              key={indexName}
              className={`card ${bgColor} border ${borderColor} cursor-pointer hover:shadow-lg transition-all`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-semibold tracking-wide">{indexName}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {data.value?.toFixed(2) || 'N/A'}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-bold ${changeColor}`}>
                    {isPositive ? '▲' : '▼'} {Math.abs(data.change || 0).toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {data.change_percent?.toFixed(2)}%
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-gray-500">Open</p>
                  <p className="font-semibold">{data.open?.toFixed(2) || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500">High</p>
                  <p className="font-semibold">{data.high?.toFixed(2) || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500">Low</p>
                  <p className="font-semibold">{data.low?.toFixed(2) || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500">Updated</p>
                  <p className="font-semibold">
                    {new Date(data.updated_at).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MarketOverview;
