import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { VoiceAssistantWidget } from './components/VoiceAssistantWidget';

import { Welcome } from './pages/Welcome';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Home } from './pages/Home';
import { Scan } from './pages/Scan';
import { QualityCheck } from './pages/QualityCheck';
import { Assessment } from './pages/Assessment';
import { Screening } from './pages/Screening';
import { Result } from './pages/Result';
import { Guidance } from './pages/Guidance';
import { Healthcare } from './pages/Healthcare';
import { Reports } from './pages/Reports';
import { ReportDetail } from './pages/ReportDetail';

export const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50/90 via-purple-50/70 to-pink-50/90 text-slate-800 font-sans selection:bg-pink-200 selection:text-purple-900 relative overflow-x-hidden">
      {/* Vibrant Ambient Glow Blobs */}
      <div className="fixed -top-32 -left-32 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl pointer-events-none animate-float-slow no-print"></div>
      <div className="fixed top-1/3 -right-32 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl pointer-events-none animate-float-reverse no-print"></div>
      <div className="fixed -bottom-32 left-1/3 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none animate-float-slow no-print"></div>

      <Header />
      <Navigation />
      
      <main id="main-content" className="flex-1 p-4 sm:p-6 md:p-8 max-w-5xl mx-auto w-full relative z-10">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/quality-check" element={<QualityCheck />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/screening" element={<Screening />} />
          <Route path="/result" element={<Result />} />
          <Route path="/guidance" element={<Guidance />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reports/:id" element={<ReportDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <VoiceAssistantWidget />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
