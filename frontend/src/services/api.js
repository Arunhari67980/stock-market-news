import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor
api.interceptors.request.use(
  config => {
    // Add any auth headers if needed
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// News API calls
export const newsAPI = {
  getNews: (limit = 50) => {
    return api.get(`/api/news?limit=${limit}`);
  },
  
  getTopNews: (count = 5) => {
    return api.get(`/api/news/top/${count}`);
  },
  
  getNewsBySentiment: (sentiment, limit = 20) => {
    return api.get(`/api/news/sentiment/${sentiment}?limit=${limit}`);
  },
  
  refreshNews: () => {
    return api.post('/api/news/refresh');
  }
};

// Market API calls
export const marketAPI = {
  getMarketData: () => {
    return api.get('/api/market');
  },
  
  getMarketHistory: (indexName, limit = 30) => {
    return api.get(`/api/market/history/${indexName}?limit=${limit}`);
  },
  
  refreshMarketData: () => {
    return api.post('/api/market/refresh');
  }
};

// Summary API calls
export const summaryAPI = {
  getSummary: () => {
    return api.get('/api/summary');
  },
  
  initializeApp: () => {
    return api.post('/api/init');
  }
};

// Health check
export const healthCheck = () => {
  return api.get('/api/health');
};

export default api;
