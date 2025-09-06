
import React, { useState, useCallback, useEffect } from 'react';
import type {
  Language,
  AppState,
  PersonalityScores,
  PerfumeData,
  CustomizationState
} from './types';
import { useLocalization } from './hooks/useLocalization';
import { generatePerfumeProfile } from './services/geminiService';
import { Header } from './components/Header';
import { PersonalityQuiz } from './components/PersonalityQuiz';
import { LoadingSpinner } from './components/LoadingSpinner';
import { PerfumeResult } from './components/PerfumeResult';
import { QrCodeDisplay } from './components/QrCodeDisplay';
import { Footer } from './components/Footer';
import { bottleDesigns } from './constants';

// FIX: Corrected component definition and JSX formatting throughout the file.
// The original formatting caused TypeScript to infer the component's return type as `void`,
// leading to an error with `React.FC` and the default export.
const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [appState, setAppState] = useState<AppState>('quiz');
  const [perfumeData, setPerfumeData] = useState<PerfumeData | null>(null);
  const [customization, setCustomization] = useState<CustomizationState | null>(null);
  const { t } = useLocalization(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);


  const handleQuizComplete = useCallback(async (scores: PersonalityScores) => {
    setAppState('loading');
    try {
      const data = await generatePerfumeProfile(scores);
      setPerfumeData(data);
      setAppState('results');
    } catch (error) {
      console.error(error);
      alert("An error occurred. Please try again.");
      setAppState('quiz');
    }
  }, []);

  const handleConfirm = useCallback((customizationData: CustomizationState) => {
    setCustomization(customizationData);
    setAppState('confirmation');
  }, []);

  const handleStartOver = () => {
    setAppState('quiz');
    setPerfumeData(null);
    setCustomization(null);
  };

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return <PersonalityQuiz language={language} onQuizComplete={handleQuizComplete} />;
      case 'loading':
        return <LoadingSpinner language={language} />;
      case 'results':
        return perfumeData ? <PerfumeResult language={language} data={perfumeData} onConfirm={handleConfirm} /> : <LoadingSpinner language={language} />;
      case 'confirmation':
        if (!customization || !perfumeData) return null;
        const orderDetails = `Scent Persona Order:\nName: ${customization.name}\nSize: ${customization.size}\nBottle: ${customization.bottle + 1}\nProfile: ${perfumeData.profile[language]}`;
        return (
          <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 text-center animate-fade-in">
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-lg shadow-lg border border-gray-200/50">
              <h2 className="text-3xl font-bold font-serif text-gray-800 mb-4">{t('orderConfirmedTitle')}</h2>
              <p className="text-gray-600 mb-6">{t('orderConfirmedMessage')}</p>
              <div className="mb-6">
                <img src={bottleDesigns[customization.bottle]} alt="Selected Bottle" className="h-40 mx-auto" />
                <h3 className="text-2xl font-serif mt-2">{customization.name}</h3>
                <p className="text-gray-500">{customization.size}</p>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('yourQRCode')}</h3>
              <div className="flex justify-center">
                <QrCodeDisplay text={orderDetails} />
              </div>
            </div>
            <button onClick={handleStartOver} className="mt-8 bg-amber-800 text-white font-bold py-3 px-8 rounded-full hover:bg-amber-900 transition-transform transform hover:scale-105">
              {t('startOver')}
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 transition-all duration-500">
      <Header language={language} setLanguage={setLanguage} />
      <main className="container mx-auto px-4 py-8 sm:py-16 flex justify-center items-center">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
