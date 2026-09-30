import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, MapPin, Eye, EyeOff, UserPlus, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../types';
import { VoiceButton } from '../components/VoiceButton';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { user, register, loading } = useAuth();
  const { t, setLanguage } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [preferredLanguage, setPrefLanguage] = useState<Language>('en');
  const [village, setVillage] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      navigate('/home');
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    // Validation
    if (!fullName.trim() || !email.trim() || !password || !mobile.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (mobile.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }

    setSubmitting(true);
    const res = await register({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      password,
      preferredLanguage,
      village: village.trim(),
    });
    setSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      setLanguage(preferredLanguage);
      setSuccessMsg('Registration successful! Setting up your healthcare profile...');
      setTimeout(() => {
        navigate('/home');
      }, 1200);
    }
  };

  const registerSpeechText = `${t('createAccount')}. ${t('fullName')}. ${t('mobileNumber')}. ${t('email')}. ${t('password')}.`;

  return (
    <div className="max-w-xl mx-auto py-6 px-4 space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-xl shadow-teal-500/30 animate-bounce">
          <UserPlus className="w-9 h-9" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          {t('createAccount')}
        </h2>
        <p className="text-sm text-emerald-900 font-bold">
          Join SkinCare AI for personalized skin health screening
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/50 p-6 sm:p-8 rounded-3xl border-3 border-emerald-300 shadow-2xl space-y-6">
        
        <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-200">
          <span className="text-xs font-black uppercase text-emerald-800 tracking-wider">
            Patient Registration Form
          </span>
          <VoiceButton textToSpeak={registerSpeechText} variant="icon" />
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="bg-gradient-to-r from-rose-100 to-pink-100 border-3 border-rose-400 p-4 rounded-2xl flex items-center gap-3 text-rose-950 text-sm font-black shadow-md">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-gradient-to-r from-emerald-100 to-teal-100 border-3 border-emerald-400 p-4 rounded-2xl flex items-center gap-3 text-emerald-950 text-sm font-black shadow-md">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="space-y-1">
            <label className="block text-sm font-black text-slate-800">
              {t('fullName')} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ramesh Kumar"
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
              />
            </div>
          </div>

          {/* Grid: Mobile & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                {t('mobileNumber')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                {t('email')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Grid: Password & Confirm Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                {t('password')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-12 pr-12 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-emerald-600 hover:text-emerald-800"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                {t('confirmPassword')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Grid: Language & Village */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                Preferred Language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPrefLanguage(e.target.value as Language)}
                className="w-full py-3 px-4 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-black transition-all text-base touch-target-lg shadow-xs"
              >
                <option value="en">English</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-black text-slate-800">
                {t('villageDistrict')}
              </label>
              <div className="relative">
                <MapPin className="w-5 h-5 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="e.g. Rampur, District"
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-emerald-200 rounded-2xl focus:border-emerald-600 focus:ring-4 focus:ring-emerald-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-black text-lg rounded-2xl shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3 transition-transform active:scale-95 touch-target-lg mt-4"
          >
            {submitting ? (
              <span>Creating Account...</span>
            ) : (
              <>
                <UserPlus className="w-6 h-6" />
                <span>{t('createAccount')}</span>
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <div className="pt-4 text-center border-t-2 border-emerald-200">
          <Link
            to="/login"
            className="text-base font-black text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-2"
          >
            <span>{t('alreadyHaveAccount')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
