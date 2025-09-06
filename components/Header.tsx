
import React from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { Language } from '../types';
import { useLocalization } from '../hooks/useLocalization';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const { t } = useLocalization(language);
  return (
    <header className="py-4 px-6 md:px-12 bg-white/50 backdrop-blur-sm border-b border-gray-200/50 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight font-serif">
          {t('title')}
        </h1>
        <LanguageSwitcher currentLang={language} setLang={setLanguage} />
      </div>
    </header>
  );
};
