import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Heart, Sparkles, UserCheck, Camera, Stethoscope, Lock, LogIn } from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { VoiceButton } from '../components/VoiceButton';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      navigate('/home');
    } else {
      navigate('/login');
    }
  };

  const welcomeSpeechText = `${t('welcomeTitle')}. ${t('smartTagline')}. ${t('welcomeHeroDesc')}.`;

  return (
    <div className="min-h-[85vh] flex flex-col justify-between p-4 sm:p-6 max-w-5xl mx-auto space-y-8">
      
      {/* HERO SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        
        {/* Left Column: Text & Actions */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white text-xs sm:text-sm font-black shadow-md">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>AI-Powered Accessible Healthcare Platform</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              SkinCare <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 via-cyan-500 to-emerald-500">AI</span>
            </h1>
            <h2 className="text-xl sm:text-3xl font-black text-purple-900 leading-snug">
              {t('smartTagline')}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-bold max-w-xl mx-auto lg:mx-0">
              {t('welcomeHeroDesc')}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              type="button"
              onClick={handleGetStarted}
              className="w-full sm:w-auto py-4 px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 hover:from-purple-700 hover:to-rose-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-pink-500/30 flex items-center justify-center gap-3 transition-transform active:scale-95 touch-target-lg"
            >
              <span>{t('getStarted')}</span>
              <ArrowRight className="w-6 h-6" />
            </button>

            {!user && (
              <Link
                to="/login"
                className="w-full sm:w-auto py-4 px-8 bg-white border-3 border-purple-500 hover:bg-purple-50 text-purple-900 font-extrabold text-xl rounded-2xl shadow-md flex items-center justify-center gap-3 transition-transform touch-target-lg"
              >
                <LogIn className="w-6 h-6 text-purple-600" />
                <span>{t('login')}</span>
              </Link>
            )}

            <VoiceButton
              textToSpeak={welcomeSpeechText}
              variant="secondary"
              size="lg"
            />
          </div>

          {/* Key Audience Features */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-purple-200">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-3.5 rounded-2xl border-2 border-amber-300 text-center shadow-sm hover:scale-105 transition-transform">
              <span className="text-2xl block mb-1">👵</span>
              <span className="text-xs font-black text-amber-950">Elderly Friendly</span>
            </div>
            <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-3.5 rounded-2xl border-2 border-emerald-300 text-center shadow-sm hover:scale-105 transition-transform">
              <span className="text-2xl block mb-1">🏡</span>
              <span className="text-xs font-black text-emerald-950">Rural Access</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-100 to-blue-100 p-3.5 rounded-2xl border-2 border-cyan-300 text-center shadow-sm hover:scale-105 transition-transform">
              <span className="text-2xl block mb-1">🗣️</span>
              <span className="text-xs font-black text-cyan-950">Voice Assistant</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Healthcare Graphic Cards */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-sm">
            {/* Background Blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 via-pink-500 via-amber-400 to-emerald-400 rounded-3xl blur-2xl opacity-60 scale-105 animate-pulse"></div>
            
            {/* Card Stack Illustration */}
            <div className="relative bg-white border-3 border-purple-300 rounded-3xl p-6 shadow-2xl space-y-5">
              
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-purple-50 border-2 border-pink-300 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80"
                  alt="Dermatology and skin health screening"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-gradient-to-r from-purple-900 to-pink-900 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-pink-400" />
                  <span>Instant Photo Screening</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl border border-cyan-300 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-cyan-800 shrink-0" />
                  <span className="text-xs font-black text-cyan-950">Doctor Support</span>
                </div>
                <div className="p-3 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl border border-pink-300 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-pink-800 shrink-0" />
                  <span className="text-xs font-black text-pink-950">Safe & Private</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LANGUAGE SELECTION CARD */}
      <div className="w-full max-w-2xl mx-auto bg-white/95 backdrop-blur-md p-6 rounded-3xl border-3 border-purple-300 shadow-xl">
        <LanguageSelector variant="full" />
      </div>

      {/* MANDATORY DISCLAIMER */}
      <div className="text-center text-xs text-purple-900 max-w-xl mx-auto pt-2 border-t-2 border-purple-200">
        <p className="font-bold">
          🔒 {t('disclaimerText')}
        </p>
      </div>
    </div>
  );
};
