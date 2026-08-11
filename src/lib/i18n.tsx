import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "te" | "hi";

export const LANGUAGES: { code: Lang; label: string; flag: string; native: string }[] = [
  { code: "te", label: "Telugu", flag: "🇮🇳", native: "తెలుగు" },
  { code: "hi", label: "Hindi", flag: "🇮🇳", native: "हिन्दी" },
  { code: "en", label: "English", flag: "🇬🇧", native: "English" },
];

export const SPEECH_LOCALE: Record<Lang, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
};

type Dict = Record<string, string>;

const en: Dict = {
  appName: "SkinCare AI",
  tagline: "Your AI-powered skin health assistant",
  chooseLanguage: "Choose your language",
  chooseLanguageHelp: "Tap the language you understand best.",
  continue: "Continue",
  listen: "Listen",
  speak: "Speak",
  help: "Help",
  voiceLanguage: "Please choose your language. Tap Telugu, Hindi or English.",
  voiceLogin: "Please enter your mobile number and password to continue.",
  voiceRegister: "Please fill your name, mobile number and a password to create your account.",
  voiceForgot: "Please enter your email address. We will send you a link to reset your password.",
  login: "Login",
  loginTitle: "Welcome back",
  identifier: "Mobile Number or Email",
  identifierPlaceholder: "Mobile number or email",
  password: "Password",
  showPassword: "Show password",
  hidePassword: "Hide password",
  rememberMe: "Remember me",
  forgotPassword: "Forgot Password?",
  continueWithGoogle: "Continue with Google",
  noAccount: "Don't have an account?",
  createAccount: "Create Account",
  registerTitle: "Create your SkinCare AI Account",
  fullName: "Full Name",
  mobile: "Mobile Number",
  emailOptional: "Email (optional)",
  age: "Age",
  genderOptional: "Gender (optional)",
  male: "Male",
  female: "Female",
  other: "Other",
  preferredLanguage: "Preferred Language",
  confirmPassword: "Confirm Password",
  agreeTerms: "I agree to the Terms and Privacy Policy",
  haveAccount: "Already have an account?",
  forgotTitle: "Reset your password",
  forgotSubtitle: "We will send a reset link to your email.",
  email: "Email",
  sendLink: "Send Reset Link",
  backToLogin: "Back to Login",
  linkSent: "Check your email for the reset link.",
  newPassword: "New Password",
  updatePassword: "Update Password",
  passwordUpdated: "Your password has been updated.",
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
  passwordStrength: "Password strength",
  dashboard: "Dashboard",
  welcomeName: "Welcome to SkinCare AI, {name}!",
  dashboardHint: "Your skin screening tools will appear here soon.",
  signOut: "Sign Out",
  loading: "Please wait…",
  errName: "Please enter your full name.",
  errMobile: "Please enter a valid 10-digit mobile number.",
  errEmail: "Please enter a valid email address.",
  errAge: "Please enter an age between 1 and 120.",
  errPassword: "Password must be at least 8 characters with a letter and a number.",
  errMatch: "Both passwords must be the same.",
  errLanguage: "Please select a language.",
  errTerms: "Please accept the Terms and Privacy Policy.",
  errIdentifier: "Please enter your mobile number or email.",
  errPasswordEmpty: "Please enter your password.",
  errLoginFailed: "We could not sign you in. Please check your details and try again.",
  errSignupFailed: "We could not create your account. Please try again.",
  errGeneric: "Something went wrong. Please try again.",
  errNoMobileLogin: "This mobile number is not registered yet. Please create an account.",
  registered: "Your account is ready. Welcome!",
  checkEmail: "Please check your email to confirm your account, then login.",
  profile: "Your details",
  voiceNotSupported: "Voice is not available on this device.",
  micHint: "Speak now…",
};

const te: Dict = {
  ...en,
  tagline: "మీ AI ఆధారిత చర్మ ఆరోగ్య సహాయకుడు",
  chooseLanguage: "మీ భాషను ఎంచుకోండి",
  chooseLanguageHelp: "మీకు బాగా అర్థమయ్యే భాషను నొక్కండి.",
  continue: "కొనసాగించండి",
  listen: "వినండి",
  speak: "మాట్లాడండి",
  help: "సహాయం",
  voiceLanguage: "దయచేసి మీ భాషను ఎంచుకోండి. తెలుగు, హిందీ లేదా ఇంగ్లీష్ నొక్కండి.",
  voiceLogin: "కొనసాగించడానికి మీ మొబైల్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
  voiceRegister: "ఖాతా సృష్టించడానికి మీ పేరు, మొబైల్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
  voiceForgot: "దయచేసి మీ ఇమెయిల్ నమోదు చేయండి. పాస్‌వర్డ్ మార్చడానికి లింక్ పంపుతాము.",
  login: "లాగిన్",
  loginTitle: "తిరిగి స్వాగతం",
  identifier: "మొబైల్ నంబర్ లేదా ఇమెయిల్",
  identifierPlaceholder: "మొబైల్ నంబర్ లేదా ఇమెయిల్",
  password: "పాస్‌వర్డ్",
  rememberMe: "నన్ను గుర్తుంచుకో",
  forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
  continueWithGoogle: "Google తో కొనసాగించండి",
  noAccount: "ఖాతా లేదా?",
  createAccount: "ఖాతా సృష్టించండి",
  registerTitle: "మీ SkinCare AI ఖాతా సృష్టించండి",
  fullName: "పూర్తి పేరు",
  mobile: "మొబైల్ నంబర్",
  emailOptional: "ఇమెయిల్ (ఐచ్ఛికం)",
  age: "వయస్సు",
  genderOptional: "లింగం (ఐచ్ఛికం)",
  male: "పురుషుడు",
  female: "స్త్రీ",
  other: "ఇతర",
  preferredLanguage: "ఇష్టమైన భాష",
  confirmPassword: "పాస్‌వర్డ్ నిర్ధారించండి",
  agreeTerms: "నేను నిబంధనలు మరియు గోప్యతా విధానానికి అంగీకరిస్తున్నాను",
  haveAccount: "ఇప్పటికే ఖాతా ఉందా?",
  forgotTitle: "పాస్‌వర్డ్ మార్చండి",
  forgotSubtitle: "మీ ఇమెయిల్‌కు లింక్ పంపుతాము.",
  email: "ఇమెయిల్",
  sendLink: "లింక్ పంపండి",
  backToLogin: "లాగిన్‌కు తిరిగి",
  linkSent: "లింక్ కోసం మీ ఇమెయిల్ చూడండి.",
  newPassword: "కొత్త పాస్‌వర్డ్",
  updatePassword: "పాస్‌వర్డ్ మార్చండి",
  passwordUpdated: "మీ పాస్‌వర్డ్ మార్చబడింది.",
  weak: "బలహీనం",
  medium: "మధ్యస్థం",
  strong: "బలం",
  passwordStrength: "పాస్‌వర్డ్ బలం",
  dashboard: "డాష్‌బోర్డ్",
  welcomeName: "SkinCare AI కి స్వాగతం, {name}!",
  dashboardHint: "మీ చర్మ పరీక్ష సాధనాలు త్వరలో ఇక్కడ కనిపిస్తాయి.",
  signOut: "సైన్ అవుట్",
  loading: "దయచేసి వేచి ఉండండి…",
  errName: "దయచేసి మీ పూర్తి పేరు నమోదు చేయండి.",
  errMobile: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
  errEmail: "దయచేసి సరైన ఇమెయిల్ నమోదు చేయండి.",
  errAge: "వయస్సు 1 నుండి 120 మధ్య ఉండాలి.",
  errPassword: "పాస్‌వర్డ్ కనీసం 8 అక్షరాలు, ఒక అక్షరం మరియు ఒక సంఖ్య ఉండాలి.",
  errMatch: "రెండు పాస్‌వర్డ్‌లు ఒకటే ఉండాలి.",
  errLanguage: "దయచేసి భాషను ఎంచుకోండి.",
  errTerms: "దయచేసి నిబంధనలను అంగీకరించండి.",
  errIdentifier: "దయచేసి మొబైల్ నంబర్ లేదా ఇమెయిల్ నమోదు చేయండి.",
  errPasswordEmpty: "దయచేసి మీ పాస్‌వర్డ్ నమోదు చేయండి.",
  errLoginFailed: "లాగిన్ కాలేదు. మీ వివరాలు సరిచూసి మళ్లీ ప్రయత్నించండి.",
  errSignupFailed: "ఖాతా సృష్టించలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
  errGeneric: "ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి.",
  errNoMobileLogin: "ఈ మొబైల్ నంబర్ నమోదు కాలేదు. ఖాతా సృష్టించండి.",
  registered: "మీ ఖాతా సిద్ధం. స్వాగతం!",
  checkEmail: "ఖాతా నిర్ధారించడానికి ఇమెయిల్ చూడండి, తరువాత లాగిన్ చేయండి.",
  profile: "మీ వివరాలు",
  voiceNotSupported: "ఈ పరికరంలో వాయిస్ అందుబాటులో లేదు.",
  micHint: "ఇప్పుడు మాట్లాడండి…",
};

const hi: Dict = {
  ...en,
  tagline: "आपका AI आधारित त्वचा स्वास्थ्य सहायक",
  chooseLanguage: "अपनी भाषा चुनें",
  chooseLanguageHelp: "जो भाषा आप सबसे अच्छी समझते हैं उसे दबाएँ।",
  continue: "आगे बढ़ें",
  listen: "सुनें",
  speak: "बोलें",
  help: "मदद",
  voiceLanguage: "कृपया अपनी भाषा चुनें। तेलुगु, हिन्दी या अंग्रेज़ी दबाएँ।",
  voiceLogin: "जारी रखने के लिए अपना मोबाइल नंबर और पासवर्ड दर्ज करें।",
  voiceRegister: "खाता बनाने के लिए अपना नाम, मोबाइल नंबर और पासवर्ड भरें।",
  voiceForgot: "कृपया अपना ईमेल दर्ज करें। हम पासवर्ड बदलने का लिंक भेजेंगे।",
  login: "लॉगिन",
  loginTitle: "पुनः स्वागत है",
  identifier: "मोबाइल नंबर या ईमेल",
  identifierPlaceholder: "मोबाइल नंबर या ईमेल",
  password: "पासवर्ड",
  rememberMe: "मुझे याद रखें",
  forgotPassword: "पासवर्ड भूल गए?",
  continueWithGoogle: "Google से जारी रखें",
  noAccount: "खाता नहीं है?",
  createAccount: "खाता बनाएँ",
  registerTitle: "अपना SkinCare AI खाता बनाएँ",
  fullName: "पूरा नाम",
  mobile: "मोबाइल नंबर",
  emailOptional: "ईमेल (वैकल्पिक)",
  age: "उम्र",
  genderOptional: "लिंग (वैकल्पिक)",
  male: "पुरुष",
  female: "महिला",
  other: "अन्य",
  preferredLanguage: "पसंदीदा भाषा",
  confirmPassword: "पासवर्ड दोबारा",
  agreeTerms: "मैं नियम और गोपनीयता नीति से सहमत हूँ",
  haveAccount: "पहले से खाता है?",
  forgotTitle: "पासवर्ड बदलें",
  forgotSubtitle: "हम आपके ईमेल पर लिंक भेजेंगे।",
  email: "ईमेल",
  sendLink: "लिंक भेजें",
  backToLogin: "लॉगिन पर वापस",
  linkSent: "लिंक के लिए अपना ईमेल देखें।",
  newPassword: "नया पासवर्ड",
  updatePassword: "पासवर्ड बदलें",
  passwordUpdated: "आपका पासवर्ड बदल गया है।",
  weak: "कमज़ोर",
  medium: "ठीक",
  strong: "मज़बूत",
  passwordStrength: "पासवर्ड मज़बूती",
  dashboard: "डैशबोर्ड",
  welcomeName: "SkinCare AI में स्वागत है, {name}!",
  dashboardHint: "आपके त्वचा जाँच टूल जल्द ही यहाँ दिखेंगे।",
  signOut: "साइन आउट",
  loading: "कृपया प्रतीक्षा करें…",
  errName: "कृपया अपना पूरा नाम दर्ज करें।",
  errMobile: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
  errEmail: "कृपया सही ईमेल दर्ज करें।",
  errAge: "उम्र 1 से 120 के बीच होनी चाहिए।",
  errPassword: "पासवर्ड में कम से कम 8 अक्षर, एक अक्षर और एक अंक होना चाहिए।",
  errMatch: "दोनों पासवर्ड एक जैसे होने चाहिए।",
  errLanguage: "कृपया भाषा चुनें।",
  errTerms: "कृपया नियम स्वीकार करें।",
  errIdentifier: "कृपया मोबाइल नंबर या ईमेल दर्ज करें।",
  errPasswordEmpty: "कृपया अपना पासवर्ड दर्ज करें।",
  errLoginFailed: "हम आपको लॉगिन नहीं कर सके। विवरण जाँचकर फिर कोशिश करें।",
  errSignupFailed: "खाता नहीं बन सका। कृपया फिर कोशिश करें।",
  errGeneric: "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।",
  errNoMobileLogin: "यह मोबाइल नंबर पंजीकृत नहीं है। कृपया खाता बनाएँ।",
  registered: "आपका खाता तैयार है। स्वागत है!",
  checkEmail: "खाता पुष्टि के लिए ईमेल देखें, फिर लॉगिन करें।",
  profile: "आपका विवरण",
  voiceNotSupported: "इस डिवाइस पर वॉइस उपलब्ध नहीं है।",
  micHint: "अब बोलें…",
};

const DICTS: Record<Lang, Dict> = { en, te, hi };

const STORAGE_KEY = "skincare-ai-language";

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string>) => string;
  hasChosen: boolean;
};

const I18nContext = createContext<I18nValue | null>(null);

export function readStoredLanguage(): Lang | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(STORAGE_KEY);
  return value === "en" || value === "te" || value === "hi" ? value : null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [hasChosen, setHasChosen] = useState(false);

  useEffect(() => {
    const stored = readStoredLanguage();
    if (stored) {
      setLangState(stored);
      setHasChosen(true);
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setHasChosen(true);
    if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string>) => {
      let text = DICTS[lang][key] ?? DICTS.en[key] ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
      }
      return text;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, hasChosen }), [lang, setLang, t, hasChosen]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}