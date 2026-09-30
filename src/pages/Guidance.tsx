import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartHandshake, AlertTriangle, ShieldCheck, Stethoscope, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { useLanguage } from '../i18n/LanguageContext';

export const Guidance: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const guidanceSpeechText = `${t('guidanceTitle')}. ${t('basicCare')}: ${t('basicCare1')}, ${t('basicCare2')}, ${t('basicCare3')}. ${t('whenSeekHelp')}: ${t('whenSeekHelp1')}, ${t('whenSeekHelp2')}, ${t('whenSeekHelp3')}.`;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <span>💡 {t('guidanceTitle')}</span>
          </h2>
          <p className="text-sm text-pink-100 font-bold mt-1">
            {t('guidanceSubtitle')}
          </p>
        </div>
        <VoiceButton textToSpeak={guidanceSpeechText} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* SECTION 1: BASIC HOME CARE */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-6 sm:p-8 rounded-3xl border-3 border-teal-400 shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b-2 border-teal-200">
          <div className="p-3 bg-gradient-to-tr from-emerald-500 to-teal-600 text-white rounded-2xl shadow-md">
            <HeartHandshake className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-black text-teal-950">
              {t('basicCare')}
            </h3>
            <p className="text-xs text-teal-800 font-bold">
              General supportive precautions
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-teal-300 shadow-xs">
            <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-base text-slate-900 font-bold leading-relaxed">
              {t('basicCare1')}
            </p>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-teal-300 shadow-xs">
            <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-base text-slate-900 font-bold leading-relaxed">
              {t('basicCare2')}
            </p>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-teal-300 shadow-xs">
            <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-base text-slate-900 font-bold leading-relaxed">
              {t('basicCare3')}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: WHEN TO SEEK PROFESSIONAL HELP */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 sm:p-8 rounded-3xl border-3 border-amber-400 shadow-xl space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b-2 border-amber-200">
          <div className="p-3 bg-gradient-to-tr from-amber-500 to-orange-600 text-white rounded-2xl shadow-md">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-black text-amber-950">
              {t('whenSeekHelp')}
            </h3>
            <p className="text-xs text-amber-900 font-bold">
              Important warning signs requiring doctor consultation
            </p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-amber-300 shadow-xs">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-base text-amber-950 font-bold leading-relaxed">
              {t('whenSeekHelp1')}
            </p>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-amber-300 shadow-xs">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-base text-amber-950 font-bold leading-relaxed">
              {t('whenSeekHelp2')}
            </p>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white/90 rounded-2xl border-2 border-amber-300 shadow-xs">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-base text-amber-950 font-bold leading-relaxed">
              {t('whenSeekHelp3')}
            </p>
          </div>
        </div>
      </div>

      {/* CALL TO ACTION BUTTON */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => navigate('/healthcare')}
          className="w-full py-4 px-8 bg-gradient-to-r from-pink-600 via-purple-600 to-emerald-600 hover:from-pink-700 hover:to-emerald-700 text-white font-black text-xl rounded-2xl shadow-xl flex items-center justify-center gap-3 touch-target-lg"
        >
          <Stethoscope className="w-7 h-7" />
          <span>👨‍⚕️ {t('findProfessional')}</span>
        </button>
      </div>
    </div>
  );
};
