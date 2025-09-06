import React, { useState, useCallback, useEffect } from 'react';
import type {
  Language,
  AppState,
  PersonalityScores,
  PerfumeData,
  CustomizationState
} from './types';
import { useLocalization } from './hooks/useLocalization';
import { generatePerfumeProfile, generateBottleDesign } from './services/geminiService';
import { Header } from './components/Header';
import { PersonalityQuiz } from './components/PersonalityQuiz';
import { LoadingSpinner } from './components/LoadingSpinner';
import { PerfumeResult } from './components/PerfumeResult';
import { QrCodeDisplay } from './components/QrCodeDisplay';
import { Footer } from './components/Footer';
import { AboutPage } from './components/AboutPage';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [appState, setAppState] = useState<AppState>('quiz');
  const [perfumeData, setPerfumeData] = useState<PerfumeData | null>(null);
  const [customization, setCustomization] = useState<CustomizationState | null>(null);
  const [bottleDesign, setBottleDesign] = useState<string | null>(null);
  const [isBottleLoading, setIsBottleLoading] = useState<boolean>(false);
  const { t } = useLocalization(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);


  const handleQuizComplete = useCallback(async (scores: PersonalityScores) => {
    setAppState('loading');
    setPerfumeData(null);
    setBottleDesign(null);
    setIsBottleLoading(false);
    try {
      const data = await generatePerfumeProfile(scores);
      setPerfumeData(data);
      setAppState('results'); // Show results page while bottle loads

      setIsBottleLoading(true);
      const bottle = await generateBottleDesign(data.profile[language]);
      setBottleDesign(bottle);
      setIsBottleLoading(false);

    } catch (error) {
      console.error(error);
      alert("An error occurred. Please try again.");
      setAppState('quiz');
    }
  }, [language]);

  const handleRegenerateBottle = useCallback(async () => {
    if (!perfumeData) return;
    setIsBottleLoading(true);
    setBottleDesign(null);
    try {
      const bottle = await generateBottleDesign(perfumeData.profile[language]);
      setBottleDesign(bottle);
    } finally {
      setIsBottleLoading(false);
    }
  }, [perfumeData, language]);

  const handleConfirm = useCallback((customizationData: CustomizationState) => {
    setCustomization(customizationData);
    setAppState('confirmation');
  }, []);

  const handleStartOver = () => {
    setAppState('quiz');
    setPerfumeData(null);
    setCustomization(null);
    setBottleDesign(null);
    setIsBottleLoading(false);
  };

  const handleGoToAbout = () => {
    setAppState('about');
  };

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return <PersonalityQuiz language={language} onQuizComplete={handleQuizComplete} />;
      case 'loading':
        return <LoadingSpinner language={language} />;
      case 'results':
        return perfumeData ? <PerfumeResult language={language} data={perfumeData} bottleDesign={bottleDesign} isBottleLoading={isBottleLoading} onConfirm={handleConfirm} onRegenerateBottle={handleRegenerateBottle} /> : <LoadingSpinner language={language} />;
      case 'confirmation':
        if (!customization || !perfumeData) return null;
        const orderDetails = `Scent Persona Order:\nName: ${customization.name}\nSize: ${customization.size}\nProfile: ${perfumeData.profile[language]}`;
        const finalBottleImage = bottleDesign || 'https://via.placeholder.com/150/0F1A1A/CFB53B?text=Scent+Persona'; // Placeholder for QR page
        return (
          <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 text-center animate-fade-in">
            <div className="bg-[--bg-secondary] backdrop-blur-xl p-8 rounded-lg shadow-2xl border border-[--border-color]">
              <h2 className="text-4xl font-serif text-[--text-primary] mb-4">{t('orderConfirmedTitle')}</h2>
              <p className="text-[--text-secondary] mb-6">{t('orderConfirmedMessage')}</p>
              <div className="mb-6">
                <img src={finalBottleImage} alt="Selected Bottle" className="h-40 mx-auto object-contain" style={{ filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.5))' }} />
                <h3 className="text-3xl mt-2 text-[--text-primary] font-serif">{customization.name}</h3>
                <p className="text-[--text-secondary]">{customization.size}</p>
              </div>
              <h3 className="text-2xl font-serif text-[--text-primary] mb-3">{t('yourQRCode')}</h3>
              <div className="flex justify-center">
                <QrCodeDisplay text={orderDetails} />
              </div>
            </div>
            <button onClick={handleStartOver} className="mt-8 bg-[--accent-gold] text-black font-bold py-3 px-8 rounded-full hover:bg-[--accent-gold-hover] transition-transform transform hover:scale-105">
              {t('startOver')}
            </button>
          </div>
        );
      case 'about':
        return <AboutPage language={language} onStartOver={handleStartOver} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cover bg-center bg-fixed text-[--text-primary] transition-all duration-500">
      <Header language={language} setLanguage={setLanguage} onHomeClick={handleStartOver} />
      <main className="container mx-auto px-4 py-8 sm:py-16 flex-grow flex justify-center items-center">
        {renderContent()}
      </main>
      <Footer language={language} onAboutClick={handleGoToAbout} />
    </div>
  );
};

export default App;