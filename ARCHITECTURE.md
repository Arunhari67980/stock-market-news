# Architecture & Database Documentation

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      USER BROWSER                           │
│  React App (Vite) at http://localhost:3000                 │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTP/API Calls
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND API SERVER                             │
│  Express.js at http://localhost:5000                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Routes: /api/news, /api/market, /api/summary        │  │
│  │ Services: newsService, marketService                │  │
│  │ Utils: sentiment, filter, simplify                  │  │
│  └──────────────────────────────────────────────────────┘  │
└────────┬──────────────────────────┬───────────────────────┘
         │                          │
         ▼                          ▼
    ┌─────────────┐        ┌──────────────┐
    │  NewsAPI    │        │   Finnhub    │
    │ /v2/every.. │        │  /api/v1/..  │
    └─────────────┘        └──────────────┘
         │                          │
         └──────────┬───────────────┘
                    ▼
        ┌──────────────────────┐
        │   Supabase (PostgreSQL)
        │                      │
        │ ┌──────────────────┐ │
        │ │ news table       │ │
        │ ├──────────────────┤ │
        │ │ market_data      │ │
        │ └──────────────────┘ │
        └──────────────────────┘
```

---

## 🗄️ Database Schema

### Table: `news`

```sql
Column              │ Type       │ Description
────────────────────┼────────────┼──────────────────────────────
id                  │ UUID       │ Primary key (auto-generated)
title               │ TEXT       │ News headline
description         │ TEXT       │ News body/summary
source              │ TEXT       │ News source name (e.g., Reuters)
url                 │ TEXT       │ Link to original article (UNIQUE)
image_url           │ TEXT       │ Thumbnail image
published_at        │ TIMESTAMP  │ When news was published
sentiment           │ TEXT       │ 'positive', 'negative', 'neutral'
simplified          │ TEXT       │ Simple English explanation
created_at          │ TIMESTAMP  │ When added to database
updated_at          │ TIMESTAMP  │ Last update time
```

**Indexes:**
- `idx_news_sentiment` - For filtering by sentiment
- `idx_news_published_at` - For sorting by date
- `idx_news_created_at` - For pagination

**Example Data:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Nifty 50 rises 125 points on positive global cues",
  "description": "The benchmark Nifty 50 index...",
  "source": "Reuters",
  "url": "https://reuters.com/article/...",
  "image_url": "https://...",
  "published_at": "2024-03-17 10:30:00",
  "sentiment": "positive",
  "simplified": "Indian stock market went up because of good news from other countries.",
  "created_at": "2024-03-17 10:35:00",
  "updated_at": "2024-03-17 10:35:00"
}
```

### Table: `market_data`

```sql
Column              │ Type       │ Description
────────────────────┼────────────┼──────────────────────────────
id                  │ UUID       │ Primary key
index_name          │ TEXT       │ 'NIFTY' or 'SENSEX'
value               │ NUMERIC    │ Current index value
change              │ NUMERIC    │ Point change today
change_percent      │ NUMERIC    │ Percentage change (e.g., 0.68)
high                │ NUMERIC    │ Day high
low                 │ NUMERIC    │ Day low
open                │ NUMERIC    │ Opening value
updated_at          │ TIMESTAMP  │ Data fetch time
```

**Example Data:**
```json
{
  "id": "660e8400-e29b-41d4-a716-446655440011",
  "index_name": "NIFTY",
  "value": 18500.50,
  "change": 125.25,
  "change_percent": 0.68,
  "high": 18520.00,
  "low": 18350.00,
  "open": 18375.25,
  "updated_at": "2024-03-17 15:45:30"
}
```

---

## 🔄 Data Flow

### 1. News Fetching & Processing Flow

```
User clicks "Refresh News" or /api/init endpoint
    │
    ▼
fetchNewsFromAPI() - NewsAPI
    │ (7 keywords: Nifty, Sensex, Indian stock market, etc.)
    │ (Rate limited: 300ms delay between requests)
    ▼
Process each article:
    ├─ Remove null values
    ├─ Filter only finance-related (FINANCE_KEYWORDS)
    ├─ Remove duplicates (by title)
    ├─ Sort by date (newest first)
    ├─ Analyze sentiment (positive/negative/neutral)
    └─ Simplify complex text to plain English
    │
    ▼
checkForDuplicates() - Query Supabase
    │ (Get existing titles from news table)
    │
    ▼
INSERT new records - Supabase
    │ (Skip if title already exists)
    │
    ▼
Return stats: { total, processed, stored }
```

### 2. Market Data Flow

```
User visits home or calls /api/market
    │
    ▼
getLatestMarketData() - Supabase
    │ (Get latest NIFTY and SENSEX from market_data table)
    │
    ▼
Format and return to frontend
    │
    ▼
Frontend displays with color coding:
    ├─ Green if change > 0
    └─ Red if change < 0
```

### 3. Sentiment Analysis Flow

```
News title + description
    │
    ▼
analyzeSentiment() function:
    ├─ Count positive keywords (rise, gain, growth, etc.)
    ├─ Count negative keywords (fall, loss, crash, etc.)
    │
    ▼
Determine sentiment:
    ├─ If positive > negative → 'positive' (green 📈)
    ├─ If negative > positive → 'negative' (red 📉)
    └─ Otherwise → 'neutral' (gray ➡️)
```

---

## 🔑 API Endpoints Hierarchy

```
GET/POST /api/health
    └─ Server status check

GET/POST /api/init
    └─ Initialize app (fetch & store initial data)

/api/news
    ├─ GET / ...................... All news (paginated)
    ├─ GET /top/:count ............ Top N articles
    ├─ GET /sentiment/:sentiment .. Filtered by sentiment
    └─ POST /refresh .............. Fetch & store new news

/api/market
    ├─ GET / ...................... Latest market data
    ├─ GET /history/:indexName .... Historical data
    └─ POST /refresh .............. Fetch latest prices

/api/summary
    └─ GET / ...................... Market mood + top news
```

---

## 🧠 Filtering Logic

### Financial Keyword Check
```
Article is included IF:
    title includes: stock, market, nifty, sensex, rbi, ipo, etc.
    AND/OR
    description includes: stock, market, nifty, sensex, rbi, ipo, etc.
```

### Duplicate Prevention
```
1. Get all existing titles from news table
2. Normalize new article title (lowercase, trim)
3. Compare against Set of existing titles
4. Only insert if title NOT in Set
```

### Sorting Logic
```
News sorted by: published_at DESC (newest first)
Market data sorted by: updated_at DESC (last updated first)
```

---

## 🔐 Security Considerations

### Current Setup (Development)
- ✅ API keys stored in .env (not committed)
- ✅ CORS enabled for local development
- ✅ Supabase RLS disabled (not enforced)

### Production Checklist
- [ ] Enable Supabase Row Level Security (RLS)
- [ ] Setup proper CORS (whitelist specific domains)
- [ ] Add rate limiting middleware
- [ ] Use environment-specific API keys
- [ ] Implement user authentication
- [ ] Add request validation/sanitization
- [ ] Use HTTPS only
- [ ] Add API key rotation

---

## ⚡ Performance Optimization

### Indexes
```sql
-- Significantly speeds up:
-- 1. Filtering by sentiment
-- 2. Sorting by published date
-- 3. Getting latest news
CREATE INDEX idx_news_sentiment ON news(sentiment);
CREATE INDEX idx_news_published_at ON news(published_at DESC);
```

### Caching Strategy
- Frontend: Axios response cached in state
- Auto-refresh: Every 5 minutes
- Manual refresh: Click button anytime
- Query parameters: ?limit=50 for pagination

### Rate Limiting
- NewsAPI: 300ms delay between requests
- Finnhub: Built-in 60 req/min limit
- Database: Connection pooling handled by Supabase

---

## 🐛 Common Issues & Solutions

### Issue 1: Duplicate Articles
**Cause**: Same news fetched multiple times or from different sources
**Solution**: Duplicate prevention in storeNewsInSupabase()
```javascript
// Compares titles (normalized) before insertion
if (!existingTitles.has(article.title.toLowerCase())) {
  // Insert
}
```

### Issue 2: Sentiment Accuracy
**Cause**: Simple keyword matching isn't 100% accurate
**Solution**: Consider ML-based sentiment analysis for production
```javascript
// Current: Keyword counting
// Future: Use pre-trained model (HuggingFace, IBM Watson, etc.)
```

### Issue 3: Rate Limiting
**Cause**: Free tier API calls exhausted
**Solution**:
- NewsAPI: 100/day free → Wait 24h or upgrade
- Finnhub: 60/min free → Requests auto-queue
- Add caching layer (Redis)

---

## 🔧 Customization Guide

### Add New Market Index

1. **Update marketService.js:**
```javascript
const MARKET_SYMBOLS = {
  NIFTY: '^NSEI',
  SENSEX: '^BSESN',
  BANKEX: '^BSBANK'  // New!
};
```

2. **Update Sentient Analysis**

Modify `backend/utils/sentiment.js`:
```javascript
const POSITIVE_KEYWORDS = [
  'gain', 'rise', 'growth', 'rally',
  'your_new_positive_keyword'
];
```

### Change News Keywords

Edit `backend/services/newsService.js`:
```javascript
const KEYWORDS = [
  'Nifty',
  'Sensex',
  'Your Custom Keyword',  // Add here
  'RBI'
];
```

### Modify Refresh Interval

Edit `frontend/src/pages/Home.jsx`:
```javascript
// Change 5 * 60 * 1000 to desired milliseconds
const interval = setInterval(fetchData, 10 * 60 * 1000); // 10 minutes
```

---

## 📊 Statistics & Metrics

### Data Collection Points
- News fetched per refresh
- News stored per refresh
- Sentiment distribution (positive/negative/neutral %)
- Market movements (daily change %)
- API response times
- Database query times

### Monitoring (Future Enhancement)
```javascript
// Example: Add to backend
const metrics = {
  newsApiCalls: 0,
  newsStor: 0,
  avgResponseTime: 0,
  failedRequests: 0
};
```

---

## 🚀 Deployment Architecture

### Development (Current)
```
Local Machine:
├─ Backend: localhost:5000
├─ Frontend: localhost:3000
└─ Supabase: Cloud (free tier)
```

### Production (Recommended)
```
Infrastructure:
├─ Frontend: Vercel / Netlify
├─ Backend: Heroku / AWS Lambda / Railway
└─ Database: Supabase (managed PostgreSQL)
```

---

## 📈 Growth Roadmap

### Phase 1 (Current)
- ✅ Nifty & Sensex
- ✅ News filtering & sentiment
- ✅ Basic UI

### Phase 2 (Recommended)
- [ ] Add more indices (Bank Nifty, Nifty IT, etc.)
- [ ] User accounts & watchlists
- [ ] Email notifications
- [ ] Advanced charting

### Phase 3 (Future)
- [ ] ML-based sentiment analysis
- [ ] Stock price predictions
- [ ] Portfolio tracking
- [ ] Mobile app (React Native)
- [ ] Social trading features

---

This document covers the complete architecture and is maintained as the source of truth for the system design.
