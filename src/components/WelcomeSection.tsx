import React from 'react';

const WelcomeSection: React.FC = () => {
  return (
    <div className="bg-blue-50 rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome back, Alex!
          </h2>
          <p className="text-gray-600">
            Ready to conquer your studies? Let's review what you've learned.
          </p>
        </div>
        
        <div className="flex space-x-4">
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <span>📧</span>
            <span>Start Learning</span>
          </button>
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2">
            <span>➕</span>
            <span>Create New Flashcards</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
