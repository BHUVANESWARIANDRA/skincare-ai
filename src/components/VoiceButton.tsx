import React, { useState, useEffect } from 'react';
import { Volume2, Square } from 'lucide-react';
import { speechService } from '../services/speechService';
import { useLanguage } from '../i18n/LanguageContext';

interface VoiceButtonProps {
  textToSpeak?: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'md' | 'lg';
  className?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  textToSpeak,
  label,
  variant = 'secondary',
  size = 'md',
  className = '',
}) => {
  const { language, t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const unsubscribe = speechService.subscribe((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsubscribe();
  }, []);

  const handleToggleSpeech = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      speechService.stop();
    } else {
      const content = textToSpeak || document.getElementById('main-content')?.innerText || t('welcomeTagline');
      speechService.speak(content, language);
    }
  };

  const buttonText = label || (isSpeaking ? t('stopSpeech') : t('readAloud'));

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleToggleSpeech}
        title={buttonText}
        aria-label={buttonText}
        className={`p-3 rounded-full transition-all flex items-center justify-center ${
          isSpeaking
            ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white animate-pulse shadow-lg ring-4 ring-pink-300'
            : 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-950 hover:from-purple-200 hover:to-pink-200 border border-purple-300 shadow-xs'
        } ${className}`}
      >
        {isSpeaking ? <Square className="w-5 h-5 fill-current" /> : <Volume2 className="w-6 h-6 text-purple-700" />}
      </button>
    );
  }

  const baseStyle =
    variant === 'primary'
      ? isSpeaking
        ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white shadow-xl ring-4 ring-pink-300 font-black'
        : 'bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-700 hover:to-rose-700 text-white shadow-xl font-black'
      : isSpeaking
      ? 'bg-gradient-to-r from-amber-100 to-orange-100 border-3 border-amber-400 text-amber-950 font-black shadow-md'
      : 'bg-white border-3 border-purple-500 text-purple-950 hover:bg-purple-50 font-black shadow-md';

  const sizeStyle = size === 'lg' ? 'py-3.5 px-6 text-lg font-bold rounded-2xl' : 'py-2.5 px-4 text-base font-semibold rounded-xl';

  return (
    <button
      type="button"
      onClick={handleToggleSpeech}
      aria-label={buttonText}
      className={`flex items-center justify-center gap-2.5 transition-all touch-target-lg shadow-sm ${baseStyle} ${sizeStyle} ${className}`}
    >
      {isSpeaking ? (
        <>
          <Square className="w-5 h-5 fill-current animate-bounce" />
          <span>{buttonText}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-5 h-5 text-current" />
          <span>{buttonText}</span>
        </>
      )}
    </button>
  );
};
