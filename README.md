# Stock Market News Filtering & Insights Platform

A production-ready web application that provides **ONLY relevant, high-quality stock market news** focused on Indian markets (Nifty, Sensex), filters out noise, and explains news in simple terms.

**🎯 Live Demo**: Home page shows top 5 important news + News page with full filtered list
**⚙️ Stack**: React (Vite) + Express.js + Supabase (PostgreSQL) + NewsAPI + Finnhub

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Supabase Setup](#supabase-setup)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### 🎨 Frontend
- **Home Page**: Market overview, sentiment summary, top 5 news, gainers/losers
- **News Page**: Full filtered news list with search and sentiment filters
- **Real-time Market Data**: Nifty and Sensex prices with percentage changes
- **Sentiment Analysis**: Green (Positive), Red (Negative), Gray (Neutral)
- **Simplified Explanations**: Complex news converted to simple English
- **Auto-Refresh**: Updates every 5 minutes
- **Responsive Design**: Works perfectly on desktop and mobile

### 📊 Backend Features
- **Smart News Filtering**: Removes duplicates, keeps only finance-related news
- **Sentiment Analysis**: Categorizes news as Positive, Negative, or Neutral
- **News Simplification**: Converts complex terminology to simple English
- **Market Data Integration**: Real-time stock prices from Finnhub
- **Supabase Integration**: Persistent storage with duplicate prevention
- **Batch Processing**: Handles multiple keywords efficiently
- **Rate Limiting Protection**: Built-in delays to avoid API throttling

### 🤖 Smart Features
- "**Market in 2 Minutes**": Daily summary with overall market mood
- **Duplicate Prevention**: Automatically removes duplicate news from storage
- **Financial Keyword Filtering**: Only shows market-relevant news
- **Auto-refresh**: Periodic data updates without user interaction

---

## 🛠 Tech Stack

| Component | Technology |
|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS |
| **Backend** | Node.js + Express.js |
| **Database** | Supabase (PostgreSQL) |
| **APIs** | NewsAPI + Finnhub |
| **HTTP Client** | Axios |
| **State Management** | React Hooks |

---

## 📦 Prerequisites

Before starting, you need:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **Supabase Account** (Free tier)
   - Sign up: https://app.supabase.com
   - Create a new project
   - Get credentials (URL + Anon Key)

3. **NewsAPI Key** (Free tier)
   - Sign up: https://newsapi.org/
   - Get your API key from dashboard
   - Rate limit: 100 requests/day free tier

4. **Finnhub API Key** (Free tier)
   - Sign up: https://finnhub.io/
   - Get your API key from dashboard
   - Rate limit: 60 requests/minute free tier

---

## 🗄️ Supabase Setup (CRITICAL - Must Do First!)

### Step 1: Create Supabase Project
1. Go to https://app.supabase.com
2. Click "New Project"
3. Enter project name: `stock-market-news`
4. Set password (save it!)
5. Wait 2-3 minutes for project creation

### Step 2: Get Your Credentials
1. Go to Settings → API
2. Copy **Project URL** → save as `SUPABASE_URL`
3. Copy **Anon Public** key → save as `SUPABASE_ANON_KEY`

### Step 3: Create Tables

Open **SQL Editor** in Supabase and run these SQL commands:

#### Table 1: news
```sql
CREATE TABLE news (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  source TEXT,
  url TEXT NOT NULL UNIQUE,
  image_url TEXT,
  published_at TIMESTAMP NOT NULL,
  sentiment TEXT NOT NULL CHECK (sentiment IN ('positive', 'negative', 'neutral')),
  simplified TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_news_sentiment ON news(sentiment);
CREATE INDEX idx_news_published_at ON news(published_at DESC);
CREATE INDEX idx_news_created_at ON news(created_at DESC);
```

#### Table 2: market_data
```sql
CREATE TABLE market_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  index_name TEXT NOT NULL CHECK (index_name IN ('NIFTY', 'SENSEX')),
  value NUMERIC NOT NULL,
  change NUMERIC,
  change_percent NUMERIC,
  high NUMERIC,
  low NUMERIC,
  open NUMERIC,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_market_data_index_name ON market_data(index_name);
CREATE INDEX idx_market_data_updated_at ON market_data(updated_at DESC);
```

### Step 4: Enable RLS (Security)
1. Click on each table
2. Go to "RLS" tab
3. Click "Enable RLS"
4. Click "Add RLS policy" → Skip (for demo) or set up custom policies

---

## 🚀 Installation & Setup

### Step 1: Clone/Download Project
```bash
cd d:
cd stock
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env and add your keys:
# NEWS_API_KEY=your_key_here
# FINNHUB_API_KEY=your_key_here
# SUPABASE_URL=your_url_here
# SUPABASE_ANON_KEY=your_key_here
```

### Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env and add:
# VITE_API_BASE_URL=http://localhost:5000
# VITE_SUPABASE_URL=your_url_here
# VITE_SUPABASE_ANON_KEY=your_key_here
```

---

## ⚙️ Configuration

### Backend Configuration (.env)
```env
# News API Configuration
NEWS_API_KEY=your_newsapi_key_here

# Finnhub API Configuration
FINNHUB_API_KEY=your_finnhub_key_here

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

### Frontend Configuration (.env)
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000

# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

---

## 📖 Running the Application

### Option 1: Run Both in Terminal

**Terminal 1 - Start Backend:**
```bash
cd d:\stock\backend
npm start
# Output: "Stock Market News Backend Server running on port 5000"
```

**Terminal 2 - Start Frontend:**
```bash
cd d:\stock\frontend
npm run dev
# Output: "VITE v4.x.x  ready in xxx ms"
# Visit: http://localhost:3000
```

### Option 2: Use npm (With nodemon - Auto-restart)

```bash
# Backend (with auto-reload)
cd backend
npm install -g nodemon  # First time only
npm run dev
```

### Verify Backend is Running
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"Server is running",...}
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 📰 News Endpoints

**Get All News**
```
GET /api/news?limit=50
Response: {
  "success": true,
  "count": 42,
  "data": [{ article objects }]
}
```

**Get Top N News**
```
GET /api/news/top/5
Response: { "success": true, "count": 5, "data": [...] }
```

**Get News by Sentiment**
```
GET /api/news/sentiment/positive?limit=20
Params: sentiment = "positive" | "negative" | "neutral"
Response: { "success": true, "sentiment": "positive", "data": [...] }
```

**Refresh News**
```
POST /api/news/refresh
Response: {
  "success": true,
  "message": "News refreshed successfully",
  "stats": { "total": 120, "processed": 50, "stored": 12 }
}
```

#### 📊 Market Endpoints

**Get Current Market Data**
```
GET /api/market
Response: {
  "success": true,
  "data": {
    "NIFTY": { "value": 18500, "change": 125, "change_percent": 0.68, ... },
    "SENSEX": { "value": 62000, "change": 250, "change_percent": 0.41, ... }
  }
}
```

**Get Market History**
```
GET /api/market/history/NIFTY?limit=30
Response: { "success": true, "indexName": "NIFTY", "count": 30, "data": [...] }
```

**Refresh Market Data**
```
POST /api/market/refresh
Response: { "success": true, "message": "Market data refreshed", "data": [...] }
```

#### 📈 Summary Endpoints

**Get Market Summary**
```
GET /api/summary
Response: {
  "success": true,
  "summary": {
    "overallMood": "Bullish",
    "topNewsCount": 3,
    "positiveSentiments": 2,
    "negativeSentiments": 1,
    "marketData": { ... }
  },
  "topNews": [...]
}
```

**Initialize App (First Run)**
```
POST /api/init
Response: {
  "success": true,
  "message": "Application initialized successfully",
  "news": { "total": 120, "processed": 50, "stored": 12 },
  "market": { "count": 2, "data": [...] }
}
```

---

## 📁 Project Structure

```
stock/
├── backend/
│   ├── config/
│   │   └── supabase.js          # Supabase initialization
│   ├── services/
│   │   ├── newsService.js        # News fetching & processing
│   │   └── marketService.js      # Market data handling
│   ├── utils/
│   │   ├── sentiment.js          # Sentiment analysis
│   │   ├── filter.js             # News filtering logic
│   │   └── simplify.js           # News simplification
│   ├── routes/
│   │   ├── newsRoutes.js         # News API endpoints
│   │   └── marketRoutes.js       # Market API endpoints
│   ├── server.js                 # Main Express server
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation bar
│   │   │   ├── MarketOverview.jsx # Market indices display
│   │   │   ├── NewsCard.jsx      # Individual news card
│   │   │   ├── SummaryCard.jsx   # Market summary
│   │   │   └── GainersLosers.jsx # Positive/negative news
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Home page
│   │   │   └── News.jsx          # News listing page
│   │   ├── services/
│   │   │   └── api.js            # API client with axios
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Tailwind styles
│   ├── index.html                # HTML template
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── postcss.config.js         # PostCSS config
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── README.md                     # This file
└── SETUP.md                      # Detailed setup guide
```

---

## 🧠 Key Logic Explained

### Sentiment Analysis
- **Positive**: Keywords like "gain", "rise", "growth", "profit", "rally"
- **Negative**: Keywords like "fall", "loss", "crash", "decline", "plunge"
- **Neutral**: Everything else

### News Filtering
1. Fetches news from NewsAPI for 7 keywords: Nifty, Sensex, Indian stock market, RBI, IPO, BSE, NSE
2. Filters only finance-related articles
3. Removes null values and duplicates
4. Sorts by publication date (newest first)
5. Applies sentiment analysis
6. Simplifies complex terms

### Duplicate Prevention
- Checks title against existing database entries
- Compares with normalized titles (lowercase)
- Only inserts new articles

---

## 🐛 Troubleshooting

### "Cannot connect to backend"
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5000`

**Solution**:
1. Make sure backend is running: `cd backend && npm start`
2. Check port isn't blocked: `netstat -ano | findstr :5000` (Windows)
3. Verify .env has correct keys

### "Supabase credentials invalid"
**Error**: `Missing Supabase credentials in environment variables`

**Solution**:
1. Create `.env` file in backend folder
2. Copy from `.env.example`
3. Add your actual Supabase URL and API key
4. Restart backend: `npm start`

### "News API rate limit exceeded"
**Error**: `429 Too Many Requests`

**Solution**:
1. NewsAPI free tier: 100 requests/day
2. Wait 24 hours or upgrade account
3. Or reduce keyword count in newsService.js

### "No news showing up"
**Possible Issues**:
1. Backend not fetching: Check console for errors
2. Supabase table not created: Run SQL commands in Supabase dashboard
3. Invalid API credentials: Verify all keys in .env files
4. Network issues: Check CORS and firewall settings

**Quick Debug**:
```bash
# Test backend directly:
curl http://localhost:5000/api/news

# If empty, try initializing:
curl -X POST http://localhost:5000/api/init
```

### "Frontend shows blank page"
**Solution**:
1. Check browser console for errors: Press F12
2. Make sure backend is running on port 5000
3. Check VITE_API_BASE_URL in frontend .env
4. Clear browser cache: Ctrl+Shift+Delete

---

## 📱 Usage Walkthrough

### First Time Setup
1. Start backend: `npm start` (from backend folder)
2. Start frontend: `npm run dev` (from frontend folder)
3. Open http://localhost:3000
4. Click "Initialize App" button
5. Wait 30-60 seconds for data to load

### Using the App

**Home Page**:
- Shows market overview (Nifty & Sensex)
- "Market in 2 Minutes" summary
- Top positive/negative news
- Auto-refreshes every 5 minutes

**News Page**:
- Browse all filtered news
- Search by title/content
- Filter by sentiment (Positive/Negative/Neutral)
- Click "Read Full" to open source article

**Refresh Data**:
- Click "Refresh" button in navbar
- Or use "Refresh Data" button on home page
- Manually call: `curl -X POST http://localhost:5000/api/news/refresh`

---

## 🔒 Security Notes

1. **Never commit .env files** - Already in .gitignore
2. **Rotate API keys regularly** - Update in Supabase dashboard
3. **Database RLS**: Enable Row Level Security for production
4. **CORS**: Currently allows all origins (update for production)
5. **Rate Limiting**: Consider adding rate limiting middleware for production

---

## 📈 Performance Tips

1. **Cache Strategy**: Frontend caches API responses
2. **Auto-refresh**: Set to 5 minutes (configurable)
3. **Pagination**: News endpoint supports limit parameter
4. **Database Indexes**: Already created on key columns
5. **Lazy Loading**: News cards load on scroll

---

## 🚀 Deployment (Basic Guide)

### Deploy Backend to Heroku:
```bash
cd backend
heroku create stock-market-news-api
git push heroku main
```

### Deploy Frontend to Vercel:
```bash
cd frontend
npm run build
vercel
```

---

## 📞 Support

If you encounter issues:
1. Check this README's Troubleshooting section
2. Verify all API keys are correct
3. Check that Supabase tables are created
4. Look at console errors (F12 in browser)
5. Check backend logs for errors

---

## 📄 License

MIT License - Feel free to use and modify

---

## 🎉 You're All Set!

Your production-ready stock market news application is ready to use!

**Next Steps**:
1. Add your API keys to .env files
2. Run the application
3. Explore the features
4. Customize as needed

**Happy Trading! 📊**
