import React from 'react';

const NewsCard = ({ article, onClick }) => {
  const sentimentColor = {
    positive: 'text-green-600 bg-green-50 border-green-200',
    negative: 'text-red-600 bg-red-50 border-red-200',
    neutral: 'text-gray-600 bg-gray-50 border-gray-200'
  }[article.sentiment];

  const sentimentEmoji = {
    positive: '📈',
    negative: '📉',
    neutral: '➡️'
  }[article.sentiment];

  const timeSince = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + 'y ago';
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + 'mo ago';
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + 'd ago';
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + 'h ago';
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + 'm ago';
    return Math.floor(seconds) + 's ago';
  };

  return (
    <div
      onClick={onClick}
      className="card border cursor-pointer transition-all duration-200 transform hover:scale-105"
    >
      <div className="flex justify-between items-start mb-3">
        <div className={`flex items-center gap-2 ${sentimentColor} px-3 py-1 rounded-full border text-sm font-semibold`}>
          <span>{sentimentEmoji}</span>
          <span className="capitalize">{article.sentiment}</span>
        </div>
        <span className="text-xs text-gray-500">{timeSince(article.published_at)}</span>
      </div>

      <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 hover:text-blue-600">
        {article.title}
      </h3>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {article.simplified}
      </p>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-xs text-blue-600 font-semibold">
          {article.source}
        </span>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          Read Full →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
