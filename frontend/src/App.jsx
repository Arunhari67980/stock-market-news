import React, { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import News from './pages/News';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleRefresh = () => {
    // Reload the current page data
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onRefresh={handleRefresh} />
      
      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            <button
              onClick={() => setCurrentPage('home')}
              className={`py-4 font-semibold transition-colors border-b-2 ${
                currentPage === 'home'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-800'
              }`}
            >
              🏠 Home
            </button>
            <button
              onClick={() => setCurrentPage('news')}
              className={`py-4 font-semibold transition-colors border-b-2 ${
                currentPage === 'news'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-800'
              }`}
            >
              📰 News
            </button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <main>
        {currentPage === 'home' && <Home />}
        {currentPage === 'news' && <News />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p className="text-sm">
          © 2024 Stock Market Insights. Data updates every 5 minutes.
        </p>
      </footer>
    </div>
  );
}

export default App;
