import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Target, CheckCircle, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Quests: React.FC = () => {
  const { userState, claimQuest } = useLanguage();

  const handleClaim = (questId: string) => {
    claimQuest(questId);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#D32F2F', '#FFD700', '#FFFFFF'],
      });
    } catch (e) {
      console.log('Confetti', e);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-32 pt-6 px-4 md:px-8 max-w-2xl mx-auto w-full space-y-6">
      {/* Quests Header Banner */}
      <div className="bg-[#B71C1C] text-white rounded-3xl p-6 shadow-xl border-4 border-[#FFCDD2]/30 flex items-center justify-between relative overflow-hidden">
        <div className="space-y-2 z-10 max-w-[70%]">
          <div className="flex items-center gap-1.5 text-amber-300 font-extrabold text-xs uppercase tracking-widest">
            <Target className="w-4 h-4" />
            <span>Daily Challenges</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
            Today's Quests
          </h2>
          <p className="text-xs sm:text-sm text-[#FFCDD2] font-medium">
            Complete learning challenges every 24 hours to earn bonus XP and climb the Red Dragon League!
          </p>
        </div>
        <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 relative">
          <img
            src="/assets/mascot_happy.png"
            alt="Mascot Quests"
            className="w-full h-full object-contain filter drop-shadow-lg"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* Quest Cards List */}
      <div className="space-y-4">
        {userState.dailyQuests.map((quest) => {
          const percentage = Math.min(100, Math.round((quest.progress / quest.target) * 100));

          return (
            <div
              key={quest.id}
              className={`p-5 rounded-3xl border-2 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md ${
                quest.isClaimed
                  ? 'bg-[#B71C1C]/60 border-white/10 opacity-75'
                  : quest.isCompleted
                  ? 'bg-white text-[#121212] border-4 border-amber-300 shadow-xl scale-[1.01]'
                  : 'bg-[#B71C1C] text-white border-[#FFCDD2]/30'
              }`}
            >
              <div className="flex items-start gap-4 flex-1">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 font-black text-2xl shadow ${
                    quest.isClaimed
                      ? 'bg-[#9A1717] text-white/40'
                      : quest.isCompleted
                      ? 'bg-amber-400 text-[#121212]'
                      : 'bg-[#D32F2F] text-amber-300 border border-white/20'
                  }`}
                >
                  {quest.isClaimed ? <CheckCircle className="w-8 h-8" /> : <Gift className="w-8 h-8" />}
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <h3 className={`font-black text-lg leading-tight ${quest.isCompleted && !quest.isClaimed ? 'text-[#D32F2F]' : ''}`}>
                      {quest.title}
                    </h3>
                    <span className={`text-xs font-black px-2 py-0.5 rounded-full uppercase ${quest.isCompleted ? 'bg-amber-400 text-[#121212]' : 'bg-[#D32F2F] text-[#FFCDD2]'}`}>
                      +{quest.xpReward} XP
                    </span>
                  </div>

                  <p className={`text-xs ${quest.isCompleted && !quest.isClaimed ? 'text-gray-600' : 'text-[#FFCDD2]'}`}>
                    {quest.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px] font-black uppercase">
                      <span>Progress</span>
                      <span>
                        {quest.progress} / {quest.target} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-[#9A1717]/40 h-3 rounded-full overflow-hidden border border-white/10 shadow-inner">
                      <div
                        className={`h-full transition-all duration-300 rounded-full ${
                          quest.isCompleted ? 'bg-amber-400' : 'bg-white'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Claim / Status Action */}
              <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
                {quest.isClaimed ? (
                  <div className="w-full sm:w-36 py-2.5 bg-[#9A1717]/40 text-white/50 rounded-xl font-bold text-xs text-center uppercase tracking-wider border border-white/10">
                    Claimed
                  </div>
                ) : quest.isCompleted ? (
                  <button
                    onClick={() => handleClaim(quest.id)}
                    className="w-full sm:w-36 py-3 bg-[#D32F2F] hover:bg-[#E53935] text-white rounded-xl font-black text-sm uppercase tracking-wider shadow-[0_4px_0_#B71C1C] active:translate-y-1 active:shadow-none transition-all animate-pulse"
                  >
                    CLAIM REWARD
                  </button>
                ) : (
                  <div className="w-full sm:w-36 py-2.5 bg-[#9A1717] text-white/70 rounded-xl font-bold text-xs text-center uppercase tracking-wider border border-white/10">
                    In Progress
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
