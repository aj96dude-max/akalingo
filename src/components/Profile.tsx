import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Flame, Sparkles, BookOpen, Award, CheckCircle, Shield } from 'lucide-react';

export const Profile: React.FC = () => {
  const { userState } = useLanguage();

  const jpCompleted = userState.completedLessonIds.japanese?.length || 0;
  const krCompleted = userState.completedLessonIds.korean?.length || 0;
  const totalCompleted = jpCompleted + krCompleted;

  return (
    <div className="flex-1 overflow-y-auto pb-32 pt-6 px-4 md:px-8 max-w-2xl mx-auto w-full space-y-8">
      {/* Profile Header Card */}
      <div className="bg-[#B71C1C] text-white rounded-3xl p-6 shadow-xl border-4 border-[#FFCDD2]/30 flex flex-col sm:flex-row items-center gap-6 relative">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-4 border-[#D32F2F] shadow-inner flex items-center justify-center overflow-hidden shrink-0">
          <img
            src="/assets/mascot_happy.png"
            alt="User Avatar"
            className="w-20 h-20 object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        <div className="text-center sm:text-left space-y-1 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">You (Vagabond)</h2>
            <span className="bg-[#D32F2F] text-amber-300 border border-amber-300/40 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider self-center sm:self-auto">
              PRO DIGLOT 🐼
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#FFCDD2] font-semibold">
            Joined July 2026 • Learning Japanese 🇯🇵 & Korean 🇰🇷
          </p>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-black text-[#FFCDD2] uppercase tracking-widest px-1">
          Learning Statistics
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-[#B71C1C] p-4 rounded-2xl border-2 border-[#FFCDD2]/20 shadow flex flex-col items-center text-center">
            <Flame className="w-7 h-7 text-amber-400 fill-amber-400 mb-2" />
            <div className="text-2xl font-black text-white">{userState.streak}</div>
            <div className="text-xs font-bold text-[#FFCDD2] uppercase">Day Streak</div>
          </div>

          <div className="bg-[#B71C1C] p-4 rounded-2xl border-2 border-[#FFCDD2]/20 shadow flex flex-col items-center text-center">
            <Sparkles className="w-7 h-7 text-amber-300 fill-amber-300 mb-2" />
            <div className="text-2xl font-black text-white">{userState.xp}</div>
            <div className="text-xs font-bold text-[#FFCDD2] uppercase">Total XP</div>
          </div>

          <div className="bg-[#B71C1C] p-4 rounded-2xl border-2 border-[#FFCDD2]/20 shadow flex flex-col items-center text-center">
            <BookOpen className="w-7 h-7 text-rose-300 mb-2" />
            <div className="text-2xl font-black text-white">{totalCompleted}</div>
            <div className="text-xs font-bold text-[#FFCDD2] uppercase">Lessons Finished</div>
          </div>

          <div className="bg-[#B71C1C] p-4 rounded-2xl border-2 border-[#FFCDD2]/20 shadow flex flex-col items-center text-center">
            <Shield className="w-7 h-7 text-amber-400 mb-2" />
            <div className="text-2xl font-black text-white">Top 4</div>
            <div className="text-xs font-bold text-[#FFCDD2] uppercase">Dragon League</div>
          </div>
        </div>
      </div>

      {/* Language Breakdown Card */}
      <div className="bg-[#B71C1C] p-5 rounded-3xl border-2 border-[#FFCDD2]/20 shadow space-y-4">
        <h3 className="text-sm font-black text-[#FFCDD2] uppercase tracking-widest">
          Course Track Progress
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#D32F2F] p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇯🇵</span>
              <div>
                <div className="font-black text-base text-white">Japanese</div>
                <div className="text-xs text-[#FFCDD2]">Hiragana & Phrases</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-black text-lg text-amber-300">{jpCompleted} / 3</div>
              <div className="text-[10px] text-[#FFCDD2] uppercase">Units Mastered</div>
            </div>
          </div>

          <div className="bg-[#D32F2F] p-4 rounded-2xl border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇰🇷</span>
              <div>
                <div className="font-black text-base text-white">Korean</div>
                <div className="text-xs text-[#FFCDD2]">Hangul Blocks & Food</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-black text-lg text-amber-300">{krCompleted} / 3</div>
              <div className="text-[10px] text-[#FFCDD2] uppercase">Units Mastered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black text-[#FFCDD2] uppercase tracking-widest flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-300" />
            <span>Achievement Badges</span>
          </h3>
          <span className="text-xs font-bold text-[#FFCDD2]">
            {userState.unlockedBadges.filter((b) => b.isUnlocked).length} / {userState.unlockedBadges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {userState.unlockedBadges.map((badge) => {
            const isUnlocked = badge.isUnlocked;
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center text-center justify-between min-h-[160px] ${
                  isUnlocked
                    ? 'bg-[#B71C1C] text-white border-amber-300/60 shadow-lg'
                    : 'bg-[#9A1717]/40 text-white/40 border-white/10 opacity-70'
                }`}
              >
                <div className="w-14 h-14 relative mb-2 flex items-center justify-center">
                  {badge.iconUrl && isUnlocked ? (
                    <img
                      src={badge.iconUrl}
                      alt={badge.title}
                      className="w-full h-full object-contain filter drop-shadow"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#D32F2F] flex items-center justify-center text-2xl font-black border border-white/20">
                      🔒
                    </div>
                  )}
                  {isUnlocked && (
                    <CheckCircle className="w-5 h-5 text-amber-300 absolute -bottom-1 -right-1 bg-[#121212] rounded-full" />
                  )}
                </div>

                <div>
                  <h4 className={`font-black text-sm leading-tight mb-1 ${isUnlocked ? 'text-amber-300' : 'text-white/60'}`}>
                    {badge.title}
                  </h4>
                  <p className="text-[11px] leading-tight text-[#FFCDD2]/80 line-clamp-2">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
