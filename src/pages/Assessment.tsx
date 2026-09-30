import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, Sparkles, HelpCircle, AlertTriangle, RefreshCw, Check } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { SkinAssessment } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export const Assessment: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Questionnaire State
  const [ageGroup, setAgeGroup] = useState<string>('18–30');
  const [gender, setGender] = useState<string>('Prefer not to say');
  const [locations, setLocations] = useState<string[]>(['Arm']);
  const [duration, setDuration] = useState<string>('Less than 1 week');
  const [isChanging, setIsChanging] = useState<string>('Staying the same');
  const [symptoms, setSymptoms] = useState<string[]>(['Itching', 'Redness']);
  const [severity, setSeverity] = useState<'Mild' | 'Moderate' | 'Severe'>('Mild');
  const [painScale, setPainScale] = useState<number>(2);
  const [triggers, setTriggers] = useState<string[]>(['No known trigger']);
  const [experiencedBefore, setExperiencedBefore] = useState<string>('No');
  const [hasAllergies, setHasAllergies] = useState<string>('No');
  const [familyHistory, setFamilyHistory] = useState<string>('No');
  const [previousTreatment, setPreviousTreatment] = useState<string[]>(['Nothing']);

  // Warning Signs
  const [spreadingRapidly, setSpreadingRapidly] = useState<boolean>(false);
  const [severePain, setSeverePain] = useState<boolean>(false);
  const [significantSwelling, setSignificantSwelling] = useState<boolean>(false);
  const [heavyBleeding, setHeavyBleeding] = useState<boolean>(false);
  const [pusDischarge, setPusDischarge] = useState<boolean>(false);
  const [fever, setFever] = useState<boolean>(false);
  const [difficultyBreathing, setDifficultyBreathing] = useState<boolean>(false);
  const [faceSwelling, setFaceSwelling] = useState<boolean>(false);

  useEffect(() => {
    const pending = sessionStorage.getItem('pending_skin_image');
    if (!pending) {
      navigate('/scan');
      return;
    }
    setImageUri(pending);
  }, [navigate]);

  const toggleArrayItem = (arr: string[], setFn: (vals: string[]) => void, item: string) => {
    if (arr.includes(item)) {
      if (arr.length > 1) {
        setFn(arr.filter((i) => i !== item));
      }
    } else {
      setFn([...arr, item]);
    }
  };

  const hasUrgentWarning = fever || difficultyBreathing || faceSwelling || (spreadingRapidly && severePain);

  const getStepSpeechText = (): string => {
    switch (currentStep) {
      case 1:
        return "Step 1. Basic Information. What is your age group?";
      case 2:
        return "Step 2. Location of skin problem. Where is the skin problem located?";
      case 3:
        return "Step 3. Duration and Changes. When did it start and is it changing?";
      case 4:
        return "Step 4. Symptoms. Select all symptoms you are experiencing.";
      case 5:
        return "Step 5. Severity. How uncomfortable is the problem?";
      case 6:
        return "Step 6. Triggers. Have you recently experienced any of these exposures?";
      case 7:
        return "Step 7. Previous History. Have you experienced this before or have allergies?";
      case 8:
        return "Step 8. Previous Treatment. What have you already tried?";
      case 9:
        return "Step 9. Warning Signs. Please answer these safety questions.";
      case 10:
        return "Step 10. Review your information before AI screening.";
      default:
        return "Skin Assessment Questionnaire";
    }
  };

  const handleNext = () => {
    if (currentStep < 10) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Complete Questionnaire -> Save & Navigate to Screening
      const assessmentData: SkinAssessment = {
        ageGroup,
        gender,
        locations,
        duration,
        isChanging,
        symptoms,
        severity,
        painScale,
        triggers,
        history: {
          experiencedBefore,
          hasAllergies,
          familyHistory,
        },
        previousTreatment,
        warningSigns: {
          spreadingRapidly,
          severePain,
          significantSwelling,
          heavyBleeding,
          pusDischarge,
          fever,
          difficultyBreathing,
          faceSwelling,
        },
        hasUrgentWarning,
      };

      sessionStorage.setItem('pending_skin_assessment', JSON.stringify(assessmentData));
      navigate('/screening');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/scan');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase bg-white/25 px-3 py-1 rounded-full tracking-wider text-pink-100">
            {t('step')} {currentStep} {t('of')} 10
          </span>
          <h2 className="text-2xl sm:text-3xl font-black mt-1">
            📋 {t('assessmentTitle')}
          </h2>
        </div>
        <VoiceButton textToSpeak={getStepSpeechText()} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white/80 rounded-full h-4 overflow-hidden border-2 border-purple-200 p-0.5 shadow-sm">
        <div
          className="bg-gradient-to-r from-pink-500 via-purple-500 via-cyan-500 via-amber-500 to-emerald-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / 10) * 100}%` }}
        />
      </div>

      {/* QUESTIONNAIRE STEPS CONTAINER */}
      <div className="bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40 p-6 sm:p-8 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-6">
        
        {/* STEP 1: BASIC INFORMATION */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 1 — Basic Information</h3>
              <p className="text-sm text-purple-900 font-bold">Select your age group to contextualize screening.</p>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-black text-slate-800">Age Group</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Under 18', '18–30', '31–45', '46–60', 'Above 60'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAgeGroup(item)}
                    className={`py-4 px-4 rounded-2xl border-3 font-black text-base transition-all touch-target-lg ${
                      ageGroup === item
                        ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-102'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-400 hover:bg-purple-50 font-bold'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="block text-sm font-black text-slate-800">Gender (Optional)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Male', 'Female', 'Other', 'Prefer not to say'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGender(item)}
                    className={`py-3.5 px-3 rounded-2xl border-3 font-bold text-sm transition-all ${
                      gender === item
                        ? 'border-pink-600 bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md'
                        : 'border-purple-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: LOCATION OF SKIN PROBLEM */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 2 — Location of Skin Problem</h3>
              <p className="text-sm text-purple-900 font-bold">Where is the skin problem located? (Select all that apply)</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['Face', 'Scalp', 'Neck', 'Chest', 'Back', 'Arm', 'Hand', 'Leg', 'Foot', 'Other'].map((item) => {
                const isSelected = locations.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleArrayItem(locations, setLocations, item)}
                    className={`p-4 rounded-2xl border-3 text-left font-black text-base flex items-center justify-between transition-all touch-target-lg ${
                      isSelected
                        ? 'border-cyan-500 bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg scale-102'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <span>{item}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: WHEN DID IT START & CHANGE */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 3 — Duration & Changes</h3>
              <p className="text-sm text-purple-900 font-bold">How long have you had this skin problem?</p>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-black text-slate-800">When did it start?</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Today', '2–3 days ago', 'Less than 1 week', '1–2 weeks', 'More than 1 month', "I don't know"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setDuration(item)}
                    className={`p-3.5 rounded-2xl border-3 font-extrabold text-sm transition-all ${
                      duration === item
                        ? 'border-emerald-500 bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="block text-sm font-black text-slate-800">Is it changing?</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Getting better', 'Getting worse', 'Staying the same', 'Not sure'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setIsChanging(item)}
                    className={`p-3.5 rounded-2xl border-3 font-extrabold text-sm transition-all ${
                      isChanging === item
                        ? 'border-amber-500 bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md'
                        : 'border-purple-200 bg-white text-slate-700 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SYMPTOMS */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 4 — Symptoms</h3>
              <p className="text-sm text-purple-900 font-bold">Select all symptoms you are currently feeling.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                'Itching', 'Pain', 'Burning', 'Redness', 'Swelling', 'Dryness',
                'Scaling/flaking', 'Blisters', 'Pus/discharge', 'Bleeding',
                'Change in color', 'Change in size'
              ].map((item) => {
                const isSelected = symptoms.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleArrayItem(symptoms, setSymptoms, item)}
                    className={`p-4 rounded-2xl border-3 text-left font-black text-base flex items-center justify-between transition-all touch-target-lg ${
                      isSelected
                        ? 'border-pink-500 bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg scale-102'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <span>{item}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: SEVERITY & PAIN SCALE */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 5 — Severity & Pain Level</h3>
              <p className="text-sm text-purple-900 font-bold">How uncomfortable is the problem?</p>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-black text-slate-800">Overall Discomfort</label>
              <div className="grid grid-cols-3 gap-3">
                {(['Mild', 'Moderate', 'Severe'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSeverity(item)}
                    className={`py-5 px-4 rounded-2xl border-3 font-black text-lg text-center transition-all ${
                      severity === item
                        ? item === 'Severe'
                          ? 'border-rose-600 bg-gradient-to-r from-rose-600 to-red-700 text-white shadow-xl scale-105'
                          : item === 'Moderate'
                          ? 'border-amber-500 bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl scale-105'
                          : 'border-emerald-500 bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl scale-105'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Pain Scale */}
            <div className="space-y-3 pt-4 border-t-2 border-purple-200">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-black text-slate-800">Pain Scale (0 = No Pain, 10 = Severe Pain)</label>
                <span className="text-lg font-black text-white bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-1 rounded-full shadow-md">
                  Level {painScale}/10
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={painScale}
                onChange={(e) => setPainScale(parseInt(e.target.value))}
                className="w-full accent-pink-600 h-3 bg-purple-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* STEP 6: POSSIBLE TRIGGERS */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 6 — Possible Triggers</h3>
              <p className="text-sm text-purple-900 font-bold">Have you recently experienced any of the following? (Select all that apply)</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                'New soap', 'New cosmetic/cream', 'New medicine', 'Food exposure',
                'Insect bite', 'Sun exposure', 'Excessive sweating',
                'Contact with chemicals', 'No known trigger'
              ].map((item) => {
                const isSelected = triggers.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleArrayItem(triggers, setTriggers, item)}
                    className={`p-4 rounded-2xl border-3 text-left font-black text-sm flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-102'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <span>{item}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 7: PREVIOUS HISTORY */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 7 — Previous History</h3>
              <p className="text-sm text-purple-900 font-bold">Help us understand your medical history.</p>
            </div>

            {/* Question 1 */}
            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-800">Have you experienced this problem before?</label>
              <div className="grid grid-cols-3 gap-3">
                {['Yes', 'No', 'Not sure'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setExperiencedBefore(item)}
                    className={`py-3.5 px-3 rounded-2xl border-3 font-black text-sm ${
                      experiencedBefore === item ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md' : 'border-purple-200 bg-white text-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2 */}
            <div className="space-y-2 pt-2">
              <label className="block text-sm font-black text-slate-800">Do you have any known skin allergies?</label>
              <div className="grid grid-cols-3 gap-3">
                {['Yes', 'No', 'Not sure'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setHasAllergies(item)}
                    className={`py-3.5 px-3 rounded-2xl border-3 font-black text-sm ${
                      hasAllergies === item ? 'border-cyan-600 bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md' : 'border-purple-200 bg-white text-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3 */}
            <div className="space-y-2 pt-2">
              <label className="block text-sm font-black text-slate-800">Does anyone in your family have a similar skin condition?</label>
              <div className="grid grid-cols-3 gap-3">
                {['Yes', 'No', 'Not sure'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFamilyHistory(item)}
                    className={`py-3.5 px-3 rounded-2xl border-3 font-black text-sm ${
                      familyHistory === item ? 'border-emerald-600 bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md' : 'border-purple-200 bg-white text-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 8: PREVIOUS TREATMENT */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 8 — Previous Treatment</h3>
              <p className="text-sm text-purple-900 font-bold">What have you already tried for this skin problem?</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                'Nothing', 'Home remedy', 'Cream/ointment',
                'Medicine', 'Doctor consultation', 'Other'
              ].map((item) => {
                const isSelected = previousTreatment.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleArrayItem(previousTreatment, setPreviousTreatment, item)}
                    className={`p-4 rounded-2xl border-3 text-left font-black text-sm flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-purple-600 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-102'
                        : 'border-purple-200 bg-white text-slate-800 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <span>{item}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 9: WARNING SIGNS */}
        {currentStep === 9 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Step 9 — Safety & Warning Signs</h3>
              <p className="text-sm text-purple-900 font-bold">Please answer these safety questions carefully.</p>
            </div>

            <div className="space-y-3 max-w-xl mx-auto">
              {[
                { label: 'Is the problem spreading rapidly?', state: spreadingRapidly, setFn: setSpreadingRapidly },
                { label: 'Is there severe pain?', state: severePain, setFn: setSeverePain },
                { label: 'Is there significant swelling?', state: significantSwelling, setFn: setSignificantSwelling },
                { label: 'Is there heavy bleeding?', state: heavyBleeding, setFn: setHeavyBleeding },
                { label: 'Is there pus or discharge?', state: pusDischarge, setFn: setPusDischarge },
                { label: 'Do you have fever?', state: fever, setFn: setFever },
                { label: 'Do you have difficulty breathing?', state: difficultyBreathing, setFn: setDifficultyBreathing },
                { label: 'Do you have sudden swelling of the face or lips?', state: faceSwelling, setFn: setFaceSwelling },
              ].map((q, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 bg-white rounded-2xl border-2 border-purple-200 shadow-sm">
                  <span className="text-sm font-black text-slate-900 pr-2">{q.label}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => q.setFn(true)}
                      className={`px-4 py-1.5 rounded-xl font-black text-xs transition-all ${
                        q.state ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-100 border border-slate-300 text-slate-700'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => q.setFn(false)}
                      className={`px-4 py-1.5 rounded-xl font-black text-xs transition-all ${
                        !q.state ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 border border-slate-300 text-slate-700'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* URGENT WARNING BANNER IF CRITICAL SYMPTOMS */}
            {hasUrgentWarning && (
              <div className="bg-gradient-to-r from-rose-100 to-pink-100 border-4 border-rose-500 p-5 rounded-3xl space-y-3 shadow-xl">
                <div className="flex items-center gap-2 text-rose-950 font-black text-lg">
                  <ShieldAlert className="w-7 h-7 text-rose-600 animate-bounce" />
                  <span>{t('urgentWarningTitle')}</span>
                </div>
                <p className="text-sm text-rose-950 font-black leading-relaxed">
                  {t('urgentWarningMsg')}
                </p>
              </div>
            )}
          </div>
        )}

        {/* STEP 10: REVIEW */}
        {currentStep === 10 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">{t('reviewTitle')}</h3>
              <p className="text-sm text-purple-900 font-bold">Verify your answers before proceeding to AI Screening.</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-3xl border-3 border-purple-300 space-y-4 text-sm shadow-md">
              
              {/* Image Preview Thumbnail */}
              {imageUri && (
                <div className="flex items-center gap-4 p-3 bg-white rounded-2xl border-2 border-purple-200 shadow-sm">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-pink-400 shrink-0">
                    <img src={imageUri} alt="Skin preview" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                      Image Attached
                    </span>
                    <p className="text-xs text-purple-900 font-bold mt-1">Ready for multimodal AI screening</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-900">
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Age & Gender</span>
                  <span className="font-black">{ageGroup} • {gender}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Problem Location</span>
                  <span className="font-black">{locations.join(', ')}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Duration & Change</span>
                  <span className="font-black">{duration} ({isChanging})</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Symptoms</span>
                  <span className="font-black">{symptoms.join(', ')}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Severity & Pain</span>
                  <span className="font-black">{severity} (Pain: {painScale}/10)</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-xs">
                  <span className="text-xs text-purple-700 font-black block uppercase">Triggers</span>
                  <span className="font-black">{triggers.join(', ')}</span>
                </div>
              </div>

              {hasUrgentWarning && (
                <div className="p-3 bg-rose-600 text-white font-black rounded-xl border-2 border-rose-700 shadow-md">
                  ⚠️ Urgent Medical Flag: Immediate In-Person Doctor Visit Recommended
                </div>
              )}
            </div>
          </div>
        )}

        {/* BOTTOM NAVIGATION CONTROLS */}
        <div className="pt-4 border-t-2 border-purple-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="py-3.5 px-6 bg-white hover:bg-purple-50 text-purple-900 font-black text-base rounded-2xl border-2 border-purple-300 shadow-sm flex items-center gap-2 touch-target-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t('back')}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="py-3.5 px-8 bg-gradient-to-r from-pink-600 via-purple-600 via-cyan-600 to-emerald-600 hover:from-pink-700 hover:to-emerald-700 text-white font-black text-lg rounded-2xl shadow-xl flex items-center gap-2 touch-target-lg"
          >
            <span>{currentStep === 10 ? t('continueToScreening') : t('next')}</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
