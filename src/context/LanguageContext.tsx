import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, UserState, LessonNode, NavigationTab } from '../types';
import { japaneseLessons } from '../data/japaneseLessons';
import { koreanLessons } from '../data/koreanLessons';
import { initialQuests, initialBadges } from '../data/gamificationData';

interface LanguageContextType {
  userState: UserState;
  activeTab: NavigationTab;
  activeLesson: LessonNode | null;
  isHeartsModalOpen: boolean;
  currentLessons: LessonNode[];
  switchLanguage: (lang: Language) => void;
  setActiveTab: (tab: NavigationTab) => void;
  startLesson: (lesson: LessonNode) => void;
  closeLesson: () => void;
  completeLesson: (lesson: LessonNode, xpEarned: number, accuracy: number) => void;
  deductHeart: () => boolean;
  refillHearts: () => void;
  claimQuest: (questId: string) => void;
  openHeartsModal: () => void;
  closeHeartsModal: () => void;
  playAudio: (text: string, langOverride?: Language) => void;
}

const STORAGE_KEY = 'akalingo_user_state_v1';

const defaultUserState: UserState = {
  activeLanguage: 'japanese',
  xp: 340,
  streak: 7,
  hearts: 5,
  maxHearts: 5,
  completedLessonIds: {
    japanese: ['jp_unit_1'],
    korean: ['kr_unit_1'],
  },
  lessonStars: {
    japanese: { jp_unit_1: 2 },
    korean: { kr_unit_1: 2 },
  },
  dailyQuests: initialQuests,
  unlockedBadges: initialBadges,
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error('Failed to load user state from localStorage', err);
    }
    return defaultUserState;
  });

  const [activeTab, setActiveTab] = useState<NavigationTab>('path');
  const [activeLesson, setActiveLesson] = useState<LessonNode | null>(null);
  const [isHeartsModalOpen, setIsHeartsModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch (err) {
      console.error('Failed to save state', err);
    }
  }, [userState]);

  // Dynamic lesson list derived from active language and completed status
  const getComputedLessons = (lang: Language): LessonNode[] => {
    const rawList = lang === 'japanese' ? japaneseLessons : koreanLessons;
    const completedSet = new Set(userState.completedLessonIds[lang] || []);
    const starsMap = userState.lessonStars[lang] || {};

    return rawList.map((node, idx) => {
      const isCompleted = completedSet.has(node.id);
      const stars = starsMap[node.id] || (isCompleted ? 1 : 0);
      let status: 'locked' | 'active' | 'completed' = node.status;

      if (isCompleted) {
        status = 'completed';
      } else if (idx === 0 || completedSet.has(rawList[idx - 1].id)) {
        status = 'active';
      } else {
        status = 'locked';
      }

      return {
        ...node,
        status,
        level: stars,
      };
    });
  };

  const currentLessons = getComputedLessons(userState.activeLanguage);

  const switchLanguage = (lang: Language) => {
    setUserState((prev) => ({ ...prev, activeLanguage: lang }));
  };

  const startLesson = (lesson: LessonNode) => {
    if (userState.hearts <= 0) {
      setIsHeartsModalOpen(true);
      return;
    }
    setActiveLesson(lesson);
  };

  const closeLesson = () => {
    setActiveLesson(null);
  };

  const deductHeart = (): boolean => {
    if (userState.hearts <= 0) {
      return false;
    }
    setUserState((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
    return userState.hearts - 1 > 0;
  };

  const refillHearts = () => {
    setUserState((prev) => ({
      ...prev,
      hearts: prev.maxHearts,
    }));
  };

  const completeLesson = (lesson: LessonNode, xpEarned: number, accuracy: number) => {
    setUserState((prev) => {
      const lang = prev.activeLanguage;
      const currentCompleted = prev.completedLessonIds[lang] || [];
      const isNewlyCompleted = !currentCompleted.includes(lesson.id);
      const updatedCompleted = isNewlyCompleted ? [...currentCompleted, lesson.id] : currentCompleted;

      // Determine stars based on accuracy
      const newStars = accuracy >= 0.9 ? 3 : accuracy >= 0.75 ? 2 : 1;
      const currentStars = (prev.lessonStars[lang] && prev.lessonStars[lang][lesson.id]) || 0;
      const updatedStars = {
        ...(prev.lessonStars[lang] || {}),
        [lesson.id]: Math.max(currentStars, newStars),
      };

      // Update quests
      const updatedQuests = prev.dailyQuests.map((q) => {
        if (q.id === 'q1') { // Complete 2 lessons
          const nextProg = Math.min(q.target, q.progress + 1);
          return { ...q, progress: nextProg, isCompleted: nextProg >= q.target };
        }
        if (q.id === 'q2') { // Earn 50 XP today
          const nextProg = Math.min(q.target, q.progress + xpEarned);
          return { ...q, progress: nextProg, isCompleted: nextProg >= q.target };
        }
        return q;
      });

      return {
        ...prev,
        xp: prev.xp + xpEarned,
        streak: prev.streak + (isNewlyCompleted ? 1 : 0),
        completedLessonIds: {
          ...prev.completedLessonIds,
          [lang]: updatedCompleted,
        },
        lessonStars: {
          ...prev.lessonStars,
          [lang]: updatedStars,
        },
        dailyQuests: updatedQuests,
      };
    });
    setActiveLesson(null);
  };

  const claimQuest = (questId: string) => {
    setUserState((prev) => {
      const targetQuest = prev.dailyQuests.find((q) => q.id === questId);
      if (!targetQuest || !targetQuest.isCompleted || targetQuest.isClaimed) {
        return prev;
      }
      return {
        ...prev,
        xp: prev.xp + targetQuest.xpReward,
        dailyQuests: prev.dailyQuests.map((q) =>
          q.id === questId ? { ...q, isClaimed: true } : q
        ),
      };
    });
  };

  const openHeartsModal = () => setIsHeartsModalOpen(true);
  const closeHeartsModal = () => setIsHeartsModalOpen(false);

  const playAudio = (text: string, langOverride?: Language) => {
    if (!('speechSynthesis' in window)) return;
    const lang = langOverride || userState.activeLanguage;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'japanese' ? 'ja-JP' : 'ko-KR';
    utterance.rate = 0.9; // Slightly slower for clear learning
    window.speechSynthesis.cancel(); // Stop ongoing speech
    window.speechSynthesis.speak(utterance);
  };

  return (
    <LanguageContext.Provider
      value={{
        userState,
        activeTab,
        activeLesson,
        isHeartsModalOpen,
        currentLessons,
        switchLanguage,
        setActiveTab,
        startLesson,
        closeLesson,
        completeLesson,
        deductHeart,
        refillHearts,
        claimQuest,
        openHeartsModal,
        closeHeartsModal,
        playAudio,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
