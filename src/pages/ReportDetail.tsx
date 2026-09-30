import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Stethoscope, Calendar, FileText, Heart, ClipboardList, ShieldAlert } from 'lucide-react';
import { getReportById } from '../services/mockSkinScreening';
import { VoiceButton } from '../components/VoiceButton';
import { Disclaimer } from '../components/Disclaimer';
import { SkinReport } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export const ReportDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [report, setReport] = useState<SkinReport | null>(null);

  useEffect(() => {
    if (id) {
      const found = getReportById(id);
      if (found) {
        setReport(found);
      }
    }
  }, [id]);

  if (!report) {
    return (
      <div className="max-w-md mx-auto py-12 text-center space-y-4">
        <FileText className="w-12 h-12 text-slate-400 mx-auto" />
        <h3 className="text-xl font-bold text-slate-700">Report Not Found</h3>
        <button
          onClick={() => navigate('/reports')}
          className="py-3 px-6 bg-teal-600 text-white font-bold rounded-2xl"
        >
          {t('backToReports')}
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const reportSpeechText = `${t('reportHeader')}. Report ID ${report.id}. Date ${report.date}. ${t('possibleIndication')} ${report.conditionName}. ${t('whatItMeans')}: ${report.explanation}. ${t('recommendedNextStep')}: ${report.recommendation}.`;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={() => navigate('/reports')}
          className="py-2.5 px-4 bg-white border-2 border-purple-300 text-purple-900 font-black text-sm rounded-xl flex items-center gap-2 hover:bg-purple-50 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('backToReports')}</span>
        </button>

        <div className="flex items-center gap-2">
          <VoiceButton textToSpeak={reportSpeechText} variant="secondary" size="md" />
          <button
            type="button"
            onClick={handlePrint}
            className="py-2.5 px-5 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white font-black text-sm rounded-xl shadow-md flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* PRINTABLE REPORT CERTIFICATE CARD */}
      <div className="bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40 p-6 sm:p-10 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-8 print:shadow-none print:border-2 print:p-6 print:bg-white">
        
        {/* Certificate Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-purple-200 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-500 text-white flex items-center justify-center font-black text-2xl shadow-lg">
              <Heart className="w-8 h-8 fill-current" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {t('appName')}
              </h2>
              <p className="text-xs font-black text-purple-800 uppercase tracking-wider">
                {t('reportHeader')}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right text-xs text-purple-900 font-bold space-y-1">
            <p className="font-black text-slate-900 text-sm">{report.id}</p>
            <p className="flex items-center sm:justify-end gap-1 text-purple-700">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('date')}: {report.date}</span>
            </p>
            <span className="inline-block px-3 py-0.5 bg-emerald-100 text-emerald-950 rounded-full font-black border border-emerald-300 shadow-xs">
              {t('status')}: {t('completed')}
            </span>
          </div>
        </div>

        {/* Doctor Consultation Banner */}
        <div className="bg-gradient-to-r from-cyan-100 to-blue-100 border-2 border-cyan-300 p-4 rounded-2xl flex items-center gap-3 text-cyan-950 shadow-xs">
          <Stethoscope className="w-6 h-6 text-cyan-700 shrink-0" />
          <p className="text-sm font-black leading-relaxed">
            👨‍⚕️ {t('doctorConsultNote')}
          </p>
        </div>

        {/* Urgent Warning Flag if present */}
        {report.assessment?.hasUrgentWarning && (
          <div className="bg-gradient-to-r from-rose-100 to-pink-100 border-3 border-rose-400 p-4 rounded-2xl flex items-center gap-3 text-rose-950 text-sm font-black shadow-md">
            <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 animate-pulse" />
            <p>
              ⚠️ URGENT CARE WARNING: Patient reported urgent warning signs (such as fever, difficulty breathing, or rapid swelling). In-person doctor visit required.
            </p>
          </div>
        )}

        {/* Patient Record & Image */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center bg-white p-4 sm:p-6 rounded-2xl border-2 border-purple-200 shadow-sm">
          <div className="sm:col-span-2 space-y-2">
            <span className="text-xs font-black uppercase text-purple-700 tracking-wider">
              {t('patientName')}
            </span>
            <h3 className="text-xl font-black text-slate-900">
              Community Patient Record
            </h3>
            <div className="text-xs text-purple-900 space-y-1 font-bold">
              <p>Image Quality Evaluation: <span className="font-black text-emerald-700">{report.qualityScore}</span></p>
              <p>Screening Type: <span className="font-black text-amber-700">Simulated Multimodal AI Prototype</span></p>
            </div>
          </div>

          <div className="w-32 h-32 mx-auto sm:mx-0 rounded-2xl overflow-hidden border-3 border-pink-400 shadow-lg">
            <img src={report.imageUrl} alt={report.conditionName} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* USER-PROVIDED QUESTIONNAIRE ASSESSMENT SUMMARY */}
        {report.assessment && (
          <div className="space-y-3 bg-gradient-to-r from-purple-100/60 to-pink-100/60 p-5 rounded-2xl border-2 border-purple-200">
            <div className="flex items-center gap-2 text-purple-950 font-black text-base border-b-2 border-purple-200 pb-2">
              <ClipboardList className="w-5 h-5 text-purple-700" />
              <span>Patient Symptom Questionnaire Context</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Age & Gender</span>
                <span className="font-black text-slate-900">{report.assessment.ageGroup} • {report.assessment.gender}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Location</span>
                <span className="font-black text-slate-900">{report.assessment.locations.join(', ')}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Duration</span>
                <span className="font-black text-slate-900">{report.assessment.duration} ({report.assessment.isChanging})</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Reported Symptoms</span>
                <span className="font-black text-slate-900">{report.assessment.symptoms.join(', ')}</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Severity</span>
                <span className="font-black text-slate-900">{report.assessment.severity} (Pain: {report.assessment.painScale}/10)</span>
              </div>
              <div className="p-2.5 bg-white rounded-xl border border-purple-200 shadow-xs">
                <span className="text-purple-700 font-black block uppercase">Triggers</span>
                <span className="font-black text-slate-900">{report.assessment.triggers.join(', ')}</span>
              </div>
            </div>
          </div>
        )}

        {/* Screening Results Section */}
        <div className="space-y-4">
          <h4 className="text-lg font-black text-slate-900 border-b-2 border-purple-200 pb-2">
            Initial AI Finding (Demo)
          </h4>

          <div className="p-5 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white rounded-2xl shadow-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-black text-pink-200">
              <span>POSSIBLE INDICATION</span>
              <span>CONFIDENCE: {report.confidenceScore}</span>
            </div>
            <h5 className="text-xl font-black">
              {report.conditionName}
            </h5>
          </div>

          <div className="space-y-2">
            <h5 className="text-sm font-black text-slate-900">{t('whatItMeans')}</h5>
            <p className="text-sm text-indigo-950 leading-relaxed font-bold bg-gradient-to-br from-indigo-50 to-blue-50 p-4 rounded-xl border-2 border-indigo-300 shadow-xs">
              {report.explanation}
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="text-sm font-black text-slate-900">{t('recommendedNextStep')}</h5>
            <p className="text-sm text-emerald-950 font-black bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border-2 border-emerald-400 leading-relaxed shadow-xs">
              {report.recommendation}
            </p>
          </div>
        </div>

        {/* Basic Care & Seeking Help checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border-2 border-emerald-300 space-y-2 shadow-xs">
            <h6 className="font-black text-emerald-950 text-sm">{t('basicCare')}</h6>
            <ul className="space-y-1 text-slate-900 font-bold list-disc list-inside">
              {report.basicCare.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border-2 border-amber-300 space-y-2 shadow-xs">
            <h6 className="font-black text-amber-950 text-sm">{t('whenSeekHelp')}</h6>
            <ul className="space-y-1 text-amber-950 font-bold list-disc list-inside">
              {report.whenToSeekHelp.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer Box */}
        <Disclaimer />

        {/* Official Certificate Footer */}
        <div className="pt-6 border-t-2 border-purple-200 flex flex-col sm:flex-row items-center justify-between text-xs text-purple-900 font-bold gap-2">
          <span>SkinCare AI Accessible Healthcare Platform</span>
          <span>Generated on {report.date} • Demo Version</span>
        </div>
      </div>

      {/* Consult Doctor Action Button */}
      <div className="no-print pt-2">
        <button
          type="button"
          onClick={() => navigate('/healthcare')}
          className="w-full py-4 px-8 bg-gradient-to-r from-pink-600 via-purple-600 via-cyan-600 to-emerald-600 hover:from-pink-700 hover:to-emerald-700 text-white font-black text-xl rounded-2xl shadow-xl flex items-center justify-center gap-3 touch-target-lg"
        >
          <Stethoscope className="w-7 h-7" />
          <span>👨‍⚕️ {t('consultDoctor')}</span>
        </button>
      </div>
    </div>
  );
};
