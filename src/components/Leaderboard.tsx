import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { initialLeaderboard } from '../data/gamificationData';
import { Trophy, ShieldAlert, Sparkles } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  const { userState } = useLanguage();

  // Merge current user's actual XP into the leaderboard
  const dynamicLeaderboard = initialLeaderboard.map((user) => {
    if (user.isUser) {
      return {
        ...user,
        xp: userState.xp,
      };
    }
    return user;
  }).sort((a, b) => b.xp - a.xp).map((user, idx) => ({
    ...user,
    rank: idx + 1,
    tag: idx < 4 ? 'Promotion Zone' : idx >= 8 ? 'Demotion Zone' : undefined,
  }));

  return (
    <div className="flex-1 overflow-y-auto pb-32 pt-6 px-4 md:px-8 max-w-2xl mx-auto w-full space-y-6">
      {/* League Header Banner */}
      <div className="bg-[#B71C1C] text-white rounded-3xl p-6 shadow-xl border-4 border-[#FFCDD2]/30 flex items-center justify-between relative overflow-hidden">
        <div className="space-y-2 z-10 max-w-[70%]">
          <div className="flex items-center gap-1.5 text-amber-300 font-extrabold text-xs uppercase tracking-widest">
            <Trophy className="w-4 h-4 fill-amber-300" />
            <span>Weekly Championship</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
            Red Dragon League
          </h2>
          <p className="text-xs sm:text-sm text-[#FFCDD2] font-medium">
            Top 4 advance to the Ruby League! Earn XP from Japanese or Korean lessons to climb higher.
          </p>
        </div>
        <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 relative">
          <img
            src="/assets/badge_flame.png"
            alt="League Trophy"
            className="w-full h-full object-contain filter drop-shadow-lg"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* Leaderboard Table List */}
      <div className="bg-[#B71C1C] rounded-3xl p-2 sm:p-4 border-2 border-[#FFCDD2]/20 shadow-lg space-y-2">
        {dynamicLeaderboard.map((user) => {
          const isUser = user.isUser;
          const isPromotion = user.tag === 'Promotion Zone';
          const isDemotion = user.tag === 'Demotion Zone';

          let rankBadge = 'text-white font-extrabold';
          if (user.rank === 1) rankBadge = 'text-amber-300 font-black text-xl drop-shadow';
          else if (user.rank === 2) rankBadge = 'text-slate-200 font-black text-lg';
          else if (user.rank === 3) rankBadge = 'text-amber-600 font-black text-lg';

          return (
            <div
              key={user.id}
              className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all ${
                isUser
                  ? 'bg-white text-[#121212] border-4 border-amber-300 shadow-md scale-[1.02]'
                  : 'bg-[#D32F2F] text-white border border-white/10 hover:bg-[#E53935]'
              }`}
            >
              {/* Left: Rank + Avatar + Name */}
              <div className="flex items-center gap-3 sm:gap-4">
                <span className={`w-6 sm:w-8 text-center ${rankBadge}`}>
                  {user.rank === 1 ? '👑 1' : user.rank}
                </span>

                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FFEBEE] border-2 border-[#B71C1C] flex items-center justify-center text-2xl shrink-0 shadow-inner">
                  {user.avatar}
                </div>

                <div>
                  <div className="font-black text-sm sm:text-base flex items-center gap-1.5">
                    <span>{user.username}</span>
                    {isUser && (
                      <span className="bg-[#D32F2F] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        YOU
                      </span>
                    )}
                  </div>
                  {user.tag && (
                    <div
                      className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5 ${
                        isPromotion
                          ? isUser ? 'text-[#2E7D32]' : 'text-amber-300'
                          : isDemotion
                          ? isUser ? 'text-red-600' : 'text-[#FFCDD2]'
                          : 'text-gray-400'
                      }`}
                    >
                      {isPromotion && <Sparkles className="w-3 h-3" />}
                      {isDemotion && <ShieldAlert className="w-3 h-3" />}
                      <span>{user.tag}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: XP Counter */}
              <div className="text-right shrink-0">
                <div className={`font-black text-base sm:text-lg flex items-center gap-1 justify-end ${isUser ? 'text-[#D32F2F]' : 'text-amber-300'}`}>
                  <span>{user.xp}</span>
                  <span className="text-xs font-bold uppercase">XP</span>
                </div>
                <div className={`text-[11px] ${isUser ? 'text-gray-500' : 'text-[#FFCDD2]/70'}`}>
                  {user.rank <= 3 ? 'Podium 🔥' : 'Active Learner'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
