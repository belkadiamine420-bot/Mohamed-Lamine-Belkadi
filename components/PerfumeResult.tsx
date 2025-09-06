
import React, { useState } from 'react';
import type { Language, PerfumeData, CustomizationState } from '../types';
import { useLocalization } from '../hooks/useLocalization';
import { bottleDesigns } from '../constants';

interface PerfumeResultProps {
  language: Language;
  data: PerfumeData;
  onConfirm: (customization: CustomizationState) => void;
}

const SectionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-lg shadow-md border border-gray-200/50">
        <h3 className="text-2xl font-bold font-serif text-amber-900 mb-3">{title}</h3>
        {children}
    </div>
);

export const PerfumeResult: React.FC<PerfumeResultProps> = ({ language, data, onConfirm }) => {
  const { t } = useLocalization(language);
  const [customization, setCustomization] = useState<CustomizationState>({
    bottle: 0,
    size: '100ml',
    name: data.suggestedNames[0][language] || '',
  });

  const handleConfirm = () => {
    if (!customization.name) {
      alert(language === 'en' ? 'Please name your scent.' : 'يرجى تسمية عطرك.');
      return;
    }
    onConfirm(customization);
  };
  
  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-8 animate-fade-in">
        <div className="text-center">
            <h2 className="text-4xl font-bold font-serif text-gray-800">{t('resultsTitle')}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <SectionCard title={t('perfumeProfile')}>
                <p className="text-gray-700 leading-relaxed">{data.profile[language]}</p>
            </SectionCard>
            <SectionCard title={t('perfumeStory')}>
                <p className="text-gray-700 leading-relaxed italic">{data.story[language]}</p>
            </SectionCard>
        </div>

        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gray-200/50">
            <h2 className="text-3xl font-bold font-serif text-center text-gray-800 mb-6">{t('customizeTitle')}</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Bottle Selection */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-center">{t('bottleSelection')}</h3>
                    <div className="flex justify-center items-center mb-4">
                        <img src={bottleDesigns[customization.bottle]} alt="Perfume Bottle" className="h-48 transition-transform duration-300" />
                    </div>
                    <div className="flex justify-center gap-3">
                        {bottleDesigns.map((bottle, index) => (
                            <button key={index} onClick={() => setCustomization(p => ({ ...p, bottle: index }))} 
                                    className={`w-16 h-16 rounded-md p-1 border-2 transition-all ${customization.bottle === index ? 'border-amber-800 scale-110' : 'border-gray-200'}`}>
                                <img src={bottle} alt={`Bottle ${index + 1}`} className="w-full h-full object-contain" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Size and Name */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-semibold mb-3 text-center">{t('sizeSelection')}</h3>
                        <div className="flex justify-center gap-4">
                            {['50ml', '100ml'].map(size => (
                                <button key={size} onClick={() => setCustomization(p => ({ ...p, size: size as '50ml' | '100ml' }))}
                                        className={`px-6 py-2 rounded-full font-medium transition-colors ${customization.size === size ? 'bg-amber-800 text-white' : 'bg-gray-200 text-gray-700'}`}>
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-3 text-center">{t('nameYourScent')}</h3>
                        <input type="text" value={customization.name} onChange={e => setCustomization(p => ({ ...p, name: e.target.value }))}
                               className="w-full px-4 py-2 border border-gray-300 rounded-md text-center focus:ring-2 focus:ring-amber-800"
                               placeholder={t('placeholderName')} />
                        <div className="flex flex-wrap justify-center gap-2 mt-3">
                            {data.suggestedNames.map((name, index) => (
                                <button key={index} onClick={() => setCustomization(p => ({...p, name: name[language]}))}
                                    className="text-xs bg-amber-100 text-amber-900 px-3 py-1 rounded-full hover:bg-amber-200 transition-colors">
                                    {name[language]}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="text-center pt-4">
            <button onClick={handleConfirm} className="bg-amber-800 text-white font-bold py-3 px-10 rounded-full hover:bg-amber-900 transition-transform transform hover:scale-105 shadow-lg">
                {t('confirmOrder')}
            </button>
        </div>
    </div>
  );
};
