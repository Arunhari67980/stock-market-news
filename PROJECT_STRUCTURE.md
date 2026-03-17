# 📁 Complete Project Structure & File Guide

## 📊 Project Overview
```
stock/
├── 📋 Documentation Files
│   ├── README.md ........................ Main documentation (start here!)
│   ├── QUICKSTART.md ................... 5-minute quick start guide
│   ├── SETUP.md ........................ Detailed step-by-step setup
│   ├── ARCHITECTURE.md ................. System design & database schema
│   ├── API_REFERENCE.md ............... Complete API documentation
│   └── PROJECT_STRUCTURE.md ........... This file
│
├── 🔧 Backend (Node.js + Express)
│   └── backend/
│       ├── 📦 Dependencies
│       │   ├── package.json ............ Project configuration
│       │   ├── .env ................... Environment variables (CREATE THIS)
│       │   ├── .env.example ........... Template for .env
│       │   └── node_modules/ .......... Dependencies (auto-created)
│       │
│       ├── ⚙️ Configuration
│       │   └── config/
│       │       └── supabase.js ........ Supabase client setup
│       │
│       ├── 🧠 Business Logic
│       │   └── services/
│       │       ├── newsService.js .... News fetching, filtering, storage
│       │       └── marketService.js .. Market data from Finnhub
│       │
│       ├── 🛠️ Utilities
│       │   └── utils/
│       │       ├── sentiment.js ...... Sentiment analysis logic
│       │       ├── filter.js ......... News filtering & deduplication
│       │       └── simplify.js ....... Text simplification
│       │
│       ├── 🔗 API Routes
│       │   └── routes/
│       │       ├── newsRoutes.js .... News API endpoints
│       │       └── marketRoutes.js .. Market API endpoints
│       │
│       ├── 🚀 Main Server
│       │   └── server.js ............ Express server (npm start)
│       │
│       └── 🔐 Security
│           └── .gitignore ........... Exclude sensitive files
│
├── 🎨 Frontend (React + Vite)
│   └── frontend/
│       ├── 📦 Dependencies
│       │   ├── package.json ......... Project configuration
│       │   ├── .env ................ Environment variables (CREATE THIS)
│       │   ├── .env.example ........ Template for .env
│       │   └── node_modules/ ....... Dependencies (auto-created)
│       │
│       ├── 🎯 Entry Point
│       │   ├── index.html ......... HTML template
│       │   └── src/
│       │       ├── main.jsx ....... React entry point
│       │       └── App.jsx ........ Main app component
│       │
│       ├── 🎨 Components
│       │   └── src/components/
│       │       ├── Navbar.jsx ..................... Top navigation bar
│       │       ├── MarketOverview.jsx ............ Nifty/Sensex display
│       │       ├── NewsCard.jsx ................. Individual news item
│       │       ├── SummaryCard.jsx .............. Market summary
│       │       └── GainersLosers.jsx ............ Positive/negative news
│       │
│       ├── 📄 Pages
│       │   └── src/pages/
│       │       ├── Home.jsx ..................... Dashboard/home page
│       │       └── News.jsx ..................... Full news listing page
│       │
│       ├── 🔌 API Integration
│       │   └── src/services/
│       │       └── api.js ...................... Axios API client
│       │
│       ├── 🎨 Styling
│       │   └── src/index.css ................... Tailwind + custom styles
│       │
│       ├── ⚙️ Configuration Files
│       │   ├── vite.config.js ................ Vite bundler config
│       │   ├── tailwind.config.js ............ Tailwind CSS config
│       │   ├── postcss.config.js ............ PostCSS config
│       │   └── .gitignore ................... Exclude sensitive files
│       │
│       └── 📁 Built App (after npm run build)
│           └── dist/ ... Optimized production files
│
└── 🔐 Git Configuration
    └── .gitignore ...................... Global ignore rules (if exists)
```

---

## 📋 Quick File Reference

### Backend Files

| File | Purpose |
|------|---------|
| `server.js` | **START HERE** - Main Express server |
| `config/supabase.js` | Initialize Supabase connection |
| `services/newsService.js` | Fetch, filter, and simplify news |
| `services/marketService.js` | Fetch market data from Finnhub |
| `utils/sentiment.js` | Classify news sentiment |
| `utils/filter.js` | Remove duplicates and irrelevant news |
| `utils/simplify.js` | Convert complex text to simple English |
| `routes/newsRoutes.js` | All `/api/news` endpoints |
| `routes/marketRoutes.js` | All `/api/market` endpoints |
| `.env` | Your API keys (CREATE MANUALLY) |

### Frontend Files

| File | Purpose |
|------|---------|
| `index.html` | HTML template / entry point |
| `src/main.jsx` | ReactDOM render |
| `src/App.jsx` | Main app logic & routing |
| `src/index.css` | Tailwind CSS + custom styles |
| `src/services/api.js` | Axios HTTP client |
| `src/components/Navbar.jsx` | Top navigation |
| `src/components/MarketOverview.jsx` | Market indices display |
| `src/components/NewsCard.jsx` | Single news card |
| `src/components/SummaryCard.jsx` | Market mood summary |
| `src/components/GainersLosers.jsx` | Positive/negative news section |
| `src/pages/Home.jsx` | Dashboard page |
| `src/pages/News.jsx` | News listing & search page |
| `vite.config.js` | Vite build config |
| `tailwind.config.js` | Tailwind CSS configuration |
| `.env` | Frontend API config (CREATE MANUALLY) |

---

## 🚀 Getting Started Flow

```
1. Read this file → Understand structure
   ↓
2. Read QUICKSTART.md → 5-minute overview
   ↓
3. Read SETUP.md → Detailed step-by-step
   ↓
4. Setup Supabase database → Run SQL commands
   ↓
5. Get API keys → NewsAPI, Finnhub
   ↓
6. Create .env files → Backend & Frontend
   ↓
7. Run npm install → Both folders
   ↓
8. npm start (backend) → Terminal 1
   ↓
9. npm run dev (frontend) → Terminal 2
   ↓
10. Open http://localhost:3000 → Click "Initialize App"
   ↓
11. ✅ Success! Browse news and market data
```

---

## 🔄 Key Workflows

### Adding a New Feature

1. **Backend**: Create new service/route in `backend/services/` and `backend/routes/`
2. **Frontend**: Create component in `src/components/` or page in `src/pages/`
3. **API**: Add endpoint in API reference
4. **Test**: Use CURL or Postman to verify

### Debugging

1. **Backend issues**: Check `npm start` console output
2. **Frontend issues**: Open F12 in browser → Console tab
3. **Database issues**: Check Supabase dashboard → SQL Editor
4. **API issues**: Test with CURL: `curl http://localhost:5000/api/health`

### Deployment

1. **Backend**: Deploy to Heroku/Railway/AWS
2. **Frontend**: Deploy to Vercel/Netlify
3. **Database**: Already on Supabase Cloud
4. **Update**: Change VITE_API_BASE_URL to deployed backend URL

---

## 📊 File Statistics

| Category | Count | Files |
|----------|-------|-------|
| Backend Files | 12 | Services, Routes, Utils, Config |
| Frontend Files | 15 | Components, Pages, Services |
| Config Files | 8 | .env, package.json, config.js |
| Documentation | 6 | README, SETUP, ARCHITECTURE, etc. |
| **Total** | **41** | Complete project |

---

## 🔐 Files to Keep Secret

**NEVER commit these to Git:**
- `backend/.env` - Contains API keys
- `frontend/.env` - Contains Supabase keys
- `node_modules/` - Already in .gitignore
- `dist/` - Build output (in .gitignore)

**Always keep in .gitignore:**
```
node_modules/
.env
.env.local
dist/
build/
*.log
```

---

## 📈 Scalability Notes

### As Project Grows:

**Backend**
- Add more services in `services/` folder
- Create more route files in `routes/` folder
- Add middleware in separate file
- Consider moving to separate database

**Frontend**
- Create more pages in `src/pages/`
- Add state management (Redux/Zustand) if needed
- Create custom hooks in `src/hooks/`
- Add utilities in `src/utils/`

**Database**
- Add more tables as needed
- Setup proper RLS policies
- Add more indexes for performance
- Enable backups

---

## 🎓 Learning Path

**If you're new to this stack:**

1. **React**: Understand `src/App.jsx` and `src/pages/Home.jsx`
2. **Express**: Look at `server.js` and `routes/`
3. **API Integration**: Study `src/services/api.js`
4. **Styling**: Review `src/index.css` and components
5. **Backend Logic**: Examine `services/newsService.js`

**Recommended reading order:**
1. This file
2. QUICKSTART.md
3. SETUP.md
4. App.jsx
5. Home.jsx
6. server.js
7. newsService.js

---

## 🆘 Troubleshooting by File

| Error | Check Files |
|-------|------------|
| "Cannot find module" | `package.json`, `node_modules/` |
| "API connection failed" | `.env`, `config/supabase.js` |
| "Sentiment not working" | `utils/sentiment.js` |
| "News not showing" | `services/newsService.js`, `routes/newsRoutes.js` |
| "UI looks broken" | `src/index.css`, Tailwind config |
| "Market data missing" | `services/marketService.js`, Supabase tables |

---

## 📞 Support Files

- **API issues**: Check `API_REFERENCE.md`
- **Database schema**: Check `ARCHITECTURE.md`
- **Installation help**: Check `SETUP.md`
- **Quick help**: Check `QUICKSTART.md`
- **General info**: Check `README.md`

---

## ✨ Project Complete!

You now have:
- ✅ Full backend with Express
- ✅ Full frontend with React + Vite + Tailwind
- ✅ Supabase database integration
- ✅ NewsAPI integration
- ✅ Finnhub integration
- ✅ Sentiment analysis
- ✅ News simplification
- ✅ Complete documentation

**Ready to start? Read QUICKSTART.md next! 🚀**
