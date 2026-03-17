import React from 'react';

const SummaryCard = ({ summary, loading, error }) => {
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          <p>Could not load summary</p>
        </div>
      </div>
    );
  }

  if (!summary) {
    return null;
  }

  const { overallMood, positiveSentiments, negativeSentiments } = summary;
  const moodColor = overallMood === 'Bullish' ? 'from-green-50 to-emerald-50 border-green-200' :
                    overallMood === 'Bearish' ? 'from-red-50 to-rose-50 border-red-200' :
                    'from-gray-50 to-slate-50 border-gray-200';

  const moodEmoji = overallMood === 'Bullish' ? '📈' :
                    overallMood === 'Bearish' ? '📉' : '➡️';

  return (
    <div className="container mx-auto px-4 py-6">
      <div className={`bg-gradient-to-r ${moodColor} rounded-lg p-6 border shadow-md`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Market in 2 Minutes {moodEmoji}
            </h2>
            <p className="text-gray-600 text-sm">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-4xl font-bold text-purple-600 mb-2">{moodEmoji}</p>
            <p className="text-xl font-semibold text-gray-700">{overallMood}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-3 text-center border border-gray-200">
            <p className="text-gray-500 text-xs">Positive News</p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {positiveSentiments}
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-3 text-center border border-gray-200">
            <p className="text-gray-500 text-xs">Negative News</p>
            <p className="text-2xl font-bold text-red-600 mt-1">
              {negativeSentiments}
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-3 text-center border border-gray-200">
            <p className="text-gray-500 text-xs">Total News</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {positiveSentiments + negativeSentiments + (5 - positiveSentiments - negativeSentiments)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
