
export type Language = 'en' | 'ar';

export type AppState = 'quiz' | 'loading' | 'results' | 'confirmation';

export type PersonalityScores = {
  O: number;
  C: number;
  E: number;
  A: number;
  N: number;
};

export interface PerfumeData {
  profile: {
    en: string;
    ar: string;
  };
  story: {
    en: string;
    ar: string;
  };
  suggestedNames: {
    en: string;
    ar: string;
  }[];
}

export interface CustomizationState {
  bottle: number;
  size: '50ml' | '100ml';
  name: string;
}
