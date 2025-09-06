import React, { useState } from 'react';
import type { Language, PerfumeData, CustomizationState } from '../types';
import { useLocalization } from '../hooks/useLocalization';
import { FallbackBottle } from './FallbackBottle';

interface PerfumeResultProps {
  language: Language;
  data: PerfumeData;
  bottleDesign: string | null;
  isBottleLoading: boolean;
  onConfirm: (customization: CustomizationState) => void;
  onRegenerateBottle: () => void;
}

const SectionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-[--bg-secondary] backdrop-blur-xl p-6 rounded-lg shadow-2xl border border-[--border-color]">
        <h3 className="text-3xl font-serif text-[--text-primary] mb-3">{title}</h3>
        {children}
    </div>
);

export const PerfumeResult: React.FC<PerfumeResultProps> = ({ language, data, bottleDesign, isBottleLoading, onConfirm, onRegenerateBottle }) => {
  const { t } = useLocalization(language);
  const [customization, setCustomization] = useState<CustomizationState>({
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
            <h2 className="text-5xl font-serif text-[--text-primary]">{t('resultsTitle')}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <SectionCard title={t('perfumeProfile')}>
                <p className="text-[--text-secondary] text-lg leading-relaxed">{data.profile[language]}</p>
            </SectionCard>
            <SectionCard title={t('perfumeStory')}>
                <p className="text-[--text-secondary] text-lg leading-relaxed italic">{data.story[language]}</p>
            </SectionCard>
        </div>

        {data.secretRecipe && (
            <SectionCard title={t('perfumerNotes')}>
                <div className="space-y-2 text-[--text-secondary]">
                    {data.secretRecipe.map((item, index) => (
                        <div key={index} className="flex justify-between items-baseline border-b border-dashed border-[--border-color] py-1 font-sans">
                            <span className="text-base text-[--text-primary]">{item.ingredient}</span>
                            <span className="font-mono text-sm">{item.concentration.toFixed(2)}%</span>
                        </div>
                    ))}
                </div>
                <p className="text-xs text-center mt-4 text-[--text-secondary]/70 italic">
                    Confidential formula for master perfumer use only. Total concentration must equal 100%.
                </p>
            </SectionCard>
        )}

        <div className="bg-[--bg-secondary] backdrop-blur-xl p-6 rounded-lg shadow-2xl border border-[--border-color]">
            <h2 className="text-4xl font-serif text-center text-[--text-primary] mb-6">{t('customizeTitle')}</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Bottle Display */}
                <div className="flex flex-col items-center justify-center">
                    <h3 className="text-2xl font-serif mb-4 text-center text-[--text-primary]">{t('yourBottle')}</h3>
                    <div className="flex flex-col justify-center items-center min-h-[16rem]">
                        {isBottleLoading ? (
                            <div className="h-64 w-48 bg-black/20 rounded-lg animate-pulse border border-[--border-color]"></div>
                        ) : bottleDesign ? (
                            <img
                                key={bottleDesign}
                                src={bottleDesign}
                                alt="Your custom perfume bottle"
                                className="h-64 object-contain animate-fade-in-fast"
                                style={{ filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.5))' }}
                            />
                        ) : (
                            <div className="flex flex-col items-center">
                                <FallbackBottle language={language} />
                                <button 
                                    onClick={onRegenerateBottle}
                                    className="mt-2 text-sm bg-white/10 border border-[--border-color] text-[--text-secondary] px-4 py-1 rounded-full hover:border-[--accent-gold] hover:text-[--text-primary] transition-colors"
                                >
                                    {t('regenerateBottle')}
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Size and Name */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-2xl font-serif mb-3 text-center text-[--text-primary]">{t('sizeSelection')}</h3>
                        <div className="flex justify-center gap-4">
                            {['50ml', '100ml'].map(size => (
                                <button key={size} onClick={() => setCustomization(p => ({ ...p, size: size as '50ml' | '100ml' }))}
                                        className={`px-6 py-2 rounded-full font-bold transition-all w-28 border ${customization.size === size ? 'bg-[--accent-gold] text-black border-transparent' : 'bg-transparent text-[--text-secondary] border-[--border-color] hover:border-[--accent-gold] hover:text-[--text-primary]'}`}>
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif mb-3 text-center text-[--text-primary]">{t('nameYourScent')}</h3>
                        <input type="text" value={customization.name} onChange={e => setCustomization(p => ({ ...p, name: e.target.value }))}
                               className="w-full px-4 py-2 bg-white/10 border border-[--border-color] rounded-md text-center text-[--text-primary] focus:ring-2 focus:ring-[--accent-gold] focus:border-[--accent-gold]"
                               placeholder={t('placeholderName')} />
                        <div className="flex flex-wrap justify-center gap-2 mt-3">
                            {data.suggestedNames.map((name, index) => (
                                <button key={index} onClick={() => setCustomization(p => ({...p, name: name[language]}))}
                                    className="text-xs border border-[--border-color] text-[--text-secondary] px-3 py-1 rounded-full hover:border-[--accent-gold] hover:text-[--text-primary] transition-colors">
                                    {name[language]}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="text-center pt-4">
            <button onClick={handleConfirm} className="bg-[--accent-gold] text-black font-bold text-lg py-3 px-12 rounded-full hover:bg-[--accent-gold-hover] transition-all transform hover:scale-105 shadow-lg disabled:bg-gray-600 disabled:cursor-wait disabled:scale-100 disabled:text-gray-400">
                {t('confirmOrder')}
            </button>
        </div>
    </div>
  );
};