import React, { useState, useEffect } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import type { Language } from '../types';

interface LoadingSpinnerProps {
    language: Language;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ language }) => {
  const { t, T } = useLocalization(language);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => prevIndex + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-[--border-color] rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-transparent border-[--accent-gold] rounded-full animate-spin"></div>
      </div>
      <h2 className="text-3xl font-serif text-[--text-primary] mb-2">{t('loadingTitle')}</h2>
      <p className="text-[--text-secondary] transition-opacity duration-500">
        {T('loadingMessages', messageIndex)}
      </p>
    </div>
  );
};