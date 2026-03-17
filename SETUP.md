# Complete Step-by-Step Setup Guide

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js v16+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Supabase account created (free at supabase.com)
- [ ] NewsAPI key obtained (free at newsapi.org)
- [ ] Finnhub API key obtained (free at finnhub.io)
- [ ] A code editor (VS Code recommended)

---

## 🔧 Step 1: Install Node.js

1. Visit https://nodejs.org/
2. Download LTS version
3. Run installer and follow prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

---

## 🗄️ Step 2: Supabase Setup (Most Important!)

### 2.1 Create Project
1. Go to https://app.supabase.com
2. Sign up or login
3. Click "New Project"
4. Fill in:
   - **Name**: stock-market-news
   - **Database Password**: Something strong (save it!)
   - **Region**: Closest to you
5. Click "Create new project"
6. Wait 2-3 minutes for deployment

### 2.2 Get Your Credentials
1. After creation, you'll be in the dashboard
2. Go to **Settings** → **API** (left sidebar)
3. You'll see:
   - Project URL (starts with https://...)
   - Anon Public (the API key)

**Save these values!**

### 2.3 Create Database Tables

1. In Supabase, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy and paste this entire SQL:

```sql
-- Create news table
CREATE TABLE IF NOT EXISTS news (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  source TEXT,
  url TEXT NOT NULL UNIQUE,
  image_url TEXT,
  published_at TIMESTAMP NOT NULL,
  sentiment TEXT NOT NULL DEFAULT 'neutral' CHECK (sentiment IN ('positive', 'negative', 'neutral')),
  simplified TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create market_data table
CREATE TABLE IF NOT EXISTS market_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  index_name TEXT NOT NULL CHECK (index_name IN ('NIFTY', 'SENSEX')),
  value NUMERIC NOT NULL,
  change NUMERIC DEFAULT 0,
  change_percent NUMERIC DEFAULT 0,
  high NUMERIC,
  low NUMERIC,
  open NUMERIC,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_news_sentiment ON news(sentiment);
CREATE INDEX IF NOT EXISTS idx_news_published_at ON news(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_created_at ON news(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_market_data_index_name ON market_data(index_name);
CREATE INDEX IF NOT EXISTS idx_market_data_updated_at ON market_data(updated_at DESC);
```

4. Click "Run" (or Ctrl+Enter)
5. You should see confirmation

✅ **Tables created successfully!**

---

## 🔑 Step 3: Get API Keys

### 3.1 NewsAPI Key
1. Go to https://newsapi.org/
2. Click "Get API Key" button
3. Sign up
4. Verify email
5. Go to your account dashboard
6. Copy your API key (looks like: `1a2b3c4d5e...`)

### 3.2 Finnhub API Key
1. Go to https://finnhub.io/
2. Click "Sign up" 
3. Create account
4. After email confirmation, you'll see API key on dashboard
5. Copy your API key (looks like: `sandbox_abc123...`)

---

## 📂 Step 4: Project Setup

### 4.1 Navigate to Project
```bash
cd d:\stock
```

Display contents to verify structure:
```bash
dir
# You should see: backend, frontend folders
```

---

## 🔧 Step 5: Backend Setup

### 5.1 Navigate to Backend
```bash
cd backend
```

### 5.2 Install Dependencies
```bash
npm install
```
This will download all required packages (takes 1-2 minutes).

### 5.3 Create .env File

Option A: Using Copy Command (Windows)
```bash
copy .env.example .env
```

Option B: Manual Creation
- Open `.env.example` in your editor
- Copy all content
- Create new file `.env`
- Paste content

### 5.4 Edit .env File with Your Keys

Open `.env` and replace with your actual values:

```env
# Get from: https://newsapi.org/ (your account → API key)
NEWS_API_KEY=your_actual_newsapi_key_here

# Get from: https://finnhub.io/ (dashboard)
FINNHUB_API_KEY=your_actual_finnhub_key_here

# Get from: Supabase Settings → API
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_actual_anon_key_here

PORT=5000
NODE_ENV=development
```

**Example (DON'T use these, they're fake):**
```env
NEWS_API_KEY=1a2b3c4d5e6f7g8h9i0j
FINNHUB_API_KEY=sandbox_abc123def456
SUPABASE_URL=https://abcdef123456.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
PORT=5000
NODE_ENV=development
```

### 5.5 Test Backend

Start the backend:
```bash
npm start
```

Expected output:
```
Stock Market News Backend Server running on port 5000
Environment: development
Visit http://localhost:5000/api/health to check the server
```

**If you see errors:**
- Check that all .env values are correct
- Verify Supabase tables were created
- Check internet connection

**Open a new terminal and test:**
```bash
curl http://localhost:5000/api/health
```

Should return something like:
```json
{"status":"Server is running","timestamp":"2024-03-17T..."}
```

✅ **Backend running successfully!**

---

## 🎨 Step 6: Frontend Setup

### 6.1 Open New Terminal (Keep backend running!)

In a **new terminal window**:
```bash
cd d:\stock\frontend
```

### 6.2 Install Dependencies
```bash
npm install
```

### 6.3 Create .env File

```bash
copy .env.example .env
```

### 6.4 Edit Frontend .env

Open `.env` and fill in:

```env
# This should match your backend URL
VITE_API_BASE_URL=http://localhost:5000

# Get from: Supabase Settings → API
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_actual_anon_key_here
```

### 6.5 Start Frontend

```bash
npm run dev
```

Expected output:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

---

## ✅ Step 7: Verify Everything Works

1. Open browser: http://localhost:3000
2. You should see the app with:
   - Blue navbar at top
   - "Welcome to Stock Market Insights" banner
   - "Initialize App" and "Refresh Data" buttons

3. Click "Initialize App"
4. Wait 30-60 seconds (first run fetches from APIs)
5. After loading, you should see:
   - Market Overview (Nifty, Sensex)
   - Market Summary ("Market in 2 Minutes")
   - News cards with sentiment colors
   - Positive/Negative news sections

✅ **Application is working!**

---

## 🎯 Troubleshooting Common Issues

### Issue: "Cannot GET /api/news"
**Cause**: Backend not running
**Fix**: 
```bash
cd d:\stock\backend
npm start
```

### Issue: "Error: connect ECONNREFUSED"
**Cause**: Frontend trying to reach backend that's not running
**Fix**: Make sure backend terminal shows "Server running on port 5000"

### Issue: "Missing Supabase credentials"
**Cause**: .env file not found or incomplete
**Fix**:
1. Check .env file exists in backend folder
2. Check all values are filled (not blank)
3. Restart backend: npm start

### Issue: "No news showing up"
**Cause**: Multiple possible reasons
**Fix**: Check in this order:
```bash
# 1. Check backend is running
curl http://localhost:5000/api/health

# 2. Test news endpoint
curl http://localhost:5000/api/news

# 3. Try initializing
curl -X POST http://localhost:5000/api/init
```

### Issue: "Supabase connection failed"
**Cause**: Invalid credentials
**Fix**:
1. Go to Supabase dashboard
2. Settings → API
3. Copy URL and keys again
4. Update .env
5. Restart backend

### Issue: API Key rate limits exceeded
**Cause**: Too many requests (free tier limited)
**Fix**:
- NewsAPI free: 100 requests/day
- Finnhub free: 60 requests/minute
- Wait 24 hours or upgrade account

---

## 📱 How to Use the App

### Home Page
- **Market Overview**: See Nifty and Sensex current prices
- **Market in 2 Minutes**: Get quick market mood (Bullish/Bearish/Neutral)
- **Positive News**: Green section shows bullish articles
- **Negative News**: Red section shows bearish articles

### News Page
- **Search Box**: Find news by keyword
- **Sentiment Filter**: Filter by Positive/Negative/Neutral
- **Read Full**: Click to open original article
- **Refresh**: Get latest news from APIs

### Refresh Data
- Click "Refresh" button in navbar anytime
- Auto-refreshes every 5 minutes
- Or manually: Visit `/api/news/refresh` endpoint

---

## 🔄 Development Workflow

### Keep Both Running
For active development, keep two terminals open:

**Terminal 1 (Backend - stays running)**:
```bash
cd d:\stock\backend
npm run dev
```
Use `npm run dev` instead of `npm start` for auto-restart on file changes.

**Terminal 2 (Frontend - stays running)**:
```bash
cd d:\stock\frontend  
npm run dev
```
Frontend hot-reloads automatically as you edit files.

### Make Changes
- Edit React files → See changes instantly in browser
- Edit Express routes → Restart backend (or use npm run dev)
- Edit .env → Restart both backend and frontend

---

## 🎓 Project Structure Understanding

```
stock/
├── backend/                 ← Python-like Express server
│   ├── services/           ← Business logic
│   ├── routes/             ← API endpoints
│   ├── utils/              ← Helper functions
│   ├── server.js           ← Main file to run
│   └── .env               ← YOUR API KEYS (don't share!)
│
└── frontend/               ← React web app
    ├── src/
    │   ├── components/     ← UI building blocks
    │   ├── pages/          ← Full pages
    │   └── services/       ← API calls
    ├── index.html          ← HTML template
    └── .env               ← Frontend config
```

---

## 🚀 Next Steps

1. ✅ Setup complete! Application running
2. 📖 Read main README.md in project root for full documentation
3. 🎨 Customize UI: Edit files in frontend/src/components/
4. 🔧 Customize filters: Edit backend/utils/filter.js
5. 📊 Add more markets: Edit services/marketService.js
6. 🌐 Deploy: Follow "Deployment" section in README.md

---

## 🎉 Congratulations!

You now have a fully functional stock market news application!

**What you built:**
- ✅ React frontend with Tailwind CSS
- ✅ Express.js backend with APIs
- ✅ Supabase PostgreSQL database
- ✅ Real-time market data from Finnhub
- ✅ News from NewsAPI with AI sentiment analysis
- ✅ News simplification to plain English
- ✅ Complete filtering and search system

**Enjoy your application! 📈📱**
