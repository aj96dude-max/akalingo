import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Question, MatchingPair } from '../types';
import { X, Volume2, CheckCircle2, AlertCircle, Heart, Sparkles, Trophy, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LessonInterface: React.FC = () => {
  const { activeLesson, closeLesson, completeLesson, deductHeart, playAudio, userState } = useLanguage();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  
  // Matching question state
  const [selectedMatchingLeft, setSelectedMatchingLeft] = useState<string | null>(null);
  const [selectedMatchingRight, setSelectedMatchingRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [matchingErrorId, setMatchingErrorId] = useState<string | null>(null);

  // Word Bank question state
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);

  // Feedback state
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [correctAnswerText, setCorrectAnswerText] = useState<string>('');
  
  // Lesson summary metrics
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!activeLesson) return null;

  const questions: Question[] = activeLesson.questions;
  const currentQ: Question | undefined = questions[currentIdx];
  const progressPercent = Math.round(((currentIdx + (isFinished ? 1 : 0)) / questions.length) * 100);

  // Initialize word pool when question switches to word-bank
  useEffect(() => {
    if (currentQ?.type === 'word-bank') {
      // Shuffled pool
      setAvailableWords([...currentQ.wordPool].sort(() => Math.random() - 0.5));
      setSelectedWords([]);
    }
    if (currentQ?.type === 'matching') {
      setMatchedIds(new Set());
      setSelectedMatchingLeft(null);
      setSelectedMatchingRight(null);
    }
    setSelectedOptionId(null);
    setFeedbackStatus('idle');
  }, [currentIdx, currentQ]);

  // Trigger celebration confetti when lesson completes
  useEffect(() => {
    if (isFinished) {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D32F2F', '#FFD700', '#FFFFFF', '#FF8A80'],
        });
      } catch (e) {
        console.log('Confetti triggered', e);
      }
    }
  }, [isFinished]);

  const handleCheckAnswer = () => {
    if (feedbackStatus !== 'idle' || !currentQ) return;

    let isCorrect = false;
    let expectedText = '';

    if (currentQ.type === 'multiple-choice') {
      const chosen = currentQ.options.find((o) => o.id === selectedOptionId);
      if (!chosen) return;
      isCorrect = chosen.isCorrect;
      const rightOption = currentQ.options.find((o) => o.isCorrect);
      expectedText = rightOption ? rightOption.text : '';
    } else if (currentQ.type === 'word-bank') {
      const userSentence = selectedWords.join(' ');
      const targetSentence = currentQ.targetSentence.join(' ');
      isCorrect = userSentence === targetSentence;
      expectedText = targetSentence;
    } else if (currentQ.type === 'matching') {
      // Matching checks are done on pair selection
      return;
    }

    if (isCorrect) {
      setFeedbackStatus('correct');
      setCorrectCount((prev) => prev + 1);
      if (currentQ.promptAudioText) {
        playAudio(currentQ.promptAudioText);
      }
    } else {
      setFeedbackStatus('incorrect');
      setCorrectAnswerText(expectedText);
      deductHeart();
    }
  };

  const handleMatchingClick = (item: MatchingPair, side: 'left' | 'right') => {
    if (matchedIds.has(item.id)) return;

    if (side === 'left') {
      if (selectedMatchingLeft === item.id) {
        setSelectedMatchingLeft(null);
        return;
      }
      playAudio(item.native);
      setSelectedMatchingLeft(item.id);

      if (selectedMatchingRight) {
        if (selectedMatchingRight === item.id) {
          // Match!
          const newSet = new Set(matchedIds);
          newSet.add(item.id);
          setMatchedIds(newSet);
          setSelectedMatchingLeft(null);
          setSelectedMatchingRight(null);
          if (newSet.size === (currentQ?.type === 'matching' ? currentQ.pairs.length : 4)) {
            setFeedbackStatus('correct');
            setCorrectCount((prev) => prev + 1);
          }
        } else {
          // Mismatch
          setMatchingErrorId(item.id);
          deductHeart();
          setTimeout(() => {
            setMatchingErrorId(null);
            setSelectedMatchingLeft(null);
            setSelectedMatchingRight(null);
          }, 800);
        }
      }
    } else {
      // Right side
      if (selectedMatchingRight === item.id) {
        setSelectedMatchingRight(null);
        return;
      }
      setSelectedMatchingRight(item.id);

      if (selectedMatchingLeft) {
        if (selectedMatchingLeft === item.id) {
          // Match!
          const newSet = new Set(matchedIds);
          newSet.add(item.id);
          setMatchedIds(newSet);
          setSelectedMatchingLeft(null);
          setSelectedMatchingRight(null);
          if (newSet.size === (currentQ as any).pairs.length) {
            setFeedbackStatus('correct');
            setCorrectCount((prev) => prev + 1);
          }
        } else {
          // Mismatch
          setMatchingErrorId(item.id);
          deductHeart();
          setTimeout(() => {
            setMatchingErrorId(null);
            setSelectedMatchingLeft(null);
            setSelectedMatchingRight(null);
          }, 800);
        }
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  // Word Bank click helpers
  const handleSelectWord = (word: string, index: number) => {
    if (feedbackStatus !== 'idle') return;
    playAudio(word);
    setSelectedWords([...selectedWords, word]);
    setAvailableWords(availableWords.filter((_, i) => i !== index));
  };

  const handleRemoveWord = (word: string, index: number) => {
    if (feedbackStatus !== 'idle') return;
    setAvailableWords([...availableWords, word]);
    setSelectedWords(selectedWords.filter((_, i) => i !== index));
  };

  const isCheckDisabled = () => {
    if (feedbackStatus !== 'idle') return true;
    if (currentQ?.type === 'multiple-choice') return !selectedOptionId;
    if (currentQ?.type === 'word-bank') return selectedWords.length === 0;
    if (currentQ?.type === 'matching') return true; // Checked via click events
    return false;
  };

  // LESSON COMPLETE VIEW
  if (isFinished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="fixed inset-0 z-50 bg-[#D32F2F] text-white flex flex-col items-center justify-between p-6 overflow-y-auto animate-in fade-in duration-300">
        <div className="w-full max-w-md mx-auto my-auto flex flex-col items-center text-center space-y-6">
          <div className="w-40 h-40 relative sm:w-48 sm:h-48">
            <img
              src="/assets/mascot_cheer.png"
              alt="Mascot Celebration"
              className="w-full h-full object-contain filter drop-shadow-2xl animate-bounce"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-amber-300 drop-shadow-md">
            Lesson Complete!
          </h2>
          <p className="text-sm font-bold text-[#FFCDD2] max-w-xs">
            You mastered <span className="text-white underline">{activeLesson.title}</span> and expanded your vocabulary!
          </p>

          {/* Reward Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full pt-4">
            <div className="bg-[#B71C1C] border-2 border-amber-300/40 rounded-2xl p-4 flex flex-col items-center shadow-lg">
              <div className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1 mb-1">
                <Sparkles className="w-4 h-4" /> TOTAL XP
              </div>
              <div className="text-3xl font-black text-white">+{activeLesson.xpReward}</div>
            </div>

            <div className="bg-[#B71C1C] border-2 border-[#FFCDD2]/40 rounded-2xl p-4 flex flex-col items-center shadow-lg">
              <div className="text-xs font-black text-[#FFCDD2] uppercase tracking-wider flex items-center gap-1 mb-1">
                <Trophy className="w-4 h-4" /> ACCURACY
              </div>
              <div className="text-3xl font-black text-white">{accuracy}%</div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="w-full max-w-md mx-auto pt-6">
          <button
            onClick={() => completeLesson(activeLesson, activeLesson.xpReward, accuracy / 100)}
            className="w-full bg-white text-[#D32F2F] hover:bg-[#FFEBEE] py-4 rounded-2xl font-black text-lg shadow-[0_6px_0_#B71C1C] active:translate-y-1 active:shadow-[0_2px_0_#B71C1C] transition-all flex items-center justify-center gap-2"
          >
            <span>CONTINUE TO ROADMAP</span>
            <ArrowRight className="w-6 h-6 stroke-[3]" />
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE QUESTION VIEW
  return (
    <div className="fixed inset-0 z-50 bg-[#D32F2F] text-white flex flex-col justify-between overflow-hidden">
      {/* Top Header Bar */}
      <div className="max-w-3xl mx-auto w-full px-4 pt-5 pb-3 flex items-center gap-4">
        <button
          onClick={closeLesson}
          className="p-2 hover:bg-[#B71C1C] rounded-xl transition-colors text-white/80 hover:text-white"
          title="Exit Lesson"
        >
          <X className="w-6 h-6 stroke-[3]" />
        </button>

        {/* Progress Bar */}
        <div className="flex-1 bg-[#B71C1C] h-4 rounded-full overflow-hidden border-2 border-[#FFEBEE]/20 shadow-inner">
          <div
            className="h-full bg-white transition-all duration-300 ease-out rounded-full shadow"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Hearts indicator */}
        <div className="flex items-center gap-1 font-black text-sm bg-[#B71C1C] px-3 py-1 rounded-xl border border-white/20">
          <Heart className="w-5 h-5 text-red-400 fill-red-500 stroke-white" />
          <span>{userState.hearts}</span>
        </div>
      </div>

      {/* Main Question Content */}
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-4 overflow-y-auto flex flex-col justify-center">
        {currentQ && (
          <div className="space-y-6">
            {/* Prompt Header */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                {currentQ.promptAudioText && (
                  <button
                    onClick={() => playAudio(currentQ.promptAudioText!)}
                    className="p-3 bg-white text-[#D32F2F] hover:bg-[#FFEBEE] rounded-2xl shadow-[0_4px_0_#B71C1C] active:translate-y-1 active:shadow-none transition-all shrink-0"
                    title="Listen to pronunciation"
                  >
                    <Volume2 className="w-6 h-6 stroke-[2.5]" />
                  </button>
                )}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black leading-tight drop-shadow-sm">
                    {currentQ.prompt}
                  </h3>
                  {currentQ.promptRomaji && (
                    <p className="text-xs font-bold text-amber-300 uppercase tracking-widest mt-0.5">
                      {currentQ.promptRomaji}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Type 1: Multiple Choice */}
            {currentQ.type === 'multiple-choice' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {currentQ.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  let cardStyle = 'bg-[#B71C1C] border-2 border-[#FFCDD2]/30 text-white hover:bg-[#9A1717] shadow-[0_5px_0_#750E0E]';
                  if (isSelected) {
                    cardStyle = 'bg-white text-[#D32F2F] border-4 border-amber-300 shadow-[0_5px_0_#B71C1C] -translate-y-1 font-black';
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        if (feedbackStatus === 'idle') {
                          setSelectedOptionId(opt.id);
                          playAudio(opt.text);
                        }
                      }}
                      disabled={feedbackStatus !== 'idle'}
                      className={`p-5 rounded-2xl text-center transition-all duration-150 flex flex-col items-center justify-center min-h-[90px] ${cardStyle}`}
                    >
                      <span className="text-2xl font-extrabold">{opt.text}</span>
                      {opt.subtext && <span className={`text-xs mt-1 ${isSelected ? 'text-[#B71C1C]' : 'text-[#FFCDD2]'}`}>{opt.subtext}</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Type 2: Matching Pairs */}
            {currentQ.type === 'matching' && (
              <div className="space-y-4 pt-2">
                <p className="text-xs text-[#FFCDD2] font-semibold uppercase tracking-wider text-center">
                  Tap a card on the left, then tap its matching pair on the right
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {/* Left Column (Native) */}
                  <div className="space-y-3">
                    {currentQ.pairs.map((pair) => {
                      const isMatched = matchedIds.has(pair.id);
                      const isSelected = selectedMatchingLeft === pair.id;
                      const isErr = matchingErrorId === pair.id;

                      return (
                        <button
                          key={`L_${pair.id}`}
                          disabled={isMatched || feedbackStatus !== 'idle'}
                          onClick={() => handleMatchingClick(pair, 'left')}
                          className={`w-full p-4 rounded-2xl font-extrabold text-lg sm:text-xl transition-all ${
                            isMatched
                              ? 'bg-amber-400 text-[#121212] border-2 border-white shadow-none opacity-40 cursor-default'
                              : isSelected
                              ? 'bg-white text-[#D32F2F] border-4 border-amber-300 shadow-[0_4px_0_#B71C1C] -translate-y-0.5'
                              : isErr
                              ? 'bg-red-800 text-white border-2 border-amber-400 animate-shake'
                              : 'bg-[#B71C1C] text-white border-2 border-[#FFCDD2]/30 hover:bg-[#9A1717] shadow-[0_4px_0_#750E0E]'
                          }`}
                        >
                          {pair.native}
                        </button>
                      );
                    })}
                  </div>

                  {/* Right Column (Meaning) */}
                  <div className="space-y-3">
                    {currentQ.pairs
                      .slice()
                      // Deterministic stable ordering based on id reversed so pairs aren't side by side
                      .sort((a, b) => b.id.localeCompare(a.id))
                      .map((pair) => {
                        const isMatched = matchedIds.has(pair.id);
                        const isSelected = selectedMatchingRight === pair.id;
                        const isErr = matchingErrorId === pair.id;

                        return (
                          <button
                            key={`R_${pair.id}`}
                            disabled={isMatched || feedbackStatus !== 'idle'}
                            onClick={() => handleMatchingClick(pair, 'right')}
                            className={`w-full p-4 rounded-2xl font-extrabold text-sm sm:text-base transition-all ${
                              isMatched
                                ? 'bg-amber-400 text-[#121212] border-2 border-white shadow-none opacity-40 cursor-default'
                                : isSelected
                                ? 'bg-white text-[#D32F2F] border-4 border-amber-300 shadow-[0_4px_0_#B71C1C] -translate-y-0.5'
                                : isErr
                                ? 'bg-red-800 text-white border-2 border-amber-400 animate-shake'
                                : 'bg-[#B71C1C] text-white border-2 border-[#FFCDD2]/30 hover:bg-[#9A1717] shadow-[0_4px_0_#750E0E]'
                            }`}
                          >
                            {pair.meaning}
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            {/* Type 3: Word-Bank Sentence */}
            {currentQ.type === 'word-bank' && (
              <div className="space-y-6 pt-4">
                {/* Target Sentence Area */}
                <div className="min-h-[70px] bg-[#B71C1C]/60 rounded-2xl border-2 border-dashed border-[#FFCDD2]/40 p-3 flex flex-wrap items-center gap-2">
                  {selectedWords.length === 0 ? (
                    <span className="text-white/40 text-sm font-semibold italic pl-2">
                      Tap words below to build your sentence...
                    </span>
                  ) : (
                    selectedWords.map((word, idx) => (
                      <button
                        key={`${word}_${idx}`}
                        onClick={() => handleRemoveWord(word, idx)}
                        disabled={feedbackStatus !== 'idle'}
                        className="bg-white text-[#D32F2F] px-4 py-2 rounded-xl font-black text-base shadow-[0_3px_0_#B71C1C] hover:bg-[#FFEBEE] transition-all animate-in zoom-in-95 duration-100"
                      >
                        {word}
                      </button>
                    ))
                  )}
                </div>

                {/* Word Pool Area */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {availableWords.map((word, idx) => (
                    <button
                      key={`${word}_pool_${idx}`}
                      onClick={() => handleSelectWord(word, idx)}
                      disabled={feedbackStatus !== 'idle'}
                      className="bg-[#B71C1C] hover:bg-[#9A1717] text-white px-4 py-2.5 rounded-xl font-extrabold text-base border-2 border-[#FFCDD2]/30 shadow-[0_4px_0_#750E0E] active:translate-y-1 active:shadow-none transition-all"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action / Feedback Sheet */}
      <div
        className={`w-full transition-all duration-200 z-50 ${
          feedbackStatus === 'correct'
            ? 'bg-[#2E7D32] border-t-4 border-amber-300 shadow-2xl py-6 px-6'
            : feedbackStatus === 'incorrect'
            ? 'bg-[#260E0E] border-t-4 border-[#D32F2F] shadow-2xl py-6 px-6'
            : 'bg-[#B71C1C] border-t-4 border-[#9A1717] py-5 px-6'
        }`}
      >
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Feedback Status Indicator */}
          {feedbackStatus === 'correct' && (
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-12 h-12 rounded-full bg-white text-[#2E7D32] flex items-center justify-center shrink-0 font-black text-2xl shadow">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-black tracking-wide uppercase text-amber-300">Excellent!</h4>
                {currentQ?.explanation && <p className="text-xs text-white/90 font-medium">{currentQ.explanation}</p>}
              </div>
            </div>
          )}

          {feedbackStatus === 'incorrect' && (
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-12 h-12 rounded-full bg-[#D32F2F] text-white flex items-center justify-center shrink-0 font-black text-2xl shadow">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-black tracking-wide uppercase text-red-400">Incorrect!</h4>
                <p className="text-xs text-white/80 font-medium">
                  Correct Answer: <span className="text-white font-black underline">{correctAnswerText || 'See pairs above'}</span>
                </p>
              </div>
            </div>
          )}

          {feedbackStatus === 'idle' && (
            <div className="hidden sm:block text-xs font-bold text-[#FFCDD2] uppercase tracking-wider">
              {currentQ?.type === 'matching' ? 'Match all pairs above to continue' : 'Select your answer and press Check'}
            </div>
          )}

          {/* CHECK / CONTINUE BUTTON */}
          {feedbackStatus === 'idle' && currentQ?.type !== 'matching' && (
            <button
              onClick={handleCheckAnswer}
              disabled={isCheckDisabled()}
              className={`w-full sm:w-48 py-3.5 rounded-2xl font-black text-base tracking-wider transition-all shadow-[0_5px_0_#750E0E] ${
                isCheckDisabled()
                  ? 'bg-[#9A1717] text-white/40 cursor-not-allowed border-2 border-white/10 shadow-none'
                  : 'bg-white text-[#D32F2F] hover:bg-[#FFEBEE] active:translate-y-1 active:shadow-none border-2 border-white'
              }`}
            >
              CHECK
            </button>
          )}

          {feedbackStatus !== 'idle' && (
            <button
              onClick={handleNextQuestion}
              className={`w-full sm:w-48 py-3.5 rounded-2xl font-black text-base tracking-wider transition-all shadow-[0_5px_0_rgba(0,0,0,0.3)] active:translate-y-1 active:shadow-none ${
                feedbackStatus === 'correct'
                  ? 'bg-white text-[#2E7D32] hover:bg-green-50 border-2 border-white'
                  : 'bg-white text-[#D32F2F] hover:bg-red-50 border-2 border-white'
              }`}
            >
              CONTINUE
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
