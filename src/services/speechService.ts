import { Language } from '../types';

class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private isSpeaking: boolean = false;
  private listeners: Set<(speaking: boolean) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public speak(text: string, lang: Language) {
    if (!this.synth) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    // Stop any ongoing speech
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map language code to BCP 47 tag
    let localeTag = 'en-IN';
    if (lang === 'te') {
      localeTag = 'te-IN';
    } else if (lang === 'hi') {
      localeTag = 'hi-IN';
    }

    utterance.lang = localeTag;
    utterance.rate = 0.9; // Slightly slower for clear rural/elderly comprehension
    utterance.pitch = 1.0;

    // Try to find a matching voice
    const voices = this.synth.getVoices();
    const matchedVoice = voices.find(v => v.lang.toLowerCase().includes(localeTag.toLowerCase()));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notifyListeners();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notifyListeners();
    };

    utterance.onerror = (e) => {
      console.error('Speech error:', e);
      this.isSpeaking = false;
      this.notifyListeners();
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
      this.notifyListeners();
    }
  }

  public getSpeakingState(): boolean {
    return this.isSpeaking;
  }

  public subscribe(listener: (speaking: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(fn => fn(this.isSpeaking));
  }
}

export const speechService = new SpeechService();
