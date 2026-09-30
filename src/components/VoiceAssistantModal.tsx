import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  MicOff,
  X,
  Volume2,
  Square,
  Send,
  HelpCircle,
  Camera,
  FileText,
  Stethoscope,
  Sparkles,
  RefreshCw,
  Info,
  ShieldCheck,
  AlertCircle,
  LogOut,
  Sliders,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AssistantState, ChatMessage } from '../hooks/useVoiceAssistant';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  assistantState: AssistantState;
  transcript: string;
  messages: ChatMessage[];
  errorMessage: string | null;
  isSupported: boolean;
  handsFreeEnabled: boolean;
  onToggleHandsFree: (enabled: boolean) => void;
  onStartListening: () => void;
  onStopListening: () => void;
  onStopSpeaking: () => void;
  onSendText: (text: string) => void;
  onClearHistory: () => void;
  showLogoutConfirm: boolean;
  onConfirmLogout: () => void;
  onCancelLogout: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  assistantState,
  transcript,
  messages,
  errorMessage,
  isSupported,
  handsFreeEnabled,
  onToggleHandsFree,
  onStartListening,
  onStopListening,
  onStopSpeaking,
  onSendText,
  onClearHistory,
  showLogoutConfirm,
  onConfirmLogout,
  onCancelLogout,
}) => {
  const { language, t } = useLanguage();
  const [inputText, setInputText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll chat to bottom when new messages arrive
  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, transcript, isOpen, assistantState]);

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendText(inputText.trim());
      setInputText('');
    }
  };

  const quickCommands = [
    { label: t('scanSkin') || 'Check My Skin', icon: '🎨', text: 'Scan my skin' },
    { label: t('takePhoto') || 'Take Photo', icon: '📷', text: 'Take a photo' },
    { label: t('myReports') || 'My Reports', icon: '📋', text: 'Open my reports' },
    { label: t('findHealthcare') || 'Healthcare', icon: '🩺', text: 'Find healthcare' },
    { label: t('listenToResult') || 'Read Result', icon: '🔊', text: 'Read my result' },
    { label: 'Help & Tips', icon: '❓', text: 'What can you do?' },
  ];

  // Helper status badge text
  let statusBadgeText = 'Tap the microphone and speak';
  let micBgClass = 'bg-gradient-to-tr from-purple-600 via-pink-600 to-indigo-600 text-white shadow-xl hover:scale-105';

  if (assistantState === 'LISTENING') {
    statusBadgeText = '🔴 Listening... Speak now!';
    micBgClass = 'bg-rose-500 text-white animate-pulse ring-8 ring-rose-300 shadow-2xl scale-110';
  } else if (assistantState === 'PROCESSING') {
    statusBadgeText = '⏳ Understanding your request...';
    micBgClass = 'bg-amber-500 text-white animate-bounce ring-4 ring-amber-300 shadow-xl';
  } else if (assistantState === 'SPEAKING') {
    statusBadgeText = '🔊 Speaking response...';
    micBgClass = 'bg-emerald-500 text-white ring-4 ring-emerald-300 shadow-xl';
  } else if (assistantState === 'ERROR') {
    statusBadgeText = '⚠️ Sorry, I didn\'t understand that.';
    micBgClass = 'bg-rose-600 text-white ring-4 ring-rose-200';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-fade-in no-print">
      {/* Container Panel */}
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-4 border-purple-200 overflow-hidden flex flex-col max-h-[92vh] relative">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 text-white p-4 sm:p-5 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl shadow-inner">
              🤖
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
                <span>SkinCare AI Assistant</span>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-white/20 border border-white/30 rounded-full font-bold">
                  {language.toUpperCase()}
                </span>
              </h3>
              <p className="text-xs text-pink-100 font-bold">How can I help you today?</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearHistory}
              title="Clear chat history"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all text-xs font-bold"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Assistant"
              className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition-all shadow-md active:scale-95"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Unsupported Browser Alert */}
        {!isSupported && (
          <div className="bg-amber-50 border-b-2 border-amber-300 p-3 sm:p-4 text-amber-950 flex items-start gap-3 text-xs sm:text-sm font-bold shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span>Voice input is not supported in this browser. You can type your question in the box below.</span>
            </div>
          </div>
        )}

        {/* CHAT MESSAGES CONTAINER */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-purple-50/40 via-white to-pink-50/40 min-h-[220px]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-3xl p-4 shadow-md text-sm sm:text-base leading-relaxed font-semibold ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-xs'
                    : 'bg-white border-2 border-purple-200 text-slate-900 rounded-bl-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1 text-[11px] font-extrabold opacity-80 border-b border-current/10 pb-1">
                  <span>{msg.sender === 'user' ? 'You' : 'SkinCare AI Assistant'}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}

          {/* Active Live Voice Transcript Display */}
          {transcript && (
            <div className="flex flex-col items-end">
              <div className="max-w-[85%] rounded-3xl p-3 bg-rose-50 border-2 border-rose-300 text-rose-950 text-sm italic font-bold shadow animate-pulse">
                <span className="text-xs text-rose-600 block not-italic">Listening transcript:</span>
                "{transcript}"
              </div>
            </div>
          )}

          {/* Active Error Message */}
          {errorMessage && (
            <div className="bg-rose-100 border-2 border-rose-300 p-3 rounded-2xl text-rose-900 text-xs font-extrabold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* QUICK SUGGESTED COMMAND BUTTONS */}
        <div className="p-3 bg-slate-50 border-t border-purple-100 shrink-0">
          <div className="text-[11px] font-black text-purple-900 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>⚡ Quick Commands</span>
            <span className="text-slate-500 font-bold normal-case">Tap to speak/run</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {quickCommands.map((cmd, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSendText(cmd.text)}
                className="px-3 py-2 bg-white hover:bg-purple-100 text-purple-950 border-2 border-purple-200 rounded-2xl text-xs font-black shrink-0 flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 touch-target-lg"
              >
                <span>{cmd.icon}</span>
                <span>{cmd.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* MAIN VOICE CONTROLS & MIC PANEL */}
        <div className="p-4 sm:p-5 bg-gradient-to-br from-white to-purple-50 border-t-3 border-purple-200 flex flex-col items-center justify-center gap-3 shrink-0">
          
          {/* Status Badge */}
          <div className="px-4 py-1.5 rounded-full bg-purple-100 border border-purple-300 text-purple-950 text-xs sm:text-sm font-black shadow-inner flex items-center gap-2">
            <span>{statusBadgeText}</span>
          </div>

          {/* Mic Button & Controls */}
          <div className="flex items-center justify-center gap-6">
            {/* Stop Speaking Button */}
            {assistantState === 'SPEAKING' && (
              <button
                type="button"
                onClick={onStopSpeaking}
                title="Stop Speaking"
                className="p-3.5 rounded-2xl bg-amber-500 text-white font-black text-xs shadow-lg flex items-center gap-1 hover:bg-amber-600 transition-all active:scale-95"
              >
                <Square className="w-5 h-5 fill-current" />
                <span>Stop Voice</span>
              </button>
            )}

            {/* Main Microphone Toggle Button */}
            <button
              type="button"
              onClick={() => {
                if (assistantState === 'LISTENING') {
                  onStopListening();
                } else {
                  onStartListening();
                }
              }}
              disabled={!isSupported}
              aria-label="Toggle Microphone"
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 touch-target-lg cursor-pointer ${micBgClass} ${
                !isSupported ? 'opacity-50 cursor-not-allowed bg-slate-300' : ''
              }`}
            >
              {assistantState === 'LISTENING' ? (
                <>
                  <MicOff className="w-10 h-10 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-wider mt-1">Tap Stop</span>
                </>
              ) : (
                <>
                  <Mic className="w-10 h-10" />
                  <span className="text-[10px] font-black uppercase tracking-wider mt-1">Tap Speak</span>
                </>
              )}
            </button>
          </div>

          {/* TEXT INPUT FALLBACK FORM */}
          <form onSubmit={handleFormSubmit} className="w-full max-w-lg flex items-center gap-2 pt-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Or type your question here..."
              className="flex-1 px-4 py-3 bg-white border-2 border-purple-300 rounded-2xl text-slate-900 font-bold placeholder:text-slate-400 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-200 text-sm shadow-inner"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="px-5 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white font-black text-sm rounded-2xl shadow-lg disabled:opacity-40 hover:from-purple-700 hover:to-cyan-700 flex items-center gap-1.5 touch-target-lg active:scale-95"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Privacy Note & Hands-Free Toggle */}
          <div className="w-full pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-purple-100 text-[11px] text-slate-600 font-bold">
            <div className="flex items-center gap-1 text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Voice input is processed securely via browser. Audio is not recorded.</span>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-purple-50 px-3 py-1 rounded-xl border border-purple-200">
              <input
                type="checkbox"
                checked={handsFreeEnabled}
                onChange={(e) => onToggleHandsFree(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded focus:ring-purple-400"
              />
              <span className="text-purple-950 font-black">Hands-free mode (Experimental)</span>
            </label>
          </div>
        </div>

        {/* LOGOUT CONFIRMATION OVERLAY */}
        {showLogoutConfirm && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-3xl max-w-md w-full border-3 border-rose-300 shadow-2xl text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 mx-auto">
                <LogOut className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-slate-900">Confirm Logout</h4>
              <p className="text-sm font-bold text-slate-600">
                Are you sure you want to log out of your SkinCare AI session?
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCancelLogout}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold rounded-xl border border-slate-300 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={onConfirmLogout}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-xl text-sm shadow-md"
                >
                  Yes, Log Out
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
