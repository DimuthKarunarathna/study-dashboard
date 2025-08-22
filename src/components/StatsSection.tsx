import React from 'react';

const StatsSection: React.FC = () => {
  const stats = [
    {
      title: 'Overall Progress',
      value: '78%',
      description: 'Your cumulative learning completion',
      icon: '📈',
      color: 'blue',
    },
    {
      title: 'Upcoming Reviews',
      value: '12',
      description: 'Flashcards due for review soon',
      icon: '📖',
      color: 'blue',
    },
    {
      title: 'Total Mastery',
      value: '850',
      description: 'Score reflecting your learning effectiveness',
      icon: '🧠',
      color: 'blue',
    },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Your Study At A Glance
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-gray-600">{stat.title}</h4>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <div className="mb-2">
              <span className="text-3xl font-bold text-blue-600">
                {stat.value}
              </span>
            </div>
            <p className="text-sm text-gray-500">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
