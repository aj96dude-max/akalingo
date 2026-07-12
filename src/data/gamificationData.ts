import type { LeaderboardUser, QuestItem, BadgeItem } from '../types';

export const initialLeaderboard: LeaderboardUser[] = [
  { id: '1', username: 'Sakura_99', avatar: '🌸', xp: 580, rank: 1, tag: 'Promotion Zone' },
  { id: '2', username: 'Minho_Seoul', avatar: '🐯', xp: 510, rank: 2, tag: 'Promotion Zone' },
  { id: '3', username: 'RedFoxMaster', avatar: '🦊', xp: 445, rank: 3, tag: 'Promotion Zone' },
  { id: 'user', username: 'You (Vagabond)', avatar: '🐼', xp: 340, isUser: true, rank: 4, tag: 'Promotion Zone' },
  { id: '5', username: 'Kenji_Tokyo', avatar: '🎌', xp: 320, rank: 5 },
  { id: '6', username: 'Yuna_Kim', avatar: '✨', xp: 295, rank: 6 },
  { id: '7', username: 'Akira_S', avatar: '🔥', xp: 260, rank: 7 },
  { id: '8', username: 'Jiwoo_Lee', avatar: '🎧', xp: 210, rank: 8 },
  { id: '9', username: 'Hana_Chan', avatar: '🎎', xp: 180, rank: 9, tag: 'Demotion Zone' },
  { id: '10', username: 'BobaTeaFan', avatar: '🧋', xp: 140, rank: 10, tag: 'Demotion Zone' },
];

export const initialQuests: QuestItem[] = [
  {
    id: 'q1',
    title: 'Complete 2 Lessons',
    description: 'Finish any 2 lessons in Japanese or Korean to earn extra bonus XP.',
    progress: 1,
    target: 2,
    xpReward: 30,
    isCompleted: false,
    isClaimed: false,
  },
  {
    id: 'q2',
    title: 'Earn 50 XP Today',
    description: 'Boost your league ranking by scoring at least 50 XP in one day.',
    progress: 35,
    target: 50,
    xpReward: 40,
    isCompleted: false,
    isClaimed: false,
  },
  {
    id: 'q3',
    title: 'Master Class Accuracy',
    description: 'Complete a lesson without making more than 1 mistake.',
    progress: 1,
    target: 1,
    xpReward: 50,
    isCompleted: true,
    isClaimed: false,
  },
];

export const initialBadges: BadgeItem[] = [
  {
    id: 'b1',
    title: 'First Step',
    description: 'Completed your very first lesson on AkaLingo.',
    iconUrl: '/assets/mascot_happy.png',
    isUnlocked: true,
    unlockedDate: 'July 10, 2026',
  },
  {
    id: 'b2',
    title: 'On Fire!',
    description: 'Maintained a 7-day streak without missing a day.',
    iconUrl: '/assets/badge_flame.png',
    isUnlocked: true,
    unlockedDate: 'July 12, 2026',
  },
  {
    id: 'b3',
    title: 'Hiragana Hero',
    description: 'Mastered all basic Japanese Hiragana vowel and consonant units.',
    iconUrl: '/assets/mascot_cheer.png',
    isUnlocked: false,
  },
  {
    id: 'b4',
    title: 'Hangul Master',
    description: 'Learned all foundational Korean Hangul characters and syllables.',
    iconUrl: '/assets/mascot_cheer.png',
    isUnlocked: false,
  },
  {
    id: 'b5',
    title: 'Diamond Crimson League',
    description: 'Finished in the Top 3 of the weekly Diamond Crimson League.',
    iconUrl: '/assets/badge_flame.png',
    isUnlocked: false,
  },
  {
    id: 'b6',
    title: 'Polyglot Panda',
    description: 'Completed at least 3 lessons in both Japanese and Korean.',
    iconUrl: '/assets/mascot_happy.png',
    isUnlocked: false,
  },
];
