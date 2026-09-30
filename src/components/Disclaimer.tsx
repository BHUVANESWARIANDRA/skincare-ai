import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface DisclaimerProps {
  compact?: boolean;
  className?: string;
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ compact = false, className = '' }) => {
  const { t } = useLanguage();

  if (compact) {
    return (
      <div className={`bg-gradient-to-r from-amber-100 to-orange-100 border-l-4 border-amber-500 p-4 rounded-xl flex items-start gap-3 shadow-sm ${className}`}>
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-950 leading-relaxed font-black">
          {t('disclaimerText')}
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border-3 border-amber-400 p-5 rounded-3xl shadow-md ${className}`}>
      <div className="flex items-start gap-3">
        <div className="p-3 bg-gradient-to-tr from-amber-500 to-orange-600 text-white rounded-2xl shrink-0 shadow-md">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-base font-black text-amber-950 uppercase tracking-wide">
              {t('disclaimerTitle')}
            </h4>
            <span className="text-xs font-black px-3 py-0.5 bg-amber-500 text-white rounded-full shadow-xs">
              Screening Only
            </span>
          </div>
          <p className="text-sm text-amber-950 leading-relaxed font-extrabold">
            {t('disclaimerText')}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-800 font-black bg-white/80 px-3 py-1 rounded-full border border-emerald-300 inline-flex shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Designed for initial rural & elderly patient guidance</span>
          </div>
        </div>
      </div>
    </div>
  );
};
