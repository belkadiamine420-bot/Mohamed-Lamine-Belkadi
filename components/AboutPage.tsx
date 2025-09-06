import React from 'react';
import type { Language } from '../types';
import { useLocalization } from '../hooks/useLocalization';
import { Logo } from './Logo';

interface AboutPageProps {
  language: Language;
  onStartOver: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ language, onStartOver }) => {
  const { t } = useLocalization(language);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 text-center animate-fade-in">
      <div className="bg-[--bg-secondary] backdrop-blur-xl p-8 rounded-lg shadow-2xl border border-[--border-color]">
        <div className="mb-6 flex justify-center">
            <Logo />
        </div>
        <h2 className="text-4xl font-serif text-[--text-primary] mb-6">{t('aboutTitle')}</h2>
        <div className="text-left text-[--text-secondary] text-lg space-y-4 max-w-2xl mx-auto leading-relaxed rtl:text-right">
          <p>{t('aboutParagraph1')}</p>
          <p>{t('aboutParagraph2')}</p>
        </div>
        <button
          onClick={onStartOver}
          className="mt-10 bg-[--accent-gold] text-black font-bold py-3 px-10 rounded-full transition-all duration-300 animate-pulse-subtle hover:bg-[--accent-gold-hover]"
        >
          {t('createYourScent')}
        </button>
      </div>
    </div>
  );
};
