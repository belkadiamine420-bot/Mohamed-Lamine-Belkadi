import React from 'react';
import type { Language } from '../types';
import { useLocalization } from '../hooks/useLocalization';

interface FooterProps {
  onAboutClick: () => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onAboutClick, language }) => {
    const { t } = useLocalization(language);

    return (
        <footer className="w-full py-6 text-center text-[--text-secondary] text-sm space-y-2">
            <p>Made with Gemini</p>
            <div className="flex justify-center items-center gap-3">
                <span>&copy; {new Date().getFullYear()} Scent Persona. All rights reserved.</span>
                <span className="text-[--border-color]" aria-hidden="true">|</span>
                <button 
                    onClick={onAboutClick} 
                    className="underline-offset-4 hover:text-[--text-primary] hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-[--accent-gold] rounded-sm p-1"
                >
                    {t('aboutLink')}
                </button>
            </div>
        </footer>
    );
}
