/**
 * News filtering utilities
 */

const FINANCE_KEYWORDS = [
  'stock', 'market', 'nifty', 'sensex', 'india', 'rbi', 'ipo', 'share',
  'trading', 'invest', 'bull', 'bear', 'crash', 'rally', 'profit', 'loss',
  'financial', 'banking', 'economy', 'fund', 'portfolio', 'dividend',
  'earnings', 'inflation', 'interest rate', 'rupee', 'dollar'
];

export const isFinanceRelated = (title, description) => {
  const text = `${title} ${description}`.toLowerCase();
  
  return FINANCE_KEYWORDS.some(keyword => text.includes(keyword));
};

export const removeDuplicates = (articles) => {
  const seen = new Set();
  return articles.filter(article => {
    const titleNormalized = article.title.toLowerCase().trim();
    if (seen.has(titleNormalized)) {
      return false;
    }
    seen.add(titleNormalized);
    return true;
  });
};

export const removeNullValues = (articles) => {
  return articles.filter(article => {
    return article.title && 
           article.description && 
           article.url &&
           article.publishedAt;
  });
};

export const sortByDate = (articles) => {
  return articles.sort((a, b) => {
    const dateA = new Date(a.publishedAt || 0);
    const dateB = new Date(b.publishedAt || 0);
    return dateB - dateA;
  });
};

export const filterRelevantNews = (articles) => {
  let filtered = removeNullValues(articles);
  filtered = filtered.filter(article => 
    isFinanceRelated(article.title, article.description)
  );
  filtered = removeDuplicates(filtered);
  filtered = sortByDate(filtered);
  return filtered;
};
