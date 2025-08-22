import React from 'react';

const LearningJourney: React.FC = () => {
  const flashcardSets = [
    {
      title: 'Biology: Cell Structure',
      flashcards: 25,
      lastReviewed: '2 days ago',
    },
    {
      title: 'History: World War II',
      flashcards: 40,
      lastReviewed: '1 week ago',
    },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Your Learning Journey
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Flashcard Sets */}
        <div className="lg:col-span-2 space-y-4">
          {flashcardSets.map((set) => (
            <div
              key={set.title}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">
                    {set.title}
                  </h4>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>{set.flashcards} flashcards</p>
                    <p>Last reviewed: {set.lastReviewed}</p>
                  </div>
                </div>
                <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                  <span>⚙️</span>
                  <span>Manage</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* AI Study Insight */}
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-2xl">⭐</span>
            <h4 className="text-lg font-semibold text-gray-800">
              AI Study Insight
            </h4>
          </div>
          <p className="text-gray-700 mb-4">
            You've consistently aced your Biology reviews! Consider revisiting
            'Mitochondria' for full mastery.
          </p>
          <p className="text-sm text-gray-500">Powered by Study Buddy AI</p>
        </div>
      </div>
    </div>
  );
};

export default LearningJourney;
