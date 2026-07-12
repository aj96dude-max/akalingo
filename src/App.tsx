import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { LearningPath } from './components/LearningPath';
import { LessonInterface } from './components/LessonInterface';
import { Leaderboard } from './components/Leaderboard';
import { Quests } from './components/Quests';
import { Profile } from './components/Profile';
import { HeartsModal } from './components/HeartsModal';

const AppContent: React.FC = () => {
  const { activeTab, activeLesson } = useLanguage();

  return (
    <div className="min-h-screen bg-[#D32F2F] text-white flex flex-col font-sans selection:bg-amber-300 selection:text-[#121212] relative">
      {/* Sticky Header */}
      <Header />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        <Navigation />

        <main className="flex-1 flex flex-col min-w-0">
          {activeTab === 'path' && <LearningPath />}
          {activeTab === 'leaderboard' && <Leaderboard />}
          {activeTab === 'quests' && <Quests />}
          {activeTab === 'profile' && <Profile />}
        </main>
      </div>

      {/* Fullscreen Lesson Modal */}
      {activeLesson && <LessonInterface />}

      {/* Hearts Management / Refill Modal */}
      <HeartsModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
