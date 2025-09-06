import React from 'react';
import type { Language } from '../types';
import { useLocalization } from '../hooks/useLocalization';

interface FallbackBottleProps {
  language: Language;
}

export const FallbackBottle: React.FC<FallbackBottleProps> = ({ language }) => {
  const { t } = useLocalization(language);

  return (
    <div 
      className="h-full w-full flex flex-col items-center justify-center text-center p-4 animate-fade-in"
      aria-label="A placeholder for the perfume bottle"
    >
      <svg 
        width="100" 
        height="160" 
        viewBox="0 0 100 160" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="h-48 object-contain"
        style={{ filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.5))' }}
      >
        <defs>
          <linearGradient id="bottle-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#253535" />
            <stop offset="100%" stopColor="#0F1A1A" />
          </linearGradient>
          <linearGradient id="cap-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-gold-hover)" />
              <stop offset="100%" stopColor="var(--accent-gold)" />
          </linearGradient>
        </defs>
        <rect x="30" y="0" width="40" height="20" rx="5" fill="url(#cap-gradient)" />
        <rect x="40" y="20" width="20" height="15" fill="url(#cap-gradient)" />
        <path 
          d="M10 35 H 90 C 95 35 100 40 100 45 V 150 C 100 155 95 160 90 160 H 10 C 5 160 0 155 0 150 V 45 C 0 40 5 35 10 35 Z" 
          fill="url(#bottle-gradient)" 
          stroke="var(--border-color)"
          strokeWidth="1"
        />
      </svg>
      <p className="text-xs text-[--text-secondary] mt-4 max-w-[200px]">
        {t('bottleGenerationError')}
      </p>
    </div>
  );
};