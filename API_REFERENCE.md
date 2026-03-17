# API Reference Guide

## Base URL
```
http://localhost:5000
```

## Response Format
All endpoints return JSON:
```json
{
  "success": true/false,
  "data": {},
  "error": "error message (if failed)"
}
```

---

## 📰 News Endpoints

### GET /api/news
Get filtered news articles

**Parameters:**
```
limit (optional): Number of articles to return, default 50, max 100
```

**Example:**
```bash
curl http://localhost:5000/api/news?limit=20
```

**Response:**
```json
{
  "success": true,
  "count": 20,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Nifty reaches all-time high",
      "description": "The index crossed...",
      "source": "Reuters",
      "url": "https://article.com",
      "image_url": "https://image.url",
      "published_at": "2024-03-17T10:30:00Z",
      "sentiment": "positive",
      "simplified": "Indian stock market went up because...",
      "created_at": "2024-03-17T10:35:00Z",
      "updated_at": "2024-03-17T10:35:00Z"
    }
  ]
}
```

---

### GET /api/news/top/:count
Get top N news articles

**Parameters:**
```
count (url param): 1-20 articles to return
```

**Example:**
```bash
curl http://localhost:5000/api/news/top/5
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

---

### GET /api/news/sentiment/:sentiment
Filter news by sentiment

**Parameters:**
```
sentiment (url param): "positive" | "negative" | "neutral"
limit (query param): Number of articles (default 20, max 100)
```

**Example:**
```bash
curl http://localhost:5000/api/news/sentiment/positive?limit=10
```

**Response:**
```json
{
  "success": true,
  "sentiment": "positive",
  "count": 10,
  "data": [...]
}
```

---

### POST /api/news/refresh
Manually refresh news from APIs

**Example:**
```bash
curl -X POST http://localhost:5000/api/news/refresh
```

**Response:**
```json
{
  "success": true,
  "message": "News refreshed successfully",
  "stats": {
    "total": 350,
    "processed": 120,
    "stored": 45
  }
}
```

**What happens:**
1. Fetches latest news from NewsAPI (7 keywords)
2. Processes and filters articles
3. Analyzes sentiment
4. Simplifies text
5. Stores new articles in Supabase
6. Returns statistics

---

## 📊 Market Endpoints

### GET /api/market
Get latest market data for all indices

**Example:**
```bash
curl http://localhost:5000/api/market
```

**Response:**
```json
{
  "success": true,
  "data": {
    "NIFTY": {
      "id": "660e8400-e29b-41d4-a716-446655440011",
      "index_name": "NIFTY",
      "value": 18500.50,
      "change": 125.25,
      "change_percent": 0.68,
      "high": 18520.00,
      "low": 18350.00,
      "open": 18375.25,
      "updated_at": "2024-03-17T15:45:30Z"
    },
    "SENSEX": {
      "index_name": "SENSEX",
      "value": 62000.00,
      "change": 250.00,
      "change_percent": 0.41,
      "high": 62150.00,
      "low": 61800.00,
      "open": 61850.00,
      "updated_at": "2024-03-17T15:45:30Z"
    }
  }
}
```

---

### GET /api/market/history/:indexName
Get historical market data for an index

**Parameters:**
```
indexName (url param): "NIFTY" | "SENSEX"
limit (query param): Number of data points (default 30, max 100)
```

**Example:**
```bash
curl http://localhost:5000/api/market/history/NIFTY?limit=10
```

**Response:**
```json
{
  "success": true,
  "indexName": "NIFTY",
  "count": 10,
  "data": [
    {
      "id": "...",
      "index_name": "NIFTY",
      "value": 18375.25,
      "change": 100.00,
      "change_percent": 0.55,
      "updated_at": "2024-03-17T14:45:30Z"
    }
  ]
}
```

---

### POST /api/market/refresh
Manually refresh market data from Finnhub

**Example:**
```bash
curl -X POST http://localhost:5000/api/market/refresh
```

**Response:**
```json
{
  "success": true,
  "message": "Market data refreshed successfully",
  "data": [
    {
      "indexName": "NIFTY",
      "value": 18500.50,
      "change": 125.25,
      "changePercent": 0.68,
      "high": 18520.00,
      "low": 18350.00,
      "open": 18375.25,
      "timestamp": "2024-03-17T15:50:00Z"
    }
  ]
}
```

---

## 📈 Summary Endpoint

### GET /api/summary
Get combined market summary and top news

**Example:**
```bash
curl http://localhost:5000/api/summary
```

**Response:**
```json
{
  "success": true,
  "summary": {
    "overallMood": "Bullish",
    "topNewsCount": 5,
    "positiveSentiments": 3,
    "negativeSentiments": 2,
    "marketData": {
      "NIFTY": {...},
      "SENSEX": {...}
    },
    "marketSummary": [
      {
        "index": "NIFTY",
        "value": 18500.50,
        "change": 125.25,
        "changePercent": 0.68
      }
    ]
  },
  "topNews": [
    {...}, {...}, {...}
  ]
}
```

---

## 🔧 Initialization Endpoint

### POST /api/init
Initialize the application (fetch and store initial data)

Use this on first run to populate the database.

**Example:**
```bash
curl -X POST http://localhost:5000/api/init
```

**Response:**
```json
{
  "success": true,
  "message": "Application initialized successfully",
  "news": {
    "total": 350,
    "processed": 120,
    "stored": 45
  },
  "market": {
    "count": 2,
    "data": [...]
  }
}
```

**What happens:**
1. Fetches news from NewsAPI
2. Fetches market data from Finnhub
3. Stores everything in Supabase
4. Returns statistics

---

## ❤️ Health Check

### GET /api/health
Simple health check endpoint

**Example:**
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-03-17T15:55:00.000Z"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid sentiment. Must be: positive, negative, or neutral"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Route not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

---

## Rate Limits

| API | Limit | Note |
|-----|-------|------|
| NewsAPI | 100 req/day | Free tier |
| Finnhub | 60 req/min | Free tier, auto-queues |
| Backend | None | Self-hosted |
| Supabase | Project dependent | Free tier is generous |

---

## Testing Endpoints

### Using cURL (Windows PowerShell)
```powershell
# Health check
curl.exe -Uri "http://localhost:5000/api/health" -Method Get

# Get news
curl.exe -Uri "http://localhost:5000/api/news?limit=5" -Method Get

# Get market
curl.exe -Uri "http://localhost:5000/api/market" -Method Get

# Initialize
curl.exe -Uri "http://localhost:5000/api/init" -Method Post
```

### Using Python
```python
import requests

# Health
response = requests.get("http://localhost:5000/api/health")
print(response.json())

# News
response = requests.get("http://localhost:5000/api/news?limit=5")
print(response.json())

# Init
response = requests.post("http://localhost:5000/api/init")
print(response.json())
```

### Using JavaScript/Axios
```javascript
const axios = require('axios');

// Health
axios.get('http://localhost:5000/api/health')
  .then(res => console.log(res.data))
  .catch(err => console.error(err));

// News
axios.get('http://localhost:5000/api/news?limit=5')
  .then(res => console.log(res.data))
  .catch(err => console.error(err));
```

---

## Common Query Patterns

### Get latest 5 positive news
```bash
curl "http://localhost:5000/api/news/sentiment/positive?limit=5"
```

### Get 10 newest articles
```bash
curl "http://localhost:5000/api/news?limit=10"
```

### Get market data with summary
```bash
curl "http://localhost:5000/api/summary"
```

### Refresh everything
```bash
curl -X POST "http://localhost:5000/api/init"
```

---

## Response Time Expectations

| Endpoint | Response Time |
|----------|---------------|
| /api/health | < 10ms |
| /api/news | 50-200ms |
| /api/market | 50-150ms |
| /api/summary | 100-300ms |
| /api/init | 30-120 seconds (first run) |

---

This API documentation is current as of version 1.0.0
