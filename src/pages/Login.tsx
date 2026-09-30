import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles, AlertCircle, Heart, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import { VoiceButton } from '../components/VoiceButton';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { user, login, loading } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !loading) {
      navigate('/home');
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both email address and password.');
      return;
    }

    setSubmitting(true);
    const res = await login(email.trim(), password);
    setSubmitting(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      navigate('/home');
    }
  };

  const loginSpeechText = `${t('login')}. ${t('email')}. ${t('password')}.`;

  return (
    <div className="max-w-md mx-auto py-6 px-4 space-y-6">
      {/* Header Banner */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-xl shadow-purple-500/30 animate-bounce">
          <Heart className="w-9 h-9 fill-white/30" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          {t('login')} to <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">SkinCare AI</span>
        </h2>
        <p className="text-sm text-purple-900 font-bold">
          Access your skin screening history & healthcare guidance
        </p>
      </div>

      {/* Form Container Card */}
      <div className="bg-gradient-to-br from-white via-purple-50/50 to-pink-50/50 p-6 sm:p-8 rounded-3xl border-3 border-purple-300 shadow-2xl space-y-6">
        
        {/* Voice Trigger */}
        <div className="flex items-center justify-between pb-2 border-b-2 border-purple-200">
          <span className="text-xs font-black uppercase text-purple-800 tracking-wider">
            Secure Healthcare Sign-In
          </span>
          <VoiceButton textToSpeak={loginSpeechText} variant="icon" />
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="bg-gradient-to-r from-rose-100 to-pink-100 border-3 border-rose-400 p-4 rounded-2xl flex items-center gap-3 text-rose-950 text-sm font-black shadow-md">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="space-y-1">
            <label className="block text-sm font-black text-slate-800">
              {t('email')} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-purple-600 absolute left-4 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-black text-slate-800">
                {t('password')} <span className="text-rose-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => alert('For password reset assistance, please contact community health support or create a new account.')}
                className="text-xs font-black text-purple-700 hover:underline"
              >
                {t('forgotPassword')}
              </button>
            </div>
            <div className="relative">
              <Lock className="w-5 h-5 text-purple-600 absolute left-4 top-3.5" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-3 bg-white border-2 border-purple-200 rounded-2xl focus:border-purple-600 focus:ring-4 focus:ring-purple-200 text-slate-900 font-bold transition-all text-base touch-target-lg shadow-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-purple-600 hover:text-purple-800"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 px-6 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white font-black text-lg rounded-2xl shadow-xl shadow-purple-500/30 flex items-center justify-center gap-3 transition-transform active:scale-95 touch-target-lg mt-2"
          >
            {submitting ? (
              <span>Signing In...</span>
            ) : (
              <>
                <LogIn className="w-6 h-6" />
                <span>{t('login')}</span>
              </>
            )}
          </button>
        </form>

        {/* Register Link */}
        <div className="pt-4 text-center border-t-2 border-purple-200">
          <Link
            to="/register"
            className="text-base font-black text-purple-700 hover:text-purple-900 inline-flex items-center gap-2"
          >
            <span>{t('needAccount')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
