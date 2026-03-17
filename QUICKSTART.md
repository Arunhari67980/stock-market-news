# 🚀 Quick Start Guide (5 Minutes)

## TLDR - Get Running in 5 Steps

### Step 1️⃣: Get API Keys (2 min)
1. NewsAPI: https://newsapi.org → Sign up → Copy key
2. Finnhub: https://finnhub.io → Sign up → Copy key
3. Supabase: https://supabase.com → Create project → Get credentials

### Step 2️⃣: Setup Supabase Database (1 min)
1. In Supabase → SQL Editor → Run this:
```sql
DEFAULT CREATE TABLE news (id UUID DEFAULT gen_random_uuid() PRIMARY KEY, title TEXT NOT NULL, description TEXT, source TEXT, url TEXT NOT NULL UNIQUE, image_url TEXT, published_at TIMESTAMP NOT NULL, sentiment TEXT NOT NULL DEFAULT 'neutral', simplified TEXT, created_at TIMESTAMP DEFAULT NOW(), updated_at TIMESTAMP DEFAULT NOW());

CREATE TABLE market_data (id UUID DEFAULT gen_random_uuid() PRIMARY KEY, index_name TEXT NOT NULL, value NUMERIC NOT NULL, change NUMERIC DEFAULT 0, change_percent NUMERIC DEFAULT 0, high NUMERIC, low NUMERIC, open NUMERIC, updated_at TIMESTAMP DEFAULT NOW());

CREATE INDEX idx_news_sentiment ON news(sentiment); CREATE INDEX idx_news_published_at ON news(published_at DESC); CREATE INDEX idx_market_data_index_name ON market_data(index_name);
```

### Step 3️⃣: Backend Setup (1 min)
```bash
cd d:\stock\backend
npm install
copy .env.example .env
# Edit .env with your keys
npm start
```

### Step 4️⃣: Frontend Setup (1 min)
```bash
cd d:\stock\frontend
npm install
copy .env.example .env
# Edit .env with your keys
npm run dev
```

### Step 5️⃣: Open App (30 sec)
- Go to: http://localhost:3000
- Click "Initialize App"
- Done! 🎉

---

## Essential Commands

```bash
# Backend
cd backend && npm start          # Start backend
cd backend && npm run dev        # Start with auto-reload

# Frontend  
cd frontend && npm run dev       # Start frontend
cd frontend && npm run build     # Build for production

# Testing
curl http://localhost:5000/api/health
curl http://localhost:5000/api/news
```

---

## File Locations for Keys

**Backend .env:**
```
d:\stock\backend\.env
```

**Frontend .env:**
```
d:\stock\frontend\.env
```

**Copy this template:**
```env
# Backend
NEWS_API_KEY=xxx
FINNHUB_API_KEY=xxx
SUPABASE_URL=xxx
SUPABASE_ANON_KEY=xxx
PORT=5000

# Frontend
VITE_API_BASE_URL=http://localhost:5000
VITE_SUPABASE_URL=xxx
VITE_SUPABASE_ANON_KEY=xxx
```

---

## Verify Everything Works

```bash
# Terminal 1: Check backend
curl http://localhost:5000/api/health
# Should return: {"status":"Server is running",...}

# Terminal 2: Check frontend
# Visit http://localhost:3000
# Should load without errors
```

---

## If Something Breaks

| Error | Fix |
|-------|-----|
| `Cannot connect to localhost:5000` | Start backend: `npm start` |
| `Missing Supabase credentials` | Check .env file exists and is filled |
| `Blank page in browser` | Check F12 console for errors |
| `429 Rate Limited` | Wait 24h or upgrade NewsAPI |
| `No data showing` | Click "Initialize App" button |

---

## What You Get

✅ Real-time Indian stock market news
✅ AI sentiment analysis (Positive/Negative/Neutral)
✅ Simplified news explanations
✅ Live Nifty & Sensex prices
✅ Market summary ("Market in 2 Minutes")
✅ Full-text search
✅ Auto-refresh every 5 minutes
✅ Beautiful UI with Tailwind CSS

---

## Next Steps

- Read full [README.md](README.md)
- Check [SETUP.md](SETUP.md) for detailed guide
- Review [ARCHITECTURE.md](ARCHITECTURE.md) for tech details

---

**Happy Trading! 📈**
