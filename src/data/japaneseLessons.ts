import type { LessonNode } from '../types';

export const japaneseLessons: LessonNode[] = [
  {
    id: 'jp_unit_1',
    unit: 1,
    unitTitle: 'Hiragana Basics: Vowels',
    title: 'Vowel Foundations (あ, い, う, え, お)',
    subtitle: 'Learn the first 5 essential characters of the Japanese syllabary.',
    description: 'Every Japanese word is built from these core vowel sounds: A, I, U, E, and O.',
    icon: 'あ',
    level: 2,
    status: 'active',
    xpReward: 15,
    questions: [
      {
        id: 'jp1_q1',
        type: 'multiple-choice',
        prompt: 'Which character represents the vowel sound "a"?',
        promptRomaji: 'Sound: /a/',
        promptAudioText: 'あ',
        explanation: 'あ (a) has a curved loop at the bottom right. Do not confuse with お (o)!',
        options: [
          { id: 'opt1', text: 'あ', subtext: 'a', isCorrect: true },
          { id: 'opt2', text: 'い', subtext: 'i', isCorrect: false },
          { id: 'opt3', text: 'う', subtext: 'u', isCorrect: false },
          { id: 'opt4', text: 'え', subtext: 'e', isCorrect: false }
        ]
      },
      {
        id: 'jp1_q2',
        type: 'matching',
        prompt: 'Match the Hiragana characters to their English romaji sounds:',
        pairs: [
          { id: 'p1', native: 'あ', nativeSubtext: 'Hiragana', meaning: 'a' },
          { id: 'p2', native: 'い', nativeSubtext: 'Hiragana', meaning: 'i' },
          { id: 'p3', native: 'う', nativeSubtext: 'Hiragana', meaning: 'u' },
          { id: 'p4', native: 'え', nativeSubtext: 'Hiragana', meaning: 'e' }
        ]
      },
      {
        id: 'jp1_q3',
        type: 'multiple-choice',
        prompt: 'Translate this word: "Love" (あ い)',
        promptRomaji: 'ai',
        promptAudioText: 'あい',
        explanation: 'あい (ai) means "Love" in Japanese, combining あ (a) and い (i).',
        options: [
          { id: 'o1', text: 'Love', subtext: 'あい (ai)', isCorrect: true },
          { id: 'o2', text: 'House', subtext: 'いえ (ie)', isCorrect: false },
          { id: 'o3', text: 'Blue', subtext: 'あお (ao)', isCorrect: false },
          { id: 'o4', text: 'Above', subtext: 'うえ (ue)', isCorrect: false }
        ]
      },
      {
        id: 'jp1_q4',
        type: 'word-bank',
        prompt: 'Assemble the Japanese word for "House" (i - e):',
        promptRomaji: 'ie',
        promptAudioText: 'いえ',
        targetSentence: ['い', 'え'],
        wordPool: ['あ', 'い', 'え', 'う', 'お'],
        explanation: 'い (i) + え (e) = いえ (ie), meaning House or Home.'
      }
    ]
  },
  {
    id: 'jp_unit_2',
    unit: 2,
    unitTitle: 'Hiragana Consonants: K & S Rows',
    title: 'Consonant Rows (か, き, く / さ, し, す)',
    subtitle: 'Expand your reading skills with K and S syllables.',
    description: 'Combine vowels with K and S sounds to read essential words like Sushi and Morning.',
    icon: 'き',
    level: 1,
    status: 'active',
    xpReward: 20,
    questions: [
      {
        id: 'jp2_q1',
        type: 'multiple-choice',
        prompt: 'Which character represents the sound "ka"?',
        promptRomaji: 'Sound: /ka/',
        promptAudioText: 'か',
        options: [
          { id: 'o1', text: 'か', subtext: 'ka', isCorrect: true },
          { id: 'o2', text: 'き', subtext: 'ki', isCorrect: false },
          { id: 'o3', text: 'さ', subtext: 'sa', isCorrect: false },
          { id: 'o4', text: 'し', subtext: 'shi', isCorrect: false }
        ]
      },
      {
        id: 'jp2_q2',
        type: 'matching',
        prompt: 'Match these essential K and S syllables:',
        pairs: [
          { id: 'p1', native: 'か', nativeSubtext: 'K-row', meaning: 'ka' },
          { id: 'p2', native: 'き', nativeSubtext: 'K-row', meaning: 'ki' },
          { id: 'p3', native: 'さ', nativeSubtext: 'S-row', meaning: 'sa' },
          { id: 'p4', native: 'し', nativeSubtext: 'S-row', meaning: 'shi' }
        ]
      },
      {
        id: 'jp2_q3',
        type: 'word-bank',
        prompt: 'Assemble the word for "Sushi" in Hiragana:',
        promptRomaji: 'su - shi',
        promptAudioText: 'すし',
        targetSentence: ['す', 'し'],
        wordPool: ['さ', 'す', 'し', 'そ', 'く'],
        explanation: 'す (su) + し (shi) = すし (Sushi).'
      },
      {
        id: 'jp2_q4',
        type: 'multiple-choice',
        prompt: 'What does "あさい" (a-sa-i) mean?',
        promptRomaji: 'asai',
        promptAudioText: 'あさい',
        options: [
          { id: 'o1', text: 'Shallow / Morning', subtext: 'asai', isCorrect: true },
          { id: 'o2', text: 'Umbrella', subtext: 'kasa', isCorrect: false },
          { id: 'o3', text: 'Salt', subtext: 'shio', isCorrect: false },
          { id: 'o4', text: 'Red', subtext: 'aka', isCorrect: false }
        ]
      }
    ]
  },
  {
    id: 'jp_unit_3',
    unit: 3,
    unitTitle: 'Everyday Greetings & Food',
    title: 'Essential Phrases & Dining (こんにちは / おいしい)',
    subtitle: 'Greeting people politely and describing delicious red cuisine!',
    description: 'Learn polite daily expressions and key Japanese food vocabulary.',
    icon: '🍣',
    level: 0,
    status: 'locked',
    xpReward: 25,
    questions: [
      {
        id: 'jp3_q1',
        type: 'multiple-choice',
        prompt: 'How do you say "Hello / Good afternoon" in Japanese?',
        promptRomaji: 'Konnichiwa',
        promptAudioText: 'こんにちは',
        options: [
          { id: 'o1', text: 'こんにちは', subtext: 'Konnichiwa', isCorrect: true },
          { id: 'o2', text: 'ありがとう', subtext: 'Arigatou', isCorrect: false },
          { id: 'o3', text: 'さようなら', subtext: 'Sayounara', isCorrect: false },
          { id: 'o4', text: 'おはよう', subtext: 'Ohayou', isCorrect: false }
        ]
      },
      {
        id: 'jp3_q2',
        type: 'matching',
        prompt: 'Match the Japanese greetings and phrases to English:',
        pairs: [
          { id: 'p1', native: 'ありがとう', nativeSubtext: 'Greeting', meaning: 'Thank you' },
          { id: 'p2', native: 'おいしい', nativeSubtext: 'Adjective', meaning: 'Delicious!' },
          { id: 'p3', native: 'はい', nativeSubtext: 'Response', meaning: 'Yes' },
          { id: 'p4', native: 'みず', nativeSubtext: 'Drink', meaning: 'Water' }
        ]
      },
      {
        id: 'jp3_q3',
        type: 'word-bank',
        prompt: 'Assemble the phrase "Thank you very much":',
        promptRomaji: 'Arigatou gozaimasu',
        promptAudioText: 'ありがとうございます',
        targetSentence: ['ありがとう', 'ございます'],
        wordPool: ['ありがとう', 'こんにちは', 'ございます', 'おいしい', 'です'],
        explanation: 'ありがとう (Arigatou) + ございます (gozaimasu) is the polite way to say Thank you.'
      }
    ]
  }
];
