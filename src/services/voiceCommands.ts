import { Language } from '../types';

export type VoiceIntentType =
  | 'OPEN_HOME'
  | 'OPEN_SCAN'
  | 'TAKE_PHOTO'
  | 'UPLOAD_IMAGE'
  | 'OPEN_ASSESSMENT'
  | 'OPEN_REPORTS'
  | 'READ_RESULT'
  | 'READ_REPORT'
  | 'OPEN_HEALTHCARE'
  | 'OPEN_GUIDANCE'
  | 'GO_BACK'
  | 'LOGOUT'
  | 'CHANGE_LANGUAGE_EN'
  | 'CHANGE_LANGUAGE_TE'
  | 'CHANGE_LANGUAGE_HI'
  | 'ITCHY_SKIN_HELP'
  | 'PHOTO_TIPS_HELP'
  | 'WHEN_SEE_DOCTOR_HELP'
  | 'LIGHTING_HELP'
  | 'HOW_APP_WORKS_HELP'
  | 'HELP'
  | 'UNKNOWN';

export interface CommandProcessingResult {
  intent: VoiceIntentType;
  spokenResponse: string;
  displayText: string;
  navigationPath?: string;
  actionType?: 'NAVIGATE' | 'CHANGE_LANG' | 'READ_DATA' | 'CONFIRM_LOGOUT' | 'INFO';
  targetLanguage?: Language;
}

const MEDICAL_DISCLAIMER_EN = "SkinCare AI provides preliminary screening support and does not replace professional medical diagnosis.";
const MEDICAL_DISCLAIMER_TE = "స్కిన్‌కేర్ AI ప్రాథమిక స్క్రీనింగ్ సహాయాన్ని మాత్రమే అందిస్తుంది మరియు ఇది నిపుణుడైన వైద్యుడి రోగనిర్ధారణకు ప్రత్యామ్నాయం కాదు.";
const MEDICAL_DISCLAIMER_HI = "स्किनकेयर AI केवल प्रारंभिक स्क्रीनिंग सहायता प्रदान करता है और यह पेशेवर डॉक्टर के निदान का विकल्प नहीं है।";

export function processVoiceCommand(
  rawTranscript: string,
  lang: Language,
  currentPath: string = '/'
): CommandProcessingResult {
  const text = rawTranscript.toLowerCase().trim();

  // Helper matching
  const contains = (...phrases: string[]) => phrases.some((p) => text.includes(p.toLowerCase()));

  // 1. NAVIGATION INTENTS
  if (contains('go home', 'home', 'open home', 'హోమ్', 'హోమ్ వెళ్ళండి', 'ముఖ్య పుట', 'होम', 'होम जाओ', 'मुख्य पृष्ठ')) {
    const response = {
      en: { spoken: "Sure! Opening home page for you.", display: "Navigating to Home..." },
      te: { spoken: "సరే! మీ కోసం హోమ్ పేజీ ఓపెన్ చేస్తున్నాను.", display: "హోమ్‌కి వెళ్తున్నాం..." },
      hi: { spoken: "ठीक है! आपके लिए होम पेज खोल रहा हूँ।", display: "होम पर जा रहे हैं..." },
    }[lang];

    return {
      intent: 'OPEN_HOME',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/home',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('take photo', 'take a photo', 'open camera', 'ఫోటో తీయండి', 'కెమెరా ఓపెన్ చేయండి', 'ఫోటో తీసుకోండి', 'फोटो लो', 'कैमरा खोलो', 'फोटो खींचो')) {
    const response = {
      en: { spoken: "Opening the camera for skin scan.", display: "Opening camera on Scan page..." },
      te: { spoken: "స్కిన్ స్కాన్ కోసం కెమెరా ఓపెన్ చేస్తున్నాను.", display: "కెమెరా తెరవబడుతోంది..." },
      hi: { spoken: "त्वचा स्कैन के लिए कैमरा खोल रहा हूँ।", display: "कैमरा खोला जा रहा है..." },
    }[lang];

    return {
      intent: 'TAKE_PHOTO',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/scan',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('upload image', 'upload photo', 'upload a photo', 'ఫోటో అప్‌లోడ్ చేయండి', 'అప్‌లోడ్ చేయండి', 'చిత్రం ఎంచుకోండి', 'फोटो अपलोड करो', 'अपलोड करो')) {
    const response = {
      en: { spoken: "Opening image upload page.", display: "Navigating to Scan for upload..." },
      te: { spoken: "ఫోటో అప్‌లోడ్ పేజీ ఓపెన్ చేస్తున్నాను.", display: "అప్‌లోడ్ కోసం స్కాన్ పేజీకి వెళ్తున్నాం..." },
      hi: { spoken: "फोटो अपलोड पेज खोल रहा हूँ।", display: "अपलोड के लिए स्कैन पेज पर जा रहे हैं..." },
    }[lang];

    return {
      intent: 'UPLOAD_IMAGE',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/scan',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('open scan', 'scan my skin', 'check my skin', 'scan skin', 'స్కానింగ్', 'నా చర్మాన్ని తనిఖీ చేయండి', 'స్కాన్ చేయండి', 'స్కాన్ ఓపెన్ చేయండి', 'स्किन स्कैन करो', 'मेरी त्वचा जांचो', 'स्कैन खोलो', 'जांच करो')) {
    const response = {
      en: { spoken: "Sure! Opening skin scanner for you.", display: "Navigating to Scan..." },
      te: { spoken: "సరే! మీ కోసం స్కిన్ స్కాన్ ఓపెన్ చేస్తున్నాను.", display: "స్కాన్ పేజీకి వెళ్తున్నాం..." },
      hi: { spoken: "ज़रूर! आपके लिए स्किन स्कैनर खोल रहा हूँ।", display: "स्कैन पेज पर जा रहे हैं..." },
    }[lang];

    return {
      intent: 'OPEN_SCAN',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/scan',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('start skin assessment', 'start assessment', 'symptom assessment', 'లక్షణాల అంచనా', 'అసెస్మెంట్ ప్రారంభించండి', 'లక్షణాలు చెప్పండి', 'असेसमेंट शुरू करो', 'लक्षण मूल्यांकन')) {
    const response = {
      en: { spoken: "Starting skin symptom assessment questionnaire.", display: "Opening Assessment..." },
      te: { spoken: "లక్షణాల అంచనా ప్రశ్రావళిని ప్రారంభిస్తున్నాను.", display: "అసెస్మెంట్ ఓపెన్ అవుతోంది..." },
      hi: { spoken: "लक्षण मूल्यांकन प्रश्नावली शुरू कर रहा हूँ।", display: "असेसमेंट खोला जा रहा है..." },
    }[lang];

    return {
      intent: 'OPEN_ASSESSMENT',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/assessment',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('read my result', 'read result', 'show my result', 'my result', 'రిజల్ట్ చదవండి', 'నా రిజల్ట్ చదవండి', 'ఫలితం వినండి', 'रिजल्ट पढ़ो', 'मेरा परिणाम पढ़ो', 'रिजल्ट बताओ')) {
    const response = {
      en: { spoken: "Opening your skin screening result.", display: "Navigating to Result..." },
      te: { spoken: "మీ చర్మ ఫలితాలను ఓపెన్ చేసి చదువుతున్నాను.", display: "రిజల్ట్ చూపిస్తున్నాం..." },
      hi: { spoken: "आपकी स्किन स्क्रीनिंग परिणाम की जानकारी दी जा रही है।", display: "रिजल्ट दिखाया जा रहा है..." },
    }[lang];

    return {
      intent: 'READ_RESULT',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/result',
      actionType: 'READ_DATA',
    };
  }

  if (contains('read my report', 'read report', 'open reports', 'open my reports', 'my reports', 'show reports', 'నా రిపోర్ట్స్', 'రిపోర్టులు ఓపెన్ చేయండి', 'రిపోర్ట్ చదవండి', 'मेरी रिपोर्ट', 'रिपोर्ट्स खोलो', 'रिपोर्ट बताओ')) {
    const response = {
      en: { spoken: "Opening your saved screening reports.", display: "Opening My Reports..." },
      te: { spoken: "మీ సేవ్ చేసిన స్క్రీనింగ్ రిపోర్టులను తెరవబడుతోంది.", display: "రిపోర్ట్స్ ఓపెన్ చేస్తున్నాం..." },
      hi: { spoken: "आपकी सेव की गई रिपोर्ट खोली जा रही हैं।", display: "रिपोर्ट्स खोली जा रही हैं..." },
    }[lang];

    return {
      intent: 'OPEN_REPORTS',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/reports',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('open healthcare', 'find doctor', 'find hospital', 'healthcare', 'dermatologist', 'డాక్టర్ని వెతకండి', 'ఆసుపత్రి', 'హెల్త్ కేర్', 'డాక్టర్', 'डॉक्टर ढूंढो', 'अस्पताल', 'हेल्थकेयर', 'क्लीनिक')) {
    const response = {
      en: { spoken: "Opening healthcare support to help you find nearby doctors and clinics.", display: "Opening Healthcare..." },
      te: { spoken: "సమీపంలోని డాక్టర్లు మరియు ఆసుపత్రుల కోసం హెల్త్‌కేర్ సపోర్ట్ ఓపెన్ చేస్తున్నాను.", display: "హెల్త్‌కేర్ ఓపెన్ అవుతోంది..." },
      hi: { spoken: "आस-पास के डॉक्टरों और अस्पतालों की खोज के लिए हेल्थकेयर खोल रहा हूँ।", display: "हेल्थकेयर खोला जा रहा है..." },
    }[lang];

    return {
      intent: 'OPEN_HEALTHCARE',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/healthcare',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('open guidance', 'guidance', 'skincare tips', 'గైడెన్స్', 'చిట్కాలు', 'మార్గదర్శకం', 'గాయిడెన్స్', 'गाइडेंस', 'सुझाव', 'सलाह')) {
    const response = {
      en: { spoken: "Opening skin health guidance and home care tips.", display: "Opening Guidance..." },
      te: { spoken: "చర్మ ఆరోగ్య సలహాలు మరియు గృహ సంరక్షణ చిట్కాలను తెరుస్తున్నాను.", display: "గైడెన్స్ ఓపెన్ అవుతోంది..." },
      hi: { spoken: "त्वचा देखभाल और घरेलू देखभाल के सुझाव खोले जा रहे हैं।", display: "गाइडेंस खोला जा रहा है..." },
    }[lang];

    return {
      intent: 'OPEN_GUIDANCE',
      spokenResponse: response.spoken,
      displayText: response.display,
      navigationPath: '/guidance',
      actionType: 'NAVIGATE',
    };
  }

  if (contains('go back', 'back', 'previous page', 'వెనక్కి వెళ్ళండి', 'వెనుకకు', 'పీచే జాఓ', 'वापस', 'पीछे')) {
    const response = {
      en: { spoken: "Going back to the previous page.", display: "Going back..." },
      te: { spoken: "క్రితం పేజీకి వెళ్తున్నాను.", display: "వెనక్కి వెళ్తున్నాం..." },
      hi: { spoken: "पिछले पेज पर वापस जा रहे हैं।", display: "वापस जा रहे हैं..." },
    }[lang];

    return {
      intent: 'GO_BACK',
      spokenResponse: response.spoken,
      displayText: response.display,
      actionType: 'NAVIGATE',
    };
  }

  if (contains('logout', 'log out', 'sign out', 'లాగ్ అవుట్', 'లాగౌట్', 'లॉगआउट', 'लॉग आउट')) {
    const response = {
      en: { spoken: "Are you sure you want to log out of SkinCare AI?", display: "Confirm Logout" },
      te: { spoken: "మీరు స్కిన్‌కేర్ AI నుండి లాగ్ అవుట్ అవ్వాలనుకుంటున్నారా?", display: "లాగ్ అవుట్ నిర్ధారణ" },
      hi: { spoken: "क्या आप स्किनकेयर AI से लॉग आउट करना चाहते हैं?", display: "लॉगआउट की पुष्टि करें" },
    }[lang];

    return {
      intent: 'LOGOUT',
      spokenResponse: response.spoken,
      displayText: response.display,
      actionType: 'CONFIRM_LOGOUT',
    };
  }

  // 2. LANGUAGE CHANGE INTENTS
  if (contains('change language to english', 'english', 'ఇంగ్లీష్', 'अंग्रेजी')) {
    return {
      intent: 'CHANGE_LANGUAGE_EN',
      spokenResponse: "Language changed to English.",
      displayText: "Language set to English",
      actionType: 'CHANGE_LANG',
      targetLanguage: 'en',
    };
  }

  if (contains('change language to telugu', 'telugu', 'తెలుగు', 'తేలుగు', 'तेलुगु')) {
    return {
      intent: 'CHANGE_LANGUAGE_TE',
      spokenResponse: "భాష తెలుగులోకి మార్చబడింది.",
      displayText: "భాష తెలుగుకి మార్చబడింది",
      actionType: 'CHANGE_LANG',
      targetLanguage: 'te',
    };
  }

  if (contains('change language to hindi', 'hindi', 'హిందీ', 'హందీ', 'हिंदी', 'हिन्दी')) {
    return {
      intent: 'CHANGE_LANGUAGE_HI',
      spokenResponse: "भाषा हिंदी में बदल दी गई है।",
      displayText: "भाषा हिंदी में बदली गई",
      actionType: 'CHANGE_LANG',
      targetLanguage: 'hi',
    };
  }

  // 3. GENERAL HEALTH QA & CONTEXTUAL QUESTIONS
  if (contains('itchy skin', 'itch', 'itching', 'దురద', 'దురద పెడితే', 'खुजली')) {
    const ans = {
      en: `For itchy skin, keep the area clean with mild soap, apply a soft moisturizer, avoid scratching, and use cool compresses. ${MEDICAL_DISCLAIMER_EN}`,
      te: `చర్మానికి దురద ఉంటే, తేలికపాటి సబ్బుతో శుభ్రం చేయండి, గీరకండి, మరియు చల్లని తడి గుడ్డ పెట్టండి. ${MEDICAL_DISCLAIMER_TE}`,
      hi: `खुजली वाली त्वचा के लिए, हल्की साबुन से साफ रखें, खुजलाने से बचें और ठंडी सिंकाई करें। ${MEDICAL_DISCLAIMER_HI}`,
    }[lang];

    return {
      intent: 'ITCHY_SKIN_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  if (contains('good skin photo', 'good photo', 'take photo tips', 'మంచి ఫోటో', 'ఫోటో సలహా', 'अच्छी फोटो')) {
    const ans = {
      en: "To take a good skin photo: use bright natural daylight, hold your camera steady, focus directly on the affected skin area, and avoid shadows or blur.",
      te: "మంచి స్కిన్ ఫోటో తీయడానికి: సహజమైన వెలుతురు ఉపయోగించండి, కెమెరా కదలకుండా స్థిరంగా ఉంచండి, మరియు సమస్య ఉన్న ప్రాంతాన్ని స్పష్టంగా ఫోకస్ చేయండి.",
      hi: "अच्छी फोटो लेने के लिए: प्राकृतिक दिन की रोशनी का उपयोग करें, कैमरे को स्थिर रखें और प्रभावित क्षेत्र पर ध्यान केंद्रित करें।",
    }[lang];

    return {
      intent: 'PHOTO_TIPS_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  if (contains('when should i see a doctor', 'see a doctor', 'consult doctor', 'డాక్టర్ని ఎప్పుడు కలవాలి', 'డాక్టర్ ఎప్పుడు', 'डॉक्टर के पास कब जाना चाहिए')) {
    const ans = {
      en: `You should consult a doctor promptly if skin redness, pain, or swelling rapidly increases, or if you develop fever, pus discharge, bleeding, or spreading rashes. ${MEDICAL_DISCLAIMER_EN}`,
      te: `ఎరుపు, నొప్పి, వాపు వేగంగా పెరిగితే, లేదా జ్వరం, చీము, రక్తం స్రవించడం వంటి తీవ్రమైన లక్షణాలు ఉంటే వెంటనే డాక్టర్‌ను సంప్రదించాలి. ${MEDICAL_DISCLAIMER_TE}`,
      hi: `यदि लालिमा, दर्द या सूजन तेजी से बढ़ती है, या बुखार, मवाद, या बहने के लक्षण हों तो तुरंत डॉक्टर से मिलें। ${MEDICAL_DISCLAIMER_HI}`,
    }[lang];

    return {
      intent: 'WHEN_SEE_DOCTOR_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  if (contains('lighting', 'light', 'వెలుతురు', 'కాంతి', 'रोशनी')) {
    const ans = {
      en: "Good lighting allows the AI visual scanner to detect color tones, borders, and textures accurately without glare or deep shadows.",
      te: "మంచి వెలుతురు ఉండడం వల్ల AI స్కానర్ చర్మం రంగు, సరిహద్దులు మరియు అల్లికలను స్పష్టంగా గుర్తించగలుగుతుంది.",
      hi: "अच्छी रोशनी से AI स्कैनर त्वचा के रंग, सीमाओं और बनावट को बिना छाया के सही ढंग से पहचान पाता है।",
    }[lang];

    return {
      intent: 'LIGHTING_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  if (contains('how does skincare ai work', 'how app works', 'how it works', 'ఏలా పనిచేస్తుంది', 'ఎలా పని చేస్తుంది', 'कैसे काम करता है')) {
    const ans = {
      en: `SkinCare AI uses computer vision and symptom questionnaire analysis to provide preliminary screening guidance and connect you with healthcare support. ${MEDICAL_DISCLAIMER_EN}`,
      te: `స్కిన్‌కేర్ AI మీ ఫోటో మరియు లక్షణాల ఆధారంగా ప్రాథమిక స్క్రీనింగ్ సలహాలను అందిస్తుంది. ${MEDICAL_DISCLAIMER_TE}`,
      hi: `स्किनकेयर AI फोटो और लक्षणों के आधार पर प्रारंभिक सहायता प्रदान करता है। ${MEDICAL_DISCLAIMER_HI}`,
    }[lang];

    return {
      intent: 'HOW_APP_WORKS_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  // 4. CONTEXT-AWARE ROUTE SPECIFIC RESPONSES
  if (currentPath === '/scan' && contains('how', 'photo', 'camera', 'ఎలా', 'మంచి', 'कैस')) {
    const ans = {
      en: "On this Scan page: tap 'Take Photo' to open your camera or 'Upload Image' to choose a photo from gallery. Ensure good lighting!",
      te: "ఈ స్కాన్ పేజీలో: కెమెరా కోసం 'ఫోటో తీయండి' నొక్కండి లేదా 'అప్‌లోడ్ చేయండి' ఎంచుకోండి.",
      hi: "इस स्कैन पेज पर: कैमरा खोलने के लिए 'फोटो लो' पर टैप करें या गैलरी से फोटो चुनें।",
    }[lang];

    return {
      intent: 'PHOTO_TIPS_HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  if (contains('help', 'what can you do', 'సహాయం', 'మదత్', 'मदद', 'सहायता')) {
    const ans = {
      en: "I can help you scan your skin, open your reports, find nearby doctors, change language, or answer general skin care questions. Try asking: 'Scan my skin' or 'Open my reports'.",
      te: "నేను మీ స్కిన్ స్కాన్ చేయడం, రిపోర్టులు తెరవడం, డాక్టర్లను వెతకడం మరియు చర్మ సంరక్షణ ప్రశ్నలకు సమాధానమివ్వడంలో సహాయపడతాను. 'నా చర్మాన్ని తనిఖీ చేయండి' అని ప్రయత్నించండి.",
      hi: "मैं आपकी त्वचा स्कैन करने, रिपोर्ट खोलने, डॉक्टर ढूंढने और त्वचा देखभाल प्रश्नों का उत्तर देने में मदद कर सकता हूँ। 'मेरी त्वचा जांचो' बोलकर देखें।",
    }[lang];

    return {
      intent: 'HELP',
      spokenResponse: ans,
      displayText: ans,
      actionType: 'INFO',
    };
  }

  // FALLBACK UNKNOWN INTENT
  const fallback = {
    en: {
      spoken: "Sorry, I didn't quite catch that. You can try asking: 'Scan my skin', 'Open my reports', 'Find healthcare', or 'Read my result'.",
      display: "Sorry, I didn't understand that request. Try quick commands below!",
    },
    te: {
      spoken: "క్షమించండి, నాకు అర్థం కాలేదు. 'నా చర్మాన్ని తనిఖీ చేయండి', 'నా రిపోర్ట్స్', లేదా 'డాక్టర్ని వెతకండి' అని ప్రయత్నించండి.",
      display: "క్షమించండి, అర్థం కాలేదు. క్రింది కమాండ్లను ప్రయత్నించండి.",
    },
    hi: {
      spoken: "क्षमा करें, मुझे समझ नहीं आया। 'मेरी त्वचा जांचो', 'मेरी रिपोर्ट', या 'डॉक्टर ढूंढो' बोलकर देखें।",
      display: "क्षमा करें, समझ नहीं आया। नीचे दिए गए कमांड्स आज़माएं।",
    },
  }[lang];

  return {
    intent: 'UNKNOWN',
    spokenResponse: fallback.spoken,
    displayText: fallback.display,
    actionType: 'INFO',
  };
}
