import React from 'react';

const Sidebar: React.FC = () => {
  const navigationItems = [
    { name: 'Home', icon: '🏠', active: true },
    { name: 'Review Flashcards', icon: '📧', active: false },
    { name: 'Create Flashcards', icon: '➕', active: false },
    { name: 'Profile & Settings', icon: '⚙️', active: false },
  ];

  return (
    <div className="w-64 bg-gray-100 flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">⭐</span>
          </div>
          <span className="text-xl font-bold text-gray-800">Study Buddy</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.name}>
              <a
                href="#"
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
