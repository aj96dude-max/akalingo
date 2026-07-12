import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { LessonNode } from '../types';
import { Star, Lock, Check, Play, Sparkles, BookOpen } from 'lucide-react';

export const LearningPath: React.FC = () => {
  const { currentLessons, startLesson, userState, openHeartsModal } = useLanguage();
  const [lockedToast, setLockedToast] = useState<string | null>(null);

  // Group lessons by unit
  const unitsMap = currentLessons.reduce((acc, lesson) => {
    const u = lesson.unit;
    if (!acc[u]) {
      acc[u] = {
        unit: u,
        title: lesson.unitTitle,
        lessons: [],
      };
    }
    acc[u].lessons.push(lesson);
    return acc;
  }, {} as Record<number, { unit: number; title: string; lessons: LessonNode[] }>);

  const units = Object.values(unitsMap).sort((a, b) => a.unit - b.unit);

  const handleNodeClick = (lesson: LessonNode) => {
    if (lesson.status === 'locked') {
      setLockedToast(`🔒 Complete Unit ${lesson.unit} early lessons first to unlock "${lesson.title}"!`);
      setTimeout(() => setLockedToast(null), 3000);
      return;
    }
    if (userState.hearts <= 0) {
      openHeartsModal();
      return;
    }
    startLesson(lesson);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32 pt-6 px-4 md:px-8 max-w-2xl mx-auto w-full flex flex-col items-center">
      {/* Locked Toast Notification */}
      {lockedToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#121212] text-white px-5 py-3 rounded-2xl shadow-2xl border-2 border-[#D32F2F] text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <span>{lockedToast}</span>
        </div>
      )}

      {/* Course Track Banner */}
      <div className="w-full bg-[#B71C1C] text-white rounded-3xl p-6 mb-8 shadow-xl border-4 border-[#FFCDD2]/30 relative overflow-hidden flex items-center justify-between">
        <div className="z-10 max-w-[70%]">
          <div className="flex items-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Active Learning Track</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            {userState.activeLanguage === 'japanese' ? 'Japanese (日本語)' : 'Korean (한국어)'}
          </h2>
          <p className="text-sm text-[#FFCDD2] font-medium mt-1">
            {userState.activeLanguage === 'japanese'
              ? 'Master Hiragana, everyday conversation, and dining culture.'
              : 'Conquer basic Hangul blocks, essential nouns, and K-food phrases.'}
          </p>
        </div>
        <div className="w-24 h-24 sm:w-28 sm:h-28 relative shrink-0">
          <img
            src="/assets/mascot_happy.png"
            alt="Course Mascot"
            className="w-full h-full object-contain filter drop-shadow-lg"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* Units & Winding Tree Nodes */}
      <div className="w-full space-y-12">
        {units.map((unitGroup, unitIdx) => (
          <div key={unitGroup.unit} className="w-full flex flex-col items-center">
            {/* Unit Header Badge */}
            <div className="w-full bg-[#B71C1C] rounded-2xl p-4 shadow-md border-2 border-[#FFEBEE]/20 flex items-center justify-between mb-8 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D32F2F] border-2 border-white/40 flex items-center justify-center font-black text-lg">
                  {unitGroup.unit}
                </div>
                <div>
                  <div className="text-xs text-[#FFCDD2] font-extrabold uppercase tracking-widest">
                    UNIT {unitGroup.unit}
                  </div>
                  <div className="font-black text-lg">{unitGroup.title}</div>
                </div>
              </div>
              <BookOpen className="w-6 h-6 text-[#FFCDD2] opacity-80 shrink-0" />
            </div>

            {/* Nodes in this unit */}
            <div className="flex flex-col items-center gap-10 w-full relative">
              {unitGroup.lessons.map((lesson, index) => {
                // Winding offset pattern for Duolingo tree
                const offsets = ['translate-x-0', 'translate-x-12', 'translate-x-16', 'translate-x-8', 'translate-x-0', '-translate-x-8', '-translate-x-16', '-translate-x-12'];
                const offsetClass = offsets[(index + unitIdx * 3) % offsets.length];

                const isCompleted = lesson.status === 'completed';
                const isActive = lesson.status === 'active';
                const isLocked = lesson.status === 'locked';

                return (
                  <div
                    key={lesson.id}
                    className={`relative flex flex-col items-center ${offsetClass} transition-all duration-300`}
                  >
                    {/* Tooltip for Active / Completed */}
                    {isActive && (
                      <div className="absolute -top-12 bg-white text-[#D32F2F] px-4 py-1.5 rounded-2xl shadow-xl border-2 border-[#D32F2F] font-black text-xs uppercase tracking-wider animate-bounce z-20 flex items-center gap-1.5 whitespace-nowrap">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>START +{lesson.xpReward} XP</span>
                        {/* Tooltip triangle */}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
                      </div>
                    )}

                    {/* Star Level Crown */}
                    {!isLocked && (
                      <div className="absolute -top-4 z-20 flex items-center justify-center gap-0.5 bg-amber-400 text-[#121212] px-2 py-0.5 rounded-full border border-white font-black text-[11px] shadow-sm">
                        <Star className="w-3 h-3 fill-current text-white" />
                        <span>{lesson.level}</span>
                      </div>
                    )}

                    {/* Mascot Guide Floating Next To Active Node */}
                    {isActive && (
                      <div className="absolute -left-20 sm:-left-24 top-0 hidden xs:flex flex-col items-center pointer-events-none">
                        <img
                          src="/assets/mascot_happy.png"
                          alt="Mascot Guide"
                          className="w-14 h-14 object-contain animate-pulse"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}

                    {/* Circular 3D Node Button */}
                    <button
                      onClick={() => handleNodeClick(lesson)}
                      className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center transition-all duration-150 relative select-none ${
                        isCompleted
                          ? 'bg-amber-400 text-[#121212] border-4 border-white shadow-[0_8px_0_#B78103] hover:brightness-110 active:translate-y-2 active:shadow-[0_2px_0_#B78103]'
                          : isActive
                          ? 'bg-[#E53935] text-white border-4 border-white shadow-[0_8px_0_#B71C1C] hover:bg-[#D32F2F] active:translate-y-2 active:shadow-[0_2px_0_#B71C1C] animate-pulse'
                          : 'bg-[#9A1717] text-white/50 border-4 border-[#B71C1C] shadow-[0_8px_0_#5C0E0E] cursor-not-allowed opacity-80'
                      }`}
                    >
                      {/* Icon inside circle */}
                      <span className="text-2xl sm:text-3xl font-black drop-shadow-sm">
                        {isLocked ? <Lock className="w-7 h-7 text-white/40" /> : isCompleted ? <Check className="w-9 h-9 text-[#121212] stroke-[3.5]" /> : lesson.icon}
                      </span>
                    </button>

                    {/* Lesson Title Label Below Circle */}
                    <div className="mt-4 text-center max-w-[150px]">
                      <div className={`font-black text-sm leading-tight drop-shadow-sm ${isActive ? 'text-white scale-105' : isCompleted ? 'text-amber-300' : 'text-white/60'}`}>
                        {lesson.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
