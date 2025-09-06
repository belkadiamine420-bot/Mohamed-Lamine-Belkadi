
export type Language = 'en' | 'ar';

export type AppState = 'quiz' | 'loading' | 'results' | 'confirmation' | 'about';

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
  secretRecipe: {
    ingredient: string;
    concentration: number;
  }[];
}

export interface CustomizationState {
  size: '50ml' | '100ml';
  name: string;
}