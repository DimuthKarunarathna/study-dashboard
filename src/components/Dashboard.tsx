import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import WelcomeSection from './WelcomeSection';
import StatsSection from './StatsSection';
import LearningJourney from './LearningJourney';
import SubjectsSection from './SubjectsSection';
import Footer from './Footer';

const Dashboard: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Section */}
            <WelcomeSection />
            
            {/* Stats Section */}
            <StatsSection />
            
            {/* Learning Journey */}
            <LearningJourney />
            
            {/* Subjects Section */}
            <SubjectsSection />
          </div>
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
