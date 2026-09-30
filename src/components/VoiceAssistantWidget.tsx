import React from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import { VoiceAssistantModal } from './VoiceAssistantModal';
import { useLocation } from 'react-router-dom';

export const VoiceAssistantWidget: React.FC = () => {
  const location = useLocation();
  const voice = useVoiceAssistant();

  // Hide floating voice widget on login / register screens if desired, or keep available on authenticated app
  const isAuthScreen = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {/* Floating Microphone Trigger Button */}
      <button
        type="button"
        onClick={voice.openAssistant}
        title="Open SkinCare AI Voice Assistant"
        aria-label="Open SkinCare AI Voice Assistant"
        className={`fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 p-4 sm:p-4.5 rounded-full bg-gradient-to-tr from-pink-600 via-purple-600 via-indigo-600 to-cyan-500 text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-pink-300/80 flex items-center justify-center group no-print ${
          voice.assistantState === 'LISTENING'
            ? 'animate-bounce ring-8 ring-rose-400 bg-rose-600'
            : voice.assistantState === 'SPEAKING'
            ? 'animate-pulse ring-8 ring-emerald-400 bg-emerald-600'
            : ''
        }`}
      >
        <div className="relative flex items-center justify-center">
          {voice.assistantState === 'SPEAKING' ? (
            <Volume2 className="w-7 h-7 sm:w-8 sm:h-8 text-white animate-bounce" />
          ) : (
            <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:rotate-12 transition-transform" />
          )}

          {/* Pulse Glow Effect */}
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-ping" />
        </div>

        {/* Desktop Tooltip Hover */}
        <span className="hidden md:block absolute right-full mr-3 px-3 py-1.5 bg-slate-900/90 backdrop-blur-md text-white font-extrabold text-xs rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-purple-300/30">
          SkinCare AI Voice Assistant 🎤
        </span>
      </button>

      {/* Interactive Voice Assistant Modal Dialog */}
      <VoiceAssistantModal
        isOpen={voice.isOpen}
        onClose={voice.closeAssistant}
        assistantState={voice.assistantState}
        transcript={voice.transcript}
        messages={voice.messages}
        errorMessage={voice.errorMessage}
        isSupported={voice.isSupported}
        handsFreeEnabled={voice.handsFreeEnabled}
        onToggleHandsFree={voice.setHandsFreeEnabled}
        onStartListening={voice.startListening}
        onStopListening={voice.stopListening}
        onStopSpeaking={voice.stopSpeaking}
        onSendText={voice.processText}
        onClearHistory={voice.clearHistory}
        showLogoutConfirm={voice.showLogoutConfirm}
        onConfirmLogout={voice.confirmLogoutAction}
        onCancelLogout={voice.cancelLogoutAction}
      />
    </>
  );
};
