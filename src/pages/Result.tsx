import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Stethoscope, FileText, ArrowRight, CheckCircle, Info, ShieldAlert } from 'lucide-react';
import { Disclaimer } from '../components/Disclaimer';
import { VoiceButton } from '../components/VoiceButton';
import { SkinReport } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export const Result: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [report, setReport] = useState<SkinReport | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('current_screening_report');
    if (raw) {
      try {
        setReport(JSON.parse(raw));
      } catch (err) {
        console.error('Failed to parse current screening report', err);
      }
    }
  }, []);

  if (!report) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
        <h3 className="text-xl font-bold text-slate-700">No active screening result found</h3>
        <button
          onClick={() => navigate('/scan')}
          className="py-3 px-6 bg-teal-600 text-white font-bold rounded-2xl shadow-md"
        >
          Start New Scan
        </button>
      </div>
    );
  }

  const resultSpeechText = `${t('resultTitle')}. ${t('preliminaryScreening')}. ${t('possibleIndication')} ${report.conditionName}. ${t('confidence')} ${report.confidenceScore}. ${t('whatItMeans')}: ${report.explanation}. ${t('recommendedNextStep')}: ${report.recommendation}.`;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Title & Badges */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-100 text-cyan-950 border border-cyan-300 rounded-full text-xs font-black">
              <Info className="w-4 h-4 text-cyan-700" />
              <span>{t('preliminaryScreening')}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-950 border border-amber-300 rounded-full text-xs font-black">
              <span>{t('demoBadge')}</span>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black">
            {t('resultTitle')}
          </h2>
        </div>
        <VoiceButton textToSpeak={resultSpeechText} variant="secondary" size="md" label={t('listenToResult')} className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* Mandatory Non-Diagnosis Warning Banner */}
      <div className="bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border-3 border-amber-400 p-5 rounded-2xl flex items-center gap-3 text-amber-950 text-sm font-extrabold shadow-md">
        <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0" />
        <p className="leading-relaxed">
          {t('resultDisclaimer')}
        </p>
      </div>

      {/* MAIN RESULT CARD */}
      <div className="bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40 p-6 sm:p-8 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-6">
        
        {/* Condition & Confidence Header */}
        <div className="p-6 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white rounded-2xl shadow-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black text-pink-200 uppercase tracking-wider">
              {t('possibleIndication')}
            </span>
            <span className="px-3.5 py-1 bg-white text-rose-900 rounded-full text-xs font-black shadow-md">
              {t('confidence')} {report.confidenceScore}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black">
            {report.conditionName}
          </h3>
        </div>

        {/* What this means */}
        <div className="space-y-2">
          <h4 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Info className="w-5 h-5 text-indigo-600" />
            <span>{t('whatItMeans')}</span>
          </h4>
          <p className="text-base text-indigo-950 leading-relaxed font-bold bg-gradient-to-br from-indigo-50 to-blue-50 p-4 rounded-2xl border-2 border-indigo-300 shadow-xs">
            {report.explanation}
          </p>
        </div>

        {/* Recommended next step */}
        <div className="space-y-2">
          <h4 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>{t('recommendedNextStep')}</span>
          </h4>
          <p className="text-base text-emerald-950 font-extrabold bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-2xl border-2 border-emerald-400 leading-relaxed shadow-xs">
            {report.recommendation}
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-2 border-purple-200">
          <button
            type="button"
            onClick={() => navigate('/healthcare')}
            className="py-4 px-6 bg-gradient-to-r from-pink-600 via-purple-600 via-indigo-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-3 touch-target-lg"
          >
            <Stethoscope className="w-6 h-6" />
            <span>👨‍⚕️ {t('consultDoctor')}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/reports/${report.id}`)}
            className="py-4 px-6 bg-white border-3 border-purple-500 hover:bg-purple-50 text-purple-950 font-black text-lg rounded-2xl shadow-md flex items-center justify-center gap-3 touch-target-lg"
          >
            <FileText className="w-6 h-6 text-purple-600" />
            <span>📄 {t('viewReport')}</span>
          </button>
        </div>
      </div>

      {/* GUIDANCE QUICK LINK */}
      <div
        onClick={() => navigate('/guidance')}
        className="cursor-pointer bg-gradient-to-r from-purple-100 via-pink-100 to-amber-100 border-3 border-purple-300 hover:border-pink-500 p-5 rounded-3xl flex items-center justify-between group shadow-md"
      >
        <div>
          <h4 className="text-lg font-black text-slate-900 group-hover:text-purple-800">
            💡 Read Home Care Guidance & Tips
          </h4>
          <p className="text-xs sm:text-sm text-purple-900 font-bold">
            Learn basic care rules and when to seek immediate medical help.
          </p>
        </div>
        <ArrowRight className="w-6 h-6 text-purple-700 group-hover:translate-x-1 transition-transform shrink-0" />
      </div>

      {/* MEDICAL DISCLAIMER BOX */}
      <Disclaimer />
    </div>
  );
};
