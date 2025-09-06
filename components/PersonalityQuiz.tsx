
import React, { useState } from 'react';
import type { Language, PersonalityScores } from '../types';
import { quizQuestions } from '../constants';
import { useLocalization } from '../hooks/useLocalization';

interface PersonalityQuizProps {
  language: Language;
  onQuizComplete: (scores: PersonalityScores) => void;
}

export const PersonalityQuiz: React.FC<PersonalityQuizProps> = ({ language, onQuizComplete }) => {
  const { t } = useLocalization(language);
  const questions = quizQuestions[language];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);

  const handleAnswer = (index: number, value: number) => {
    setAnswers(prev => ({ ...prev, [index]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length < questions.length) {
      alert(language === 'en' ? 'Please answer all questions.' : 'يرجى الإجابة على جميع الأسئلة.');
      return;
    }

    const scores: PersonalityScores = { O: 0, C: 0, E: 0, A: 0, N: 0 };
    const counts = { O: 0, C: 0, E: 0, A: 0, N: 0 };

    questions.forEach((q, i) => {
      const value = answers[i];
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
  
  if (!started) {
    return (
      <div className="text-center p-8">
        <h2 className="text-4xl font-bold font-serif text-gray-800 mb-4">{t('quizTitle')}</h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-8">{t('quizInstructions')}</p>
        <button
          onClick={() => setStarted(true)}
          className="bg-amber-800 text-white font-bold py-3 px-8 rounded-full hover:bg-amber-900 transition-transform transform hover:scale-105 shadow-lg"
        >
          {t('startQuiz')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto p-4 sm:p-6">
      <div className="space-y-8">
        {questions.map((q, index) => (
          <div key={index} className="bg-white/60 p-6 rounded-lg shadow-md border border-gray-200/50">
            <p className="text-lg font-medium text-gray-800 mb-4 text-center">{q.text}</p>
            <div className="flex justify-center items-center gap-2 sm:gap-4 text-xs sm:text-sm">
              <span className="text-gray-600">{t('disagree')}</span>
              {[1, 2, 3, 4, 5].map(value => (
                <button
                  type="button"
                  key={value}
                  onClick={() => handleAnswer(index, value)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full transition-all duration-200 flex-shrink-0
                    ${answers[index] === value 
                      ? 'bg-amber-800 text-white scale-110 ring-2 ring-amber-300' 
                      : 'bg-gray-200 hover:bg-amber-100 text-gray-700'}`}
                >
                  {value}
                </button>
              ))}
              <span className="text-gray-600">{t('agree')}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <button
          type="submit"
          className="bg-amber-800 text-white font-bold py-3 px-8 rounded-full hover:bg-amber-900 transition-transform transform hover:scale-105 shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={Object.keys(answers).length < questions.length}
        >
          {t('submitQuiz')}
        </button>
      </div>
    </form>
  );
};
