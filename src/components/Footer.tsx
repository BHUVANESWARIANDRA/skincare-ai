import React from 'react';
import { Heart, Shield } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white/90 backdrop-blur-md border-t-2 border-purple-200 mt-12 text-center text-slate-700 no-print pb-24 md:pb-8 relative">
      {/* Top Rainbow Accent Bar */}
      <div className="rainbow-gradient-bar h-1.5 w-full"></div>

      <div className="max-w-4xl mx-auto py-8 px-4 space-y-3">
        <div className="flex items-center justify-center gap-2 text-purple-950 font-black text-base">
          <Shield className="w-5 h-5 text-purple-600" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-700 via-pink-600 to-cyan-600">{t('appName')} — Accessible Healthcare Screening</span>
        </div>
        <p className="text-xs text-purple-900 max-w-xl mx-auto leading-relaxed font-bold">
          {t('disclaimerText')}
        </p>
        <div className="pt-2 text-xs text-purple-800 font-bold flex items-center justify-center gap-1">
          <span>Made for rural and elderly healthcare guidance</span>
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500 inline animate-pulse" />
        </div>
      </div>
    </footer>
  );
};
