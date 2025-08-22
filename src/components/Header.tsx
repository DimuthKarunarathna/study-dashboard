import React from 'react';

const Header: React.FC = () => {
  const navItems = ['Home', 'Review Flashcards', 'Create Flashcards', 'Profile'];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left - Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        </div>

        {/* Center - Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className={`text-sm font-medium transition-colors ${
                item === 'Home'
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Right - User Profile */}
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-gray-600 text-sm">👤</span>
          </div>
          <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
            <span className="text-white text-sm">👨</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
