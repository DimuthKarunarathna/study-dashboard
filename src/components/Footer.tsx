import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left - Links */}
        <div className="flex items-center space-x-6">
          <span className="text-sm text-gray-600">Study Buddy AI</span>
          <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
            Resources
          </a>
          <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
            Legal
          </a>
        </div>

        {/* Right - Social Media */}
        <div className="flex items-center space-x-4">
          <a href="#" className="text-gray-400 hover:text-gray-600">
            <span className="text-lg">📘</span>
          </a>
          <a href="#" className="text-gray-400 hover:text-gray-600">
            <span className="text-lg">🐦</span>
          </a>
          <a href="#" className="text-gray-400 hover:text-gray-600">
            <span className="text-lg">💼</span>
          </a>
        </div>
      </div>

      {/* Floating Visily AI Button */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-purple-500 text-white px-4 py-3 rounded-lg shadow-lg hover:bg-purple-600 transition-colors flex items-center space-x-2">
          <span className="text-lg">⭐</span>
          <span className="font-medium">Visily AI</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
