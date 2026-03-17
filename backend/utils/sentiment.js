/**
 * Simple sentiment analysis for market news
 */

const POSITIVE_KEYWORDS = [
  'gain', 'rise', 'growth', 'profit', 'rally', 'surge', 'climb', 'jump',
  'bullish', 'strong', 'outperform', 'boom', 'rally', 'soar', 'spike',
  'recovery', 'positive', 'upside', 'boost', 'strength', 'upgrade',
  'breakout', 'momentum', 'winning', 'highest', 'record'
];

const NEGATIVE_KEYWORDS = [
  'fall', 'loss', 'crash', 'decline', 'down', 'drop', 'plunge', 'slump',
  'bearish', 'weak', 'underperform', 'selloff', 'sell-off', 'collapse',
  'tumble', 'correction', 'negative', 'downside', 'pressure', 'downgrade',
  'breakdown', 'weakness', 'loss', 'lowest', 'worst'
];

export const analyzeSentiment = (text) => {
  if (!text) return 'neutral';

  const lowerText = text.toLowerCase();
  
  let positiveCount = POSITIVE_KEYWORDS.reduce((count, keyword) => {
    return count + (lowerText.match(new RegExp(keyword, 'gi')) || []).length;
  }, 0);

  let negativeCount = NEGATIVE_KEYWORDS.reduce((count, keyword) => {
    return count + (lowerText.match(new RegExp(keyword, 'gi')) || []).length;
  }, 0);

  if (positiveCount > negativeCount) return 'positive';
  if (negativeCount > positiveCount) return 'negative';
  return 'neutral';
};

export const getSentimentColor = (sentiment) => {
  switch (sentiment) {
    case 'positive':
      return '#10b981'; // green
    case 'negative':
      return '#ef4444'; // red
    default:
      return '#6b7280'; // gray
  }
};
