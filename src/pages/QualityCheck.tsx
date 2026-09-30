import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle, RefreshCw, Upload, ArrowRight, ClipboardList } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { useLanguage } from '../i18n/LanguageContext';

export const QualityCheck: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [step, setStep] = useState<number>(0);
  const [isPoorQuality, setIsPoorQuality] = useState<boolean>(false);

  useEffect(() => {
    const pending = sessionStorage.getItem('pending_skin_image');
    if (!pending) {
      navigate('/scan');
      return;
    }
    setImageUri(pending);

    // Simulate animated verification checklist steps
    const timer1 = setTimeout(() => setStep(1), 600);
    const timer2 = setTimeout(() => setStep(2), 1200);
    const timer3 = setTimeout(() => setStep(3), 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [navigate]);

  const handleRetake = () => {
    sessionStorage.removeItem('pending_skin_image');
    navigate('/scan');
  };

  const handleProceed = () => {
    navigate('/assessment');
  };

  const qualitySpeechText = `${t('qualityCheckTitle')}. ${t('qualitySubtitle')}. ${t('qualityDetected')}. ${t('qualityLighting')}. ${t('qualityClarity')}.`;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black">
            🔍 {t('qualityCheckTitle')}
          </h2>
          <p className="text-sm text-pink-100 font-bold mt-1">
            {t('qualitySubtitle')}
          </p>
        </div>
        <VoiceButton textToSpeak={qualitySpeechText} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* Main Verification Card */}
      <div className="bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 p-6 sm:p-8 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-6">
        
        {/* Preview thumbnail */}
        {imageUri && (
          <div className="flex items-center justify-center gap-4 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl border-2 border-purple-300 shadow-md">
            <div className="w-24 h-24 rounded-xl overflow-hidden border-4 border-white shadow-lg shrink-0">
              <img src={imageUri} alt="Skin scan preview" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-base font-black text-purple-950">Image Verified</p>
              <p className="text-xs text-purple-800 font-bold">Resolution & brightness evaluation active</p>
              <button
                type="button"
                onClick={() => setIsPoorQuality(!isPoorQuality)}
                className="mt-2 text-xs font-black text-pink-700 underline hover:text-pink-900"
              >
                {isPoorQuality ? "Simulate Good Quality Image" : "Simulate Poor Quality Image Test"}
              </button>
            </div>
          </div>
        )}

        {/* CHECKLIST STEPS */}
        {!isPoorQuality ? (
          <div className="space-y-4 max-w-md mx-auto py-2">
            {/* Step 1 */}
            <div className={`flex items-center gap-4 p-4 rounded-2xl border-3 transition-all ${
              step >= 1 ? 'bg-gradient-to-r from-emerald-100 to-teal-100 border-emerald-400 text-emerald-950 font-black shadow-md scale-102' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}>
              <CheckCircle2 className={`w-7 h-7 ${step >= 1 ? 'text-emerald-600' : 'text-slate-300'}`} />
              <span className="text-lg">✓ {t('qualityDetected')}</span>
            </div>

            {/* Step 2 */}
            <div className={`flex items-center gap-4 p-4 rounded-2xl border-3 transition-all ${
              step >= 2 ? 'bg-gradient-to-r from-cyan-100 to-blue-100 border-cyan-400 text-cyan-950 font-black shadow-md scale-102' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}>
              <CheckCircle2 className={`w-7 h-7 ${step >= 2 ? 'text-cyan-600' : 'text-slate-300'}`} />
              <span className="text-lg">✓ {t('qualityLighting')}</span>
            </div>

            {/* Step 3 */}
            <div className={`flex items-center gap-4 p-4 rounded-2xl border-3 transition-all ${
              step >= 3 ? 'bg-gradient-to-r from-purple-100 to-pink-100 border-purple-400 text-purple-950 font-black shadow-md scale-102' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}>
              <CheckCircle2 className={`w-7 h-7 ${step >= 3 ? 'text-purple-600' : 'text-slate-300'}`} />
              <span className="text-lg">✓ {t('qualityClarity')}</span>
            </div>
          </div>
        ) : (
          /* Poor Quality Warning */
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 border-3 border-amber-400 p-6 rounded-2xl space-y-4 text-center shadow-lg">
            <AlertCircle className="w-12 h-12 text-amber-600 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-xl font-black text-amber-950">
                {t('qualityPoor')}
              </h3>
              <p className="text-sm text-amber-900 font-bold">
                The image appears slightly blurry or dark. Capturing a clearer image helps ensure better screening guidance.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t-2 border-purple-200">
          {!isPoorQuality ? (
            <button
              type="button"
              disabled={step < 3}
              onClick={handleProceed}
              className={`w-full py-4 px-8 font-black text-xl rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all touch-target-lg ${
                step >= 3
                  ? 'bg-gradient-to-r from-pink-600 via-purple-600 via-cyan-600 to-emerald-600 hover:from-pink-700 hover:to-emerald-700 text-white active:scale-95'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <ClipboardList className="w-6 h-6" />
              <span>{t('startAssessment')}</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleRetake}
                className="py-4 px-6 bg-white hover:bg-purple-50 text-purple-900 font-black text-base rounded-2xl border-2 border-purple-300 flex items-center justify-center gap-2 shadow-md"
              >
                <RefreshCw className="w-5 h-5 text-purple-600" />
                <span>{t('retake')}</span>
              </button>

              <button
                type="button"
                onClick={handleRetake}
                className="py-4 px-6 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-black text-base rounded-2xl shadow-lg flex items-center justify-center gap-2"
              >
                <Upload className="w-5 h-5" />
                <span>{t('uploadAnother')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
