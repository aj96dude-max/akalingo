import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { NavigationTab } from '../types';
import { Home, Trophy, Target, User } from 'lucide-react';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab } = useLanguage();

  const navItems: { id: NavigationTab; label: string; icon: React.ReactNode }[] = [
    { id: 'path', label: 'LEARN', icon: <Home className="w-6 h-6" /> },
    { id: 'leaderboard', label: 'LEADERBOARD', icon: <Trophy className="w-6 h-6" /> },
    { id: 'quests', label: 'QUESTS', icon: <Target className="w-6 h-6" /> },
    { id: 'profile', label: 'PROFILE', icon: <User className="w-6 h-6" /> },
  ];

  return (
    <>
      {/* Desktop / Tablet Vertical Sidebar */}
      <nav className="hidden md:flex flex-col w-64 bg-[#D32F2F] border-r-4 border-[#B71C1C] min-h-[calc(100vh-65px)] p-4 shrink-0 shadow-lg justify-between sticky top-[65px] h-[calc(100vh-65px)]">
        <div className="space-y-3">
          <div className="text-xs font-black text-[#FFCDD2] tracking-widest px-3 py-2 uppercase">
            Navigation
          </div>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-black text-sm tracking-wider transition-all duration-150 ${
                  isActive
                    ? 'bg-white text-[#D32F2F] border-2 border-[#B71C1C] shadow-[0_5px_0_#B71C1C] -translate-y-0.5'
                    : 'text-white hover:bg-[#B71C1C]/60 active:translate-y-0.5 border-2 border-transparent'
                }`}
              >
                <div className={`${isActive ? 'text-[#D32F2F]' : 'text-white'}`}>
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer Card */}
        <div className="bg-[#B71C1C] rounded-2xl p-4 border-2 border-[#FFCDD2]/20 text-white shadow-inner flex items-center gap-3">
          <img
            src="/assets/mascot_cheer.png"
            alt="Mascot Cheer"
            className="w-12 h-12 object-contain shrink-0 drop-shadow"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div className="text-xs">
            <div className="font-extrabold text-[#FFCDD2]">PRO TIP</div>
            <div className="text-white/90 font-medium">Click words to hear native Japanese & Korean audio!</div>
          </div>
        </div>
      </nav>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#D32F2F] border-t-4 border-[#B71C1C] z-30 px-2 py-2 flex items-center justify-around shadow-2xl">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-150 ${
                isActive
                  ? 'bg-white text-[#D32F2F] border-2 border-[#B71C1C] shadow-[0_3px_0_#B71C1C] -translate-y-1'
                  : 'text-white/80 hover:text-white active:scale-95'
              }`}
            >
              <div className={`${isActive ? 'text-[#D32F2F] scale-110' : 'text-white'}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-black tracking-wider mt-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
