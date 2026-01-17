
export interface Surah {
  id: number;
  name: string;
  nameEnglish: string;
  type: 'مكية' | 'مدنية';
  versesCount: number;
}

export interface Dhikr {
  id: number;
  text: string;
  translation: string;
  countGoal: number;
  virtue: string;
}

export interface Hadith {
  id: number;
  title: string;
  body: string;
  source: string;
  explanation: string;
  category?: string;
}

export interface SavedPosition {
  surahId: number;
  surahName: string;
}

export interface TazkiyahState {
  selectedBehaviorId: string | null;
  lastActionDate: string | null;
  growthStage: number; // 0 to 4
  weeklyProgress: boolean[]; // array of 7 booleans
}

export type AppView = 'home' | 'mushaf' | 'adhkar' | 'tazkiyah' | 'settings' | 'search' | 'reading' | 'hadith' | 'hadithList' | 'adhkarMorning' | 'adhkarEvening' | 'notifications';
