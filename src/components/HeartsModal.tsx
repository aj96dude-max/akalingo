import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Heart, X, Sparkles, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export const HeartsModal: React.FC = () => {
  const { isHeartsModalOpen, closeHeartsModal, userState, refillHearts } = useLanguage();

  if (!isHeartsModalOpen) return null;

  const handleRefill = () => {
    refillHearts();
    try {
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.5 },
        colors: ['#D32F2F', '#FF8A80', '#FFFFFF'],
      });
    } catch (e) {
      console.log('confetti', e);
    }
    closeHeartsModal();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#B71C1C] text-white rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-[#FFCDD2] shadow-2xl relative animate-in zoom-in-95 duration-150 space-y-6">
        {/* Close Button */}
        <button
          onClick={closeHeartsModal}
          className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Modal Header & Mascot */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-24 h-24 relative mb-1">
            <img
              src="/assets/mascot_happy.png"
              alt="Mascot Hearts"
              className="w-full h-full object-contain filter drop-shadow-lg"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-amber-300">
            {userState.hearts <= 0 ? 'Out of Hearts!' : 'Manage Your Hearts'}
          </h3>
          <p className="text-xs sm:text-sm text-[#FFCDD2] font-medium leading-relaxed max-w-xs">
            {userState.hearts <= 0
              ? 'You lost your 5 hearts. Refill instantly to continue learning on the roadmap!'
              : `You have ${userState.hearts} out of ${userState.maxHearts} hearts left. Refill them or keep practicing!`}
          </p>
        </div>

        {/* Current Heart Status Bar */}
        <div className="bg-[#D32F2F] rounded-2xl p-4 border-2 border-white/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-7 h-7 text-red-400 fill-red-500 stroke-white" />
            <span className="font-black text-lg">Current Status</span>
          </div>
          <div className="text-xl font-black text-amber-300">
            {userState.hearts} / {userState.maxHearts}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleRefill}
            className="w-full bg-white text-[#D32F2F] hover:bg-[#FFEBEE] py-4 rounded-2xl font-black text-base shadow-[0_5px_0_#D32F2F] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
          >
            <Sparkles className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span>Refill Full Hearts (Free)</span>
          </button>

          <button
            onClick={() => {
              refillHearts();
              closeHeartsModal();
            }}
            className="w-full bg-[#D32F2F] hover:bg-[#E53935] text-white py-3.5 rounded-2xl font-black text-sm uppercase tracking-wider border-2 border-white/20 shadow-[0_4px_0_#750E0E] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Practice Session (+1 Heart)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
