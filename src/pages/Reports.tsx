import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Calendar, CheckCircle2, ArrowRight, Plus, Camera, Sparkles } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { getSavedReports } from '../services/mockSkinScreening';
import { SkinReport } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export const Reports: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [reports, setReports] = useState<SkinReport[]>([]);

  useEffect(() => {
    setReports(getSavedReports());
  }, []);

  const reportsSpeechText = `${t('reportsTitle')}. ${t('reportsSubtitle')}. ${reports.length} ${t('reportsTitle')} stored locally.`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <span>📋 {t('reportsTitle')}</span>
          </h2>
          <p className="text-sm text-pink-100 font-bold mt-1">
            {t('reportsSubtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <VoiceButton textToSpeak={reportsSpeechText} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
          <button
            onClick={() => navigate('/scan')}
            className="py-2.5 px-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-sm rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Scan</span>
          </button>
        </div>
      </div>

      {/* REPORTS LIST */}
      {reports.length === 0 ? (
        <div className="bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 p-12 rounded-3xl border-3 border-purple-200 text-center space-y-4 shadow-xl">
          <FileText className="w-16 h-16 text-purple-400 mx-auto animate-bounce" />
          <h3 className="text-xl font-black text-purple-950">{t('noReports')}</h3>
          <button
            onClick={() => navigate('/scan')}
            className="py-4 px-8 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-2 mx-auto"
          >
            <Camera className="w-6 h-6" />
            <span>📷 {t('scanSkin')}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((rep) => (
            <div
              key={rep.id}
              onClick={() => navigate(`/reports/${rep.id}`)}
              className="cursor-pointer bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40 p-6 rounded-3xl border-3 border-purple-200 hover:border-pink-400 shadow-lg hover:shadow-xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 border-2 border-pink-300 shrink-0 shadow-md">
                  <img src={rep.imageUrl} alt={rep.conditionName} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-purple-950 bg-gradient-to-r from-purple-100 to-pink-100 px-3 py-0.5 rounded-full border border-purple-300">
                      {rep.id}
                    </span>
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-600" />
                      {rep.date}
                    </span>
                    <span className="text-xs font-black text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1 shadow-xs">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {t('completed')}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 group-hover:text-purple-700 transition-colors">
                    {rep.conditionName}
                  </h3>

                  <p className="text-xs text-purple-900 line-clamp-1 font-bold">
                    {rep.explanation}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-purple-100">
                <button
                  type="button"
                  className="py-2.5 px-5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:from-purple-700 group-hover:to-pink-700 text-white font-black text-sm rounded-xl transition-all flex items-center gap-2 shadow-md"
                >
                  <span>{t('viewReport')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
