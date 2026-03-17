import React from 'react';

const Navbar = ({ onRefresh }) => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold">📈</div>
            <div>
              <h1 className="text-2xl font-bold">Stock Market Insights</h1>
              <p className="text-blue-100 text-sm">Indian Markets - Nifty & Sensex</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={onRefresh}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              <span>🔄</span>
              Refresh
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
