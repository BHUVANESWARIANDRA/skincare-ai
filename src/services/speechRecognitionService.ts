// Speech Recognition Service using Browser Web Speech API

export interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
        confidence: number;
      };
      isFinal: boolean;
    };
    length: number;
  };
}

export interface SpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

class SpeechRecognitionService {
  private recognition: any = null;
  private isListening: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
      }
    }
  }

  public isSupported(): boolean {
    return !!this.recognition;
  }

  public startListening(
    lang: string,
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ): boolean {
    if (!this.recognition) {
      onError('Speech recognition is not supported in this browser.');
      return false;
    }

    if (this.isListening) {
      this.stopListening();
    }

    // Set BCP 47 language tag
    let localeTag = 'en-IN';
    if (lang === 'te') {
      localeTag = 'te-IN';
    } else if (lang === 'hi') {
      localeTag = 'hi-IN';
    } else if (lang.includes('-')) {
      localeTag = lang;
    }

    this.recognition.lang = localeTag;

    this.recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const currentText = finalTranscript || interimTranscript;
      const isFinal = !!finalTranscript;
      onResult(currentText, isFinal);
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.warn('Speech Recognition Error:', event.error);
      this.isListening = false;
      let userMsg = 'Sorry, could not process audio input.';
      if (event.error === 'no-speech') {
        userMsg = 'No speech detected. Please tap the microphone and try again.';
      } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        userMsg = 'Microphone permission denied. Please allow microphone access in your browser settings.';
      } else if (event.error === 'network') {
        userMsg = 'Network error during speech recognition.';
      }
      onError(userMsg);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      onEnd();
    };

    try {
      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (err: any) {
      console.error('Failed to start speech recognition:', err);
      this.isListening = false;
      onError('Could not start microphone listener.');
      return false;
    }
  }

  public stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (err) {
        console.warn('Error stopping speech recognition:', err);
      }
      this.isListening = false;
    }
  }

  public getIsListening(): boolean {
    return this.isListening;
  }
}

export const speechRecognitionService = new SpeechRecognitionService();
