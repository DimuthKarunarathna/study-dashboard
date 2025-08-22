import React from 'react';

const SubjectsSection: React.FC = () => {
  return (
    <div className="text-center py-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        Dive Deeper into Your Subjects
      </h3>
      <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
        Explore a vast library of flashcards, create new sets, or refine existing
        ones to boost your knowledge retention.
      </p>
      <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto">
        <span>📚</span>
        <span>Explore All Flashcards</span>
      </button>
    </div>
  );
};

export default SubjectsSection;
