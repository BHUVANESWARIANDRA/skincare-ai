import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Building2, Download, Phone, MapPin, Star, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { SAMPLE_CLINICS } from '../services/mockSkinScreening';
import { useLanguage } from '../i18n/LanguageContext';

export const Healthcare: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadClick = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      navigate('/reports');
    }, 1500);
  };

  const healthcareSpeechText = `${t('healthcareSupport')}. ${t('healthcareSubtitle')}. ${t('findDermatologist')}, ${t('findHospital')}, ${t('downloadReport')}.`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <span>👨‍⚕️ {t('healthcareSupport')}</span>
          </h2>
          <p className="text-sm text-pink-100 font-bold mt-1">
            {t('healthcareSubtitle')}
          </p>
        </div>
        <VoiceButton textToSpeak={healthcareSpeechText} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* QUICK ACTION CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-black">👨‍⚕️ {t('findDermatologist')}</h3>
            <p className="text-xs text-purple-100 font-bold">3 verified specialists near your location</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-black">🏥 {t('findHospital')}</h3>
            <p className="text-xs text-emerald-100 font-bold">24/7 Primary Healthcare Hubs (PHC)</p>
          </div>
        </div>

        <div
          onClick={handleDownloadClick}
          className="cursor-pointer bg-gradient-to-br from-amber-500 via-orange-500 to-pink-600 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between hover:scale-[1.02] transition-transform"
        >
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <Download className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-black">📄 {t('downloadReport')}</h3>
            <p className="text-xs text-amber-100 font-bold">Export printable PDF for your doctor visit</p>
          </div>
          {downloadSuccess && (
            <div className="mt-2 text-xs font-black bg-white text-slate-900 px-3 py-1 rounded-full flex items-center gap-1 shadow">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Report Ready! Redirecting...</span>
            </div>
          )}
        </div>
      </div>

      {/* CLINICS LIST */}
      <div className="space-y-4">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <span>Available Nearby Doctors & Centers</span>
        </h3>

        <div className="space-y-4">
          {SAMPLE_CLINICS.map((clinic) => (
            <div
              key={clinic.id}
              className="bg-white p-6 rounded-3xl border-3 border-purple-200 hover:border-pink-400 shadow-xl transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-purple-100 pb-3">
                <div>
                  <span className="text-xs font-black px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 rounded-full border border-purple-300">
                    {clinic.type}
                  </span>
                  <h4 className="text-xl font-black text-slate-900 mt-2">
                    {clinic.name}
                  </h4>
                  <p className="text-sm font-black text-purple-700">
                    {clinic.doctorName}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-amber-600 bg-gradient-to-r from-amber-100 to-orange-100 px-3.5 py-1 rounded-full border border-amber-300 self-start sm:self-auto shadow-xs">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-black text-slate-900">{clinic.rating}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-700 font-bold">
                <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-xl border border-purple-100">
                  <MapPin className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>{clinic.address} ({clinic.distance})</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-xl border border-purple-100">
                  <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>{clinic.timings}</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-xl border border-purple-100">
                  <Phone className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>{clinic.phone}</span>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${clinic.phone}`}
                  className="py-3 px-5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-sm rounded-xl shadow-md flex items-center gap-2 touch-target-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>📞 {t('callClinic')}</span>
                </a>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(clinic.name + ' ' + clinic.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-black text-sm rounded-xl shadow-md flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>📍 {t('getDirections')}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
