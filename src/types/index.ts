export type Language = 'en' | 'te' | 'hi';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  mobile?: string;
  preferredLanguage?: Language;
  village?: string;
  createdAt?: string;
}

export interface SkinAssessment {
  ageGroup: string;
  gender?: string;
  locations: string[];
  duration: string;
  isChanging: string;
  symptoms: string[];
  severity: 'Mild' | 'Moderate' | 'Severe';
  painScale?: number;
  triggers: string[];
  history: {
    experiencedBefore: string;
    hasAllergies: string;
    familyHistory: string;
  };
  previousTreatment: string[];
  warningSigns: {
    spreadingRapidly: boolean;
    severePain: boolean;
    significantSwelling: boolean;
    heavyBleeding: boolean;
    pusDischarge: boolean;
    fever: boolean;
    difficultyBreathing: boolean;
    faceSwelling: boolean;
  };
  hasUrgentWarning: boolean;
}

export interface SkinReport {
  id: string;
  date: string;
  status: 'Completed' | 'Pending';
  conditionName: string;
  confidenceScore: string;
  explanation: string;
  recommendation: string;
  basicCare: string[];
  whenToSeekHelp: string[];
  imageUrl: string;
  qualityScore: 'Good' | 'Fair' | 'Poor';
  isDemo: boolean;
  assessment?: SkinAssessment;
}

export interface ImageCheckStatus {
  detected: boolean;
  lightingOk: boolean;
  clarityOk: boolean;
  overallOk: boolean;
  message: string;
}

export interface Clinic {
  id: string;
  name: string;
  doctorName: string;
  type: string;
  address: string;
  phone: string;
  distance: string;
  timings: string;
  rating: number;
}
