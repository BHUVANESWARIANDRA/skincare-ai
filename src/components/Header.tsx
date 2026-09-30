import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Sparkles, LogOut, User, LogIn, UserPlus } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { VoiceButton } from './VoiceButton';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const isWelcomePage = location.pathname === '/';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-200/80 shadow-md no-print">
      {/* Top Rainbow Accent Line */}
      <div className="rainbow-gradient-bar h-1.5 w-full"></div>

      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to={user ? '/home' : '/'} className="flex items-center gap-3 group focus:outline-none">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
            <Heart className="w-6 h-6 fill-white/30" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-700 via-pink-600 to-cyan-600">SkinCare AI</span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] uppercase font-extrabold tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full shadow-sm">
                Healthcare
              </span>
            </h1>
            <p className="text-xs text-purple-700 font-bold hidden sm:block">
              {t('smartTagline')}
            </p>
          </div>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelector variant="compact" />
          <VoiceButton variant="icon" />

          {/* User Auth Profile / Actions */}
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l-2 border-purple-200">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-black text-slate-900 truncate max-w-[120px]">
                  {user.fullName || user.email}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.2 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-full inline-block">Active Patient</span>
              </div>
              <button
                onClick={handleLogout}
                title={t('logout')}
                aria-label={t('logout')}
                className="p-2.5 bg-gradient-to-r from-rose-100 to-pink-100 hover:from-rose-200 hover:to-pink-200 text-rose-800 border border-rose-300 rounded-xl transition-all flex items-center gap-1 text-xs font-black shadow-sm"
              >
                <LogOut className="w-4 h-4 text-rose-600" />
                <span className="hidden md:inline">{t('logout')}</span>
              </button>
            </div>
          ) : (
            !isWelcomePage && (
              <div className="flex items-center gap-1.5 pl-2 border-l-2 border-purple-200">
                <Link
                  to="/login"
                  className="px-3.5 py-2 bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-sm"
                >
                  <LogIn className="w-3.5 h-3.5 text-purple-700" />
                  <span>{t('login')}</span>
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-2 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-extrabold text-xs rounded-xl flex items-center gap-1 shadow-md"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('register')}</span>
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </header>
  );
};
