import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { speechRecognitionService } from '../services/speechRecognitionService';
import { speechService } from '../services/speechService';
import { processVoiceCommand, CommandProcessingResult } from '../services/voiceCommands';

export type AssistantState = 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING' | 'ERROR';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isSpoken?: boolean;
}

const GREETINGS = {
  en: "Hello! I'm your SkinCare AI Assistant. How can I help you today?",
  te: "నమస్కారం! నేను మీ స్కిన్‌కేర్ AI అసిస్టెంట్‌ని. ఈ రోజు మీకు ఎలా సహాయపడగలను?",
  hi: "नमस्ते! मैं आपका स्किनकेयर AI असिस्टेंट हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?",
};

export function useVoiceAssistant() {
  const { language, setLanguage, t } = useLanguage();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [assistantState, setAssistantState] = useState<AssistantState>('IDLE');
  const [transcript, setTranscript] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [handsFreeEnabled, setHandsFreeEnabled] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'msg-init',
      sender: 'assistant',
      text: GREETINGS[language] || GREETINGS.en,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const isSupported = speechRecognitionService.isSupported();

  // Subscribe to speech synthesis state
  useEffect(() => {
    const unsubscribe = speechService.subscribe((isSpeaking) => {
      if (isSpeaking) {
        setAssistantState('SPEAKING');
      } else {
        setAssistantState((prev) => (prev === 'SPEAKING' ? 'IDLE' : prev));
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync initial greeting when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'msg-init') {
        return [
          {
            id: 'msg-init',
            sender: 'assistant',
            text: GREETINGS[language] || GREETINGS.en,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ];
      }
      return prev;
    });
  }, [language]);

  const openAssistant = useCallback(() => {
    setIsOpen(true);
    setErrorMessage(null);
  }, []);

  const closeAssistant = useCallback(() => {
    speechRecognitionService.stopListening();
    speechService.stop();
    setIsOpen(false);
    setAssistantState('IDLE');
    setShowLogoutConfirm(false);
  }, []);

  const speakResponse = useCallback(
    (text: string) => {
      setAssistantState('SPEAKING');
      speechService.speak(text, language);
    },
    [language]
  );

  const stopSpeaking = useCallback(() => {
    speechService.stop();
    setAssistantState('IDLE');
  }, []);

  const executeAction = useCallback(
    (result: CommandProcessingResult) => {
      if (result.actionType === 'CHANGE_LANG' && result.targetLanguage) {
        setLanguage(result.targetLanguage);
      } else if (result.actionType === 'CONFIRM_LOGOUT') {
        setShowLogoutConfirm(true);
      } else if (result.navigationPath) {
        if (result.intent === 'GO_BACK') {
          navigate(-1);
        } else {
          navigate(result.navigationPath);
        }
      } else if (result.intent === 'READ_RESULT') {
        const resultData = sessionStorage.getItem('pending_screening_result');
        if (resultData) {
          try {
            const parsed = JSON.parse(resultData);
            const textToRead = `${t('resultTitle')}. ${parsed.conditionName || ''}. ${parsed.explanation || ''}. ${t('recommendedNextStep')}: ${parsed.recommendation || ''}`;
            speakResponse(textToRead);
            return;
          } catch (e) {
            console.warn('Error reading stored result:', e);
          }
        }
      }
    },
    [navigate, setLanguage, speakResponse, t]
  );

  const processText = useCallback(
    (userText: string) => {
      if (!userText.trim()) return;

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg: ChatMessage = {
        id: `usr-${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp: timeStr,
      };

      setMessages((prev) => [...prev, userMsg]);
      setAssistantState('PROCESSING');

      // Process intent
      setTimeout(() => {
        const result = processVoiceCommand(userText, language, location.pathname);

        const assistantMsg: ChatMessage = {
          id: `ast-${Date.now()}`,
          sender: 'assistant',
          text: result.displayText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages((prev) => [...prev, assistantMsg]);

        // Speak response aloud
        speakResponse(result.spokenResponse);

        // Execute navigation or action
        executeAction(result);
      }, 300);
    },
    [language, location.pathname, speakResponse, executeAction]
  );

  const startListening = useCallback(() => {
    speechService.stop();
    setErrorMessage(null);
    setTranscript('');
    setAssistantState('LISTENING');

    const success = speechRecognitionService.startListening(
      language,
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          processText(text);
          setTranscript('');
        }
      },
      (err) => {
        setErrorMessage(err);
        setAssistantState('ERROR');
      },
      () => {
        setAssistantState((prev) => (prev === 'LISTENING' ? 'IDLE' : prev));
      }
    );

    if (!success) {
      setAssistantState('ERROR');
    }
  }, [language, processText]);

  const stopListening = useCallback(() => {
    speechRecognitionService.stopListening();
    setAssistantState('IDLE');
  }, []);

  const confirmLogoutAction = useCallback(() => {
    setShowLogoutConfirm(false);
    closeAssistant();
    logout();
    navigate('/login');
  }, [closeAssistant, logout, navigate]);

  const cancelLogoutAction = useCallback(() => {
    setShowLogoutConfirm(false);
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: GREETINGS[language] || GREETINGS.en,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [language]);

  return {
    isOpen,
    openAssistant,
    closeAssistant,
    assistantState,
    transcript,
    messages,
    errorMessage,
    isSupported,
    handsFreeEnabled,
    setHandsFreeEnabled,
    startListening,
    stopListening,
    stopSpeaking,
    processText,
    clearHistory,
    showLogoutConfirm,
    confirmLogoutAction,
    cancelLogoutAction,
  };
}
