import React, { useState } from 'react';
import type { Language, PersonalityScores } from '../types';
import { quizQuestions } from '../constants';
import { useLocalization } from '../hooks/useLocalization';
import { Logo } from './Logo';

interface PersonalityQuizProps {
  language: Language;
  onQuizComplete: (scores: PersonalityScores) => void;
}

export const PersonalityQuiz: React.FC<PersonalityQuizProps> = ({ language, onQuizComplete }) => {
  const { t } = useLocalization(language);
  const questions = quizQuestions[language];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handleSubmit = (finalAnswers: Record<number, number>) => {
    const scores: PersonalityScores = { O: 0, C: 0, E: 0, A: 0, N: 0 };
    const counts = { O: 0, C: 0, E: 0, A: 0, N: 0 };

    questions.forEach((q, i) => {
      const value = finalAnswers[i];
      if (value === undefined) return; // Should not happen in the new flow
      const score = q.reverse ? 6 - value : value;
      scores[q.trait as keyof PersonalityScores] += score;
      counts[q.trait as keyof PersonalityScores]++;
    });

    Object.keys(scores).forEach(trait => {
      const key = trait as keyof PersonalityScores;
      scores[key] = scores[key] / counts[key];
    });

    onQuizComplete(scores);
  };

  const handleAnswer = (index: number, value: number) => {
    const newAnswers = { ...answers, [index]: value };
    setAnswers(newAnswers);

    if (index === questions.length - 1) {
      setTimeout(() => handleSubmit(newAnswers), 300);
      return;
    }

    setIsFading(true);
    setTimeout(() => {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsFading(false);
    }, 300);
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setIsFading(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1);
        setIsFading(false);
      }, 300);
    }
  };
  
  if (!started) {
    return (
      <div className="text-center p-8 animate-fade-in">
        <h2 className="text-5xl font-serif text-[--text-primary] mb-4">{t('quizTitle')}</h2>
        <div className="my-8 flex justify-center">
          <Logo />
        </div>
        <p className="max-w-2xl mx-auto text-[--text-secondary] mb-8 text-lg">{t('quizInstructions')}</p>
        <button
          onClick={() => setStarted(true)}
          className="bg-[--accent-gold] text-black font-bold py-3 px-10 rounded-full transition-all duration-300 animate-pulse-subtle hover:bg-[--accent-gold-hover]"
        >
          {t('startQuiz')}
        </button>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 animate-fade-in">
      <div className="mb-8 px-4 pt-4">
        <div className="w-full bg-black/20 rounded-full h-1.5">
          <div 
            className="bg-[--accent-gold] h-full rounded-full transition-all duration-500 ease-out" 
            style={{ 
              width: `${progress}%`,
              boxShadow: '0 0 10px var(--accent-gold)'
            }}
          ></div>
        </div>
      </div>

      <div
        key={currentQuestionIndex}
        className={`bg-[--bg-secondary] backdrop-blur-xl p-6 sm:p-8 rounded-lg shadow-2xl border border-[--border-color] transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100 animate-fade-in-fast'}`}
      >
        <p className="text-xl md:text-2xl font-serif text-[--text-primary] mb-8 text-center min-h-[3em] flex items-center justify-center animate-fade-in-fast">
          {currentQuestion.text}
        </p>
        <div className="flex justify-center items-center gap-2 sm:gap-4 text-xs sm:text-sm">
          <span className="text-[--text-secondary] font-bold w-16 text-center">{t('disagree')}</span>
          {[1, 2, 3, 4, 5].map(value => (
            <button
              type="button"
              key={value}
              onClick={() => handleAnswer(currentQuestionIndex, value)}
              aria-label={`Rate ${value}`}
              className={`
                w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300 flex-shrink-0
                font-bold text-lg flex items-center justify-center
                border
                hover:border-[--accent-gold] hover:scale-110 animate-fade-in-fast
                ${answers[currentQuestionIndex] === value 
                  ? 'bg-[--accent-gold] text-black scale-110 border-[--accent-gold-hover]' 
                  : 'text-[--text-primary] border-[--border-color] bg-white/10'
                }`}
            >
              {value}
            </button>
          ))}
          <span className="text-[--text-secondary] font-bold w-16 text-center">{t('agree')}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center min-h-[3.5rem]">
        {currentQuestionIndex > 0 && (
            <button 
              onClick={handleBack} 
              aria-label={t('previousQuestion')}
              className="bg-white/10 border border-[--border-color] rounded-full w-12 h-12 flex items-center justify-center hover:border-[--accent-gold] hover:bg-white/20 active:scale-95 transition-all duration-200 animate-fade-in-fast"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="text-[--text-secondary] group-hover:text-[--text-primary]"
              >
                  <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
        )}
      </div>
    </div>
  );
};
