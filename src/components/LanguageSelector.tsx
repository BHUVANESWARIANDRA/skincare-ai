import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../types';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  variant?: 'compact' | 'full';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'compact' }) => {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  ];

  if (variant === 'full') {
    return (
      <div className="w-full max-w-md mx-auto">
        <label className="block text-purple-950 text-lg font-black mb-3 text-center flex items-center justify-center gap-2">
          <Globe className="w-6 h-6 text-purple-600 animate-pulse" />
          <span>Select Your Language / మీ భాషను ఎంచుకోండి / भाषा चुनें</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {languages.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                aria-pressed={isSelected}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-3 text-center transition-all touch-target-lg ${
                  isSelected
                    ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black shadow-lg scale-105'
                    : 'border-purple-200 bg-white text-slate-800 hover:border-purple-400 hover:bg-purple-50 font-bold'
                }`}
              >
                <span className="text-xl font-black">{lang.nativeName}</span>
                <span className={`text-xs font-bold ${isSelected ? 'text-pink-100' : 'text-purple-700'}`}>{lang.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative inline-block">
      <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md p-1 rounded-full border-2 border-purple-200 shadow-sm">
        {languages.map((lang) => {
          const isSelected = language === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              aria-label={`Switch language to ${lang.name}`}
              className={`px-3 py-1.5 rounded-full text-xs font-black transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md scale-102'
                  : 'text-purple-900 hover:text-purple-950 hover:bg-purple-100'
              }`}
            >
              {lang.nativeName}
            </button>
          );
        })}
      </div>
    </div>
  );
};
