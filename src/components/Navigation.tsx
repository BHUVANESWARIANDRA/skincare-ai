import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Camera, FileText, Stethoscope, HelpCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const Navigation: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();

  // Hide navigation on welcome, login, and register screens
  if (['/', '/login', '/register'].includes(location.pathname)) {
    return null;
  }

  const navItems = [
    { path: '/home', label: t('homeGreeting').replace('👋', '').trim(), icon: Home },
    { path: '/scan', label: t('scanSkin'), icon: Camera, primary: true },
    { path: '/guidance', label: t('guidanceTitle'), icon: HelpCircle },
    { path: '/reports', label: t('myReports'), icon: FileText },
    { path: '/healthcare', label: t('findHealthcare'), icon: Stethoscope },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-purple-200 shadow-xl no-print md:sticky md:top-[61px] md:bottom-auto md:border-b-2 md:border-t-0 md:shadow-md">
      <div className="max-w-md mx-auto md:max-w-3xl px-2 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/scan' && ['/scan', '/quality-check', '/assessment', '/screening', '/result'].includes(location.pathname));
          const Icon = item.icon;

          if (item.primary) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center relative -top-3.5 focus:outline-none group"
              >
                <div className="w-15 h-15 p-1 rounded-full bg-gradient-to-tr from-pink-500 via-purple-600 via-cyan-400 to-emerald-400 text-white flex items-center justify-center shadow-xl shadow-purple-500/40 ring-4 ring-pink-300 group-hover:scale-110 transition-transform">
                  <div className="w-full h-full rounded-full bg-gradient-to-tr from-pink-600 to-purple-700 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <span className="text-[11px] font-black text-purple-950 mt-1 bg-pink-100 px-2 py-0.5 rounded-full border border-pink-300 shadow-xs">
                  {item.label}
                </span>
              </Link>
            );
          }

          // Distinct color themes per nav tab
          let activeClass = 'text-purple-950 font-black bg-purple-100 border border-purple-300 shadow-sm';
          let activeIconClass = 'text-purple-700';

          if (item.path === '/home') {
            activeClass = 'text-purple-950 font-black bg-gradient-to-r from-purple-100 to-indigo-100 border border-purple-300 shadow-sm';
            activeIconClass = 'text-purple-700';
          } else if (item.path === '/guidance') {
            activeClass = 'text-amber-950 font-black bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 shadow-sm';
            activeIconClass = 'text-amber-700';
          } else if (item.path === '/reports') {
            activeClass = 'text-cyan-950 font-black bg-gradient-to-r from-cyan-100 to-blue-100 border border-cyan-300 shadow-sm';
            activeIconClass = 'text-cyan-700';
          } else if (item.path === '/healthcare') {
            activeClass = 'text-emerald-950 font-black bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-300 shadow-sm';
            activeIconClass = 'text-emerald-700';
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-1.5 px-3 rounded-2xl transition-all min-w-[64px] touch-target-lg justify-center ${
                isActive
                  ? activeClass
                  : 'text-slate-500 font-bold hover:text-purple-800 hover:bg-purple-50/80'
              }`}
            >
              <Icon className={`w-6 h-6 mb-0.5 ${isActive ? activeIconClass : 'text-slate-400'}`} />
              <span className="text-[11px] leading-tight text-center truncate max-w-[76px]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
