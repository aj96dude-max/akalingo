import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../types';
import { Flame, Sparkles, Heart, ChevronDown, Check } from 'lucide-react';

export const Header: React.FC = () => {
  const { userState, switchLanguage, openHeartsModal } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const courses: { id: Language; name: string; nativeName: string; flag: string }[] = [
    { id: 'japanese', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { id: 'korean', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  ];

  const currentCourse = courses.find((c) => c.id === userState.activeLanguage) || courses[0];

  return (
    <header className="sticky top-0 z-40 bg-[#D32F2F] text-white shadow-md border-b-4 border-[#B71C1C] px-4 py-3 flex items-center justify-between">
      {/* Brand & Mascot */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-inner border-2 border-[#B71C1C] overflow-hidden">
          <img
            src="/assets/mascot_happy.png"
            alt="AkaLingo Mascot"
            className="w-9 h-9 object-cover rounded-full"
            onError={(e) => {
              // Fallback emoji if asset not ready
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <span className="text-xl font-bold text-[#D32F2F] -ml-9 pointer-events-none">赤</span>
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-wider leading-none flex items-center gap-1.5">
            AKALINGO <span className="text-xs bg-[#B71C1C] px-1.5 py-0.5 rounded-full uppercase font-bold tracking-normal">Red</span>
          </h1>
          <p className="text-[10px] text-[#FFCDD2] font-semibold tracking-wide uppercase">Japanese & Korean</p>
        </div>
      </div>

      {/* Course Switcher & Gamification Stats */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Course Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-[#B71C1C] hover:bg-[#9A1717] transition-colors px-3 py-1.5 rounded-xl border-2 border-[#FFEBEE]/30 font-bold text-sm shadow-sm active:translate-y-0.5"
          >
            <span className="text-lg">{currentCourse.flag}</span>
            <span className="hidden sm:inline">{currentCourse.name}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-[#121212] rounded-2xl shadow-xl border-2 border-[#D32F2F] overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="bg-[#FFEBEE] px-3 py-2 border-b border-[#FFCDD2] text-xs font-bold text-[#B71C1C] uppercase tracking-wider">
                Select Course
              </div>
              {courses.map((course) => {
                const isActive = course.id === userState.activeLanguage;
                return (
                  <button
                    key={course.id}
                    onClick={() => {
                      switchLanguage(course.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 hover:bg-[#FFEBEE] transition-colors font-bold text-sm ${
                      isActive ? 'bg-[#FFEBEE]/60 text-[#D32F2F]' : 'text-[#212121]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{course.flag}</span>
                      <div className="text-left">
                        <div>{course.name}</div>
                        <div className="text-[11px] text-gray-500 font-normal">{course.nativeName}</div>
                      </div>
                    </div>
                    {isActive && <Check className="w-5 h-5 text-[#D32F2F]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Streak Pill */}
        <div className="flex items-center gap-1.5 bg-[#B71C1C] px-3 py-1.5 rounded-xl border-2 border-[#FFCDD2]/30 font-extrabold text-sm shadow-sm" title="Streak Days">
          <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-pulse" />
          <span>{userState.streak}</span>
        </div>

        {/* XP Pill */}
        <div className="flex items-center gap-1.5 bg-[#B71C1C] px-3 py-1.5 rounded-xl border-2 border-[#FFCDD2]/30 font-extrabold text-sm shadow-sm" title="Total XP">
          <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>{userState.xp}</span>
        </div>

        {/* Hearts Pill / Practice Trigger */}
        <button
          onClick={openHeartsModal}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-extrabold text-sm shadow-sm transition-all active:translate-y-0.5 ${
            userState.hearts <= 1
              ? 'bg-amber-500 hover:bg-amber-600 border-white animate-bounce text-white'
              : 'bg-[#B71C1C] hover:bg-[#9A1717] border-[#FFCDD2]/30 text-white'
          }`}
          title="Hearts (Click to practice or refill)"
        >
          <Heart className={`w-5 h-5 ${userState.hearts > 0 ? 'text-red-400 fill-red-500 stroke-white' : 'text-gray-400'}`} />
          <span>
            {userState.hearts}/{userState.maxHearts}
          </span>
        </button>
      </div>
    </header>
  );
};
