import { SkinReport, Clinic, SkinAssessment } from '../types';

const REPORTS_STORAGE_KEY = 'skincare_ai_reports_history';

// Initial sample demo reports
const INITIAL_DEMO_REPORTS: SkinReport[] = [
  {
    id: 'REP-2026-0925-01',
    date: '25 Sep 2026',
    status: 'Completed',
    conditionName: 'Eczema / Mild Dermatitis (Demo Result)',
    confidenceScore: '84% (Simulated Demo)',
    explanation: 'The AI image pattern suggests possible localized skin dryness, redness, or surface irritation consistent with mild eczema or contact dermatitis.',
    recommendation: 'Keep skin moisturized with gentle unfragranced cream. Avoid harsh chemical soaps. If redness or itchiness persists for more than 5 days, consult a dermatologist.',
    basicCare: [
      'Apply gentle moisturizer twice daily',
      'Clean affected area with lukewarm water',
      'Avoid tight synthetic clothing over the skin area'
    ],
    whenToSeekHelp: [
      'If skin begins to ooze, bleed, or crust over',
      'If severe pain or spreading inflammation develops',
      'If symptoms fail to improve after 1 week'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
    qualityScore: 'Good',
    isDemo: true
  }
];

export function getSavedReports(): SkinReport[] {
  try {
    const raw = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_REPORTS));
      return INITIAL_DEMO_REPORTS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse reports history from localStorage', err);
    return INITIAL_DEMO_REPORTS;
  }
}

export function saveReport(report: SkinReport): void {
  const reports = getSavedReports();
  const updated = [report, ...reports];
  localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(updated));
}

export function getReportById(id: string): SkinReport | undefined {
  const reports = getSavedReports();
  return reports.find(r => r.id === id);
}

/**
 * Isolated mock AI screening service.
 * Combines image + questionnaire assessment context.
 */
export async function mockSkinScreening(imageDataUrl: string, assessment?: SkinAssessment): Promise<SkinReport> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2500));

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const reportId = `REP-${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

  let condition = 'Dry Skin Rash / Contact Irritation (Demo Result)';
  let explanation = 'The screening algorithm combined image visual features with your questionnaire context (reported symptoms, duration, and triggers). Visual pattern suggests surface epidermal irritation consistent with contact dermatitis or localized eczema.';

  if (assessment?.warningSigns?.fever || assessment?.hasUrgentWarning) {
    condition = 'Acute Skin Irritation with Systemic Symptoms (Urgent Medical Flag)';
    explanation = 'CRITICAL ASSESSMENT NOTE: Your reported symptoms include warning signs (such as fever, difficulty breathing, or rapid spread). Immediate in-person medical evaluation by a qualified doctor is strongly advised.';
  } else if (assessment?.symptoms.includes('Blisters') || assessment?.symptoms.includes('Pus/discharge')) {
    condition = 'Localized Blistering / Possible Superficial Infection (Demo Result)';
    explanation = 'Image analysis and questionnaire findings indicate localized fluid-filled blisters or discharge. Keep clean and avoid popping blisters.';
  }

  const newReport: SkinReport = {
    id: reportId,
    date: dateStr,
    status: 'Completed',
    conditionName: condition,
    confidenceScore: '88% (Simulated Demo)',
    explanation,
    recommendation: assessment?.hasUrgentWarning
      ? 'URGENT: Please visit the nearest primary health center or hospital immediately. Do not rely solely on preliminary online screening.'
      : 'Maintain area cleanliness, avoid scratching, and use mild moisturizers. If symptoms do not improve, consult a dermatologist.',
    basicCare: [
      'Keep the affected area clean with mild soap and water.',
      'Avoid scratching, rubbing, or using harsh chemical products.',
      'Monitor for changes in size or color over 3 days.'
    ],
    whenToSeekHelp: [
      'If rash spreads rapidly or pain increases severely.',
      'If fever, pus, or heavy bleeding develops.',
      'If difficulty breathing or face swelling occurs.'
    ],
    imageUrl: imageDataUrl || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
    qualityScore: 'Good',
    isDemo: true,
    assessment
  };

  saveReport(newReport);
  return newReport;
}

export const SAMPLE_CLINICS: Clinic[] = [
  {
    id: 'c1',
    name: 'Apollo TeleHealth & Skin Care Clinic',
    doctorName: 'Dr. Ramesh Chandra, MD Dermatology',
    type: 'Dermatology & General Healthcare',
    address: 'Main Road, Near Bus Station, District Health Center',
    phone: '+91 98765 43210',
    distance: '3.2 km away',
    timings: 'Mon - Sat: 9:00 AM - 6:00 PM',
    rating: 4.8
  },
  {
    id: 'c2',
    name: 'Government Primary Health Centre (PHC)',
    doctorName: 'Dr. S. Lakshmi, MBBS',
    type: 'Government Public Health Center',
    address: 'Rural Healthcare Hub, Sector 4',
    phone: '+91 94400 11223',
    distance: '1.8 km away',
    timings: 'Mon - Sun: 24 Hours Emergency Service',
    rating: 4.6
  }
];
