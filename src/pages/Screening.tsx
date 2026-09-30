import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { mockSkinScreening } from '../services/mockSkinScreening';
import { useLanguage } from '../i18n/LanguageContext';
import { SkinAssessment } from '../types';

export const Screening: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [progressPercent, setProgressPercent] = useState<number>(15);

  useEffect(() => {
    const pendingImage = sessionStorage.getItem('pending_skin_image') || '';
    const pendingAssessmentRaw = sessionStorage.getItem('pending_skin_assessment');
    let assessment: SkinAssessment | undefined;

    if (pendingAssessmentRaw) {
      try {
        assessment = JSON.parse(pendingAssessmentRaw);
      } catch (err) {
        console.error('Failed to parse assessment questionnaire data', err);
      }
    }

    // Step animations
    const timer1 = setTimeout(() => {
      setCurrentStepIndex(1);
      setProgressPercent(45);
    }, 800);

    const timer2 = setTimeout(() => {
      setCurrentStepIndex(2);
      setProgressPercent(75);
    }, 1600);

    const timer3 = setTimeout(() => {
      setCurrentStepIndex(3);
      setProgressPercent(100);
    }, 2400);

    // Call mock AI screening service
    mockSkinScreening(pendingImage, assessment).then((report) => {
      sessionStorage.setItem('current_screening_report', JSON.stringify(report));
      setTimeout(() => {
        navigate('/result');
      }, 2800);
    }).catch(err => {
      console.error('Screening error', err);
      navigate('/result');
    });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [navigate]);

  const steps = [
    { label: t('step1'), status: currentStepIndex > 0 ? 'done' : currentStepIndex === 0 ? 'active' : 'pending' },
    { label: t('step2'), status: currentStepIndex > 1 ? 'done' : currentStepIndex === 1 ? 'active' : 'pending' },
    { label: t('step3'), status: currentStepIndex > 2 ? 'done' : currentStepIndex === 2 ? 'active' : 'pending' },
    { label: t('step4'), status: currentStepIndex >= 3 ? 'done' : 'pending' },
  ];

  return (
    <div className="max-w-xl mx-auto py-8 px-4 space-y-6 text-center">
      {/* Demo Badge */}
      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 text-white text-xs font-black shadow-md">
        <Sparkles className="w-4 h-4 text-amber-200 animate-spin" />
        <span>PROTOTYPE / DEMO MODE</span>
      </div>

      {/* Main Container */}
      <div className="bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 p-8 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-8">
        
        {/* Animated AI Brain Icon */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 animate-ping opacity-40"></div>
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500 via-purple-600 via-cyan-500 to-emerald-400 text-white flex items-center justify-center shadow-2xl shadow-purple-500/40">
            <Bot className="w-12 h-12" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900">
            🤖 {t('screeningTitle')}
          </h2>
          <p className="text-base text-purple-900 font-bold">
            {t('screeningAnalyzing')}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full bg-white rounded-full h-4 overflow-hidden border-2 border-purple-200 p-0.5 shadow-sm">
            <div
              className="bg-gradient-to-r from-pink-500 via-purple-500 via-cyan-500 via-amber-500 to-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <span className="text-xs font-black text-purple-950 tracking-wider">
            {progressPercent}% PROCESSED
          </span>
        </div>

        {/* STEPS LIST */}
        <div className="space-y-3 text-left max-w-sm mx-auto pt-2">
          {steps.map((st, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all ${
                st.status === 'done'
                  ? 'bg-gradient-to-r from-emerald-100 to-teal-100 border-emerald-400 text-emerald-950 font-black shadow-sm'
                  : st.status === 'active'
                  ? 'bg-gradient-to-r from-cyan-100 to-blue-100 border-cyan-400 text-cyan-950 font-black shadow-md ring-2 ring-cyan-300'
                  : 'bg-white/80 border-slate-200 text-slate-400 font-bold'
              }`}
            >
              <span className="text-base">{st.label}</span>
              {st.status === 'done' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {st.status === 'active' && <Loader2 className="w-5 h-5 text-cyan-600 animate-spin" />}
              {st.status === 'pending' && <span className="text-xs text-slate-400 font-bold">Wait</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
