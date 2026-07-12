import type { LessonNode } from '../types';

export const koreanLessons: LessonNode[] = [
  {
    id: 'kr_unit_1',
    unit: 1,
    unitTitle: 'Hangul Basics: Core Vowels & Consonants',
    title: 'First Blocks (ㅏ, ㅓ, ㅗ, ㅜ, ㅣ / ㄱ, ㄴ, ㅁ)',
    subtitle: 'Learn the geometric genius of the Korean alphabet.',
    description: 'Hangul characters combine consonants and vowels into neat syllable blocks.',
    icon: '한',
    level: 2,
    status: 'active',
    xpReward: 15,
    questions: [
      {
        id: 'kr1_q1',
        type: 'multiple-choice',
        prompt: 'Which Hangul vowel represents the "a" sound (like in "father")?',
        promptRomaji: 'Sound: /a/',
        promptAudioText: 'ㅏ',
        explanation: 'ㅏ has a vertical line with a short stroke to the right, pronounced "a".',
        options: [
          { id: 'o1', text: 'ㅏ', subtext: 'a', isCorrect: true },
          { id: 'o2', text: 'ㅓ', subtext: 'eo', isCorrect: false },
          { id: 'o3', text: 'ㅗ', subtext: 'o', isCorrect: false },
          { id: 'o4', text: 'ㅜ', subtext: 'u', isCorrect: false }
        ]
      },
      {
        id: 'kr1_q2',
        type: 'matching',
        prompt: 'Match the basic Hangul vowels to their romaja pronunciation:',
        pairs: [
          { id: 'p1', native: 'ㅏ', nativeSubtext: 'Vowel', meaning: 'a' },
          { id: 'p2', native: 'ㅓ', nativeSubtext: 'Vowel', meaning: 'eo (aw)' },
          { id: 'p3', native: 'ㅗ', nativeSubtext: 'Vowel', meaning: 'o' },
          { id: 'p4', native: 'ㅣ', nativeSubtext: 'Vowel', meaning: 'i (ee)' }
        ]
      },
      {
        id: 'kr1_q3',
        type: 'multiple-choice',
        prompt: 'Which Hangul syllable block means "Child"? (a - i)',
        promptRomaji: 'ai',
        promptAudioText: '아이',
        explanation: '아 (a) + 이 (i) = 아이 (ai), meaning child or kid in Korean.',
        options: [
          { id: 'o1', text: '아이', subtext: 'ai (Child)', isCorrect: true },
          { id: 'o2', text: '우유', subtext: 'uyu (Milk)', isCorrect: false },
          { id: 'o3', text: '오이', subtext: 'oi (Cucumber)', isCorrect: false },
          { id: 'o4', text: '여우', subtext: 'yeou (Fox)', isCorrect: false }
        ]
      },
      {
        id: 'kr1_q4',
        type: 'word-bank',
        prompt: 'Assemble the Korean word for "Milk" (u - yu):',
        promptRomaji: 'uyu',
        promptAudioText: '우유',
        targetSentence: ['우', '유'],
        wordPool: ['아', '이', '우', '유', '오'],
        explanation: '우 (u) + 유 (yu) = 우유 (uyu), meaning Milk!'
      }
    ]
  },
  {
    id: 'kr_unit_2',
    unit: 2,
    unitTitle: 'Hangul Syllables: Daily Words',
    title: 'Essential Nouns (나무, 사과, 바나나)',
    subtitle: 'Build real-life nouns for nature, fruits, and snacks.',
    description: 'Combine consonants ㄱ, ㄴ, ㅁ, ㅅ with vowels to make words like Tree and Apple.',
    icon: '🍎',
    level: 1,
    status: 'active',
    xpReward: 20,
    questions: [
      {
        id: 'kr2_q1',
        type: 'multiple-choice',
        prompt: 'What does "사과" (sa-gwa) mean?',
        promptRomaji: 'sagwa',
        promptAudioText: '사과',
        options: [
          { id: 'o1', text: 'Apple', subtext: '사과 (sagwa)', isCorrect: true },
          { id: 'o2', text: 'Tree', subtext: '나무 (namu)', isCorrect: false },
          { id: 'o3', text: 'Water', subtext: '물 (mul)', isCorrect: false },
          { id: 'o4', text: 'Bread', subtext: '빵 (ppang)', isCorrect: false }
        ]
      },
      {
        id: 'kr2_q2',
        type: 'matching',
        prompt: 'Match these common Korean nouns to their English meanings:',
        pairs: [
          { id: 'p1', native: '나무', nativeSubtext: 'namu', meaning: 'Tree' },
          { id: 'p2', native: '사과', nativeSubtext: 'sagwa', meaning: 'Apple' },
          { id: 'p3', native: '물', nativeSubtext: 'mul', meaning: 'Water' },
          { id: 'p4', native: '빵', nativeSubtext: 'ppang', meaning: 'Bread' }
        ]
      },
      {
        id: 'kr2_q3',
        type: 'word-bank',
        prompt: 'Assemble the Korean word for "Banana":',
        promptRomaji: 'ba - na - na',
        promptAudioText: '바나나',
        targetSentence: ['바', '나', '나'],
        wordPool: ['바', '나', '사', '과', '다'],
        explanation: '바 (ba) + 나 (na) + 나 (na) = 바나나 (Banana).'
      },
      {
        id: 'kr2_q4',
        type: 'multiple-choice',
        prompt: 'Translate this word into English: "나무" (na-mu)',
        promptRomaji: 'namu',
        promptAudioText: '나무',
        options: [
          { id: 'o1', text: 'Tree', subtext: 'namu', isCorrect: true },
          { id: 'o2', text: 'Cloud', subtext: 'gureum', isCorrect: false },
          { id: 'o3', text: 'Wind', subtext: 'baram', isCorrect: false },
          { id: 'o4', text: 'Fire', subtext: 'bul', isCorrect: false }
        ]
      }
    ]
  },
  {
    id: 'kr_unit_3',
    unit: 3,
    unitTitle: 'Greetings & Street Food',
    title: 'Hello & K-Food (안녕하세요 / 김치 / 떡볶이)',
    subtitle: 'Greet people politely and order delicious Korean food.',
    description: 'Master polite everyday introductions and iconic Korean dishes like Kimchi and Tteokbokki.',
    icon: '🥘',
    level: 0,
    status: 'locked',
    xpReward: 25,
    questions: [
      {
        id: 'kr3_q1',
        type: 'multiple-choice',
        prompt: 'How do you politely say "Hello" in Korean?',
        promptRomaji: 'Annyeonghaseyo',
        promptAudioText: '안녕하세요',
        options: [
          { id: 'o1', text: '안녕하세요', subtext: 'Annyeonghaseyo', isCorrect: true },
          { id: 'o2', text: '감사합니다', subtext: 'Gamsahamnida', isCorrect: false },
          { id: 'o3', text: '안녕히 가세요', subtext: 'Annyeonghi gaseyo', isCorrect: false },
          { id: 'o4', text: '맛있어요', subtext: 'Masisseoyo', isCorrect: false }
        ]
      },
      {
        id: 'kr3_q2',
        type: 'matching',
        prompt: 'Match the Korean greetings and dishes to English:',
        pairs: [
          { id: 'p1', native: '감사합니다', nativeSubtext: 'Polite', meaning: 'Thank you' },
          { id: 'p2', native: '김치', nativeSubtext: 'Food', meaning: 'Kimchi' },
          { id: 'p3', native: '떡볶이', nativeSubtext: 'Snack', meaning: 'Spicy Rice Cakes' },
          { id: 'p4', native: '맛있어요', nativeSubtext: 'Expression', meaning: 'It is delicious!' }
        ]
      },
      {
        id: 'kr3_q3',
        type: 'word-bank',
        prompt: 'Assemble the phrase "Thank you" (polite):',
        promptRomaji: 'Gamsahamnida',
        promptAudioText: '감사합니다',
        targetSentence: ['감사', '합니다'],
        wordPool: ['감사', '안녕', '합니다', '하세요', '김치'],
        explanation: '감사 (gamsa - gratitude) + 합니다 (hamnida - do) = 감사합니다 (Thank you).'
      }
    ]
  }
];
