import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, FileText, Stethoscope, Volume2, ArrowRight, Sparkles, HeartHandshake, User } from 'lucide-react';
import { Disclaimer } from '../components/Disclaimer';
import { VoiceButton } from '../components/VoiceButton';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();

  const greetingName = user?.fullName || 'Community Member';
  const homeSpeechText = `${t('homeGreeting')}, ${greetingName}. ${t('homeHelpQuestion')}. ${t('scanSkin')}: ${t('scanSkinDesc')}. ${t('myReports')}: ${t('myReportsDesc')}. ${t('findHealthcare')}: ${t('findHealthcareDesc')}.`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Greeting Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-48 h-48 bg-amber-400/20 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 bg-white/25 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Community Patient Portal</span>
            </span>
            <VoiceButton textToSpeak={homeSpeechText} variant="icon" className="bg-white/20 text-white hover:bg-white/30" />
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {t('homeGreeting')}, {greetingName}!
            </h2>
            <p className="text-lg sm:text-xl text-pink-100 font-bold">
              "{t('homeHelpQuestion')}"
            </p>
          </div>
        </div>
      </div>

      {/* 1. PRIMARY CARD: SCAN YOUR SKIN */}
      <div
        onClick={() => navigate('/scan')}
        className="cursor-pointer group bg-gradient-to-br from-white via-pink-50/70 to-purple-50 border-4 border-pink-500 hover:border-purple-600 p-6 sm:p-8 rounded-3xl shadow-2xl hover:shadow-pink-500/30 transition-all transform hover:-translate-y-1 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-black text-xs uppercase px-4 py-1.5 rounded-bl-2xl shadow-md">
          RECOMMENDED MAIN ACTION
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-xl shadow-pink-500/30 group-hover:scale-110 transition-transform shrink-0">
            <Camera className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>

          <div className="flex-1 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-purple-700 transition-colors">
              📷 1. {t('scanSkin')}
            </h3>
            <p className="text-base sm:text-lg text-slate-700 font-bold leading-relaxed">
              {t('scanSkinDesc')}
            </p>
            <div className="pt-2 flex items-center justify-center sm:justify-start">
              <span className="inline-flex items-center gap-2 py-3.5 px-7 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white font-black text-lg rounded-2xl shadow-xl group-hover:from-pink-700 group-hover:to-indigo-700 transition-colors">
                <span>Start Camera / Upload</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 SECONDARY LARGE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* 2. My Reports */}
        <div
          onClick={() => navigate('/reports')}
          className="cursor-pointer bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-3xl border-3 border-cyan-400 hover:border-cyan-600 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between group touch-target-lg"
        >
          <div className="space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <FileText className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 group-hover:text-cyan-800">
              📋 2. {t('myReports')}
            </h4>
            <p className="text-sm text-slate-700 font-bold leading-normal">
              {t('myReportsDesc')}
            </p>
          </div>
          <div className="pt-4 flex items-center text-cyan-800 font-black text-sm">
            <span>View Reports</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 3. Healthcare Support */}
        <div
          onClick={() => navigate('/healthcare')}
          className="cursor-pointer bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-3xl border-3 border-emerald-400 hover:border-emerald-600 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between group touch-target-lg"
        >
          <div className="space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Stethoscope className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 group-hover:text-emerald-800">
              👨‍⚕️ 3. {t('findHealthcare')}
            </h4>
            <p className="text-sm text-slate-700 font-bold leading-normal">
              {t('findHealthcareDesc')}
            </p>
          </div>
          <div className="pt-4 flex items-center text-emerald-800 font-black text-sm">
            <span>Find Hospitals</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* 4. Voice Assistant */}
        <div
          onClick={() => {
            const el = document.getElementById('home-disclaimer-card');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="cursor-pointer bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-3xl border-3 border-amber-400 hover:border-amber-600 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between group touch-target-lg"
        >
          <div className="space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Volume2 className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-black text-slate-900 group-hover:text-amber-800">
              🔊 4. {t('voiceAssistant')}
            </h4>
            <p className="text-sm text-slate-700 font-bold leading-normal">
              {t('voiceAssistantDesc')}
            </p>
          </div>
          <div className="pt-4 flex items-center text-amber-800 font-black text-sm">
            <span>Listen Guidance</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Guidance Quick Banner */}
      <div
        onClick={() => navigate('/guidance')}
        className="cursor-pointer bg-gradient-to-r from-purple-100 via-pink-100 to-rose-100 border-3 border-purple-300 hover:border-pink-500 p-5 rounded-3xl flex items-center justify-between group shadow-md"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-tr from-purple-600 to-pink-600 text-white rounded-2xl shadow-md">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-black text-slate-900 group-hover:text-purple-800">
              {t('guidanceTitle')} & Care Tips
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 font-bold">
              Read home care precautions and medical warning signs.
            </p>
          </div>
        </div>
        <ArrowRight className="w-6 h-6 text-purple-700 group-hover:translate-x-1 transition-transform shrink-0" />
      </div>

      {/* Safety Notice Card */}
      <Disclaimer id="home-disclaimer-card" />
    </div>
  );
};
