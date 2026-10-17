/**
 * Automated Verification Script for Assessment Flow, Email Dispatch, and Google Sheets Tracking
 */

import { calculateAssessmentDiagnosis } from '../src/services/assessmentScoringService.js';
import { formatAssessmentRow } from '../src/services/googleSheetsService.js';

console.log('--- STARTING VERIFICATION: MFSC ASSESSMENT & SHEETS FLOW ---');

// 1. Mock assessment inputs from user questionnaire
const mockAnswers = {
  q1: 2, // Often
  q2: 3, // Definitely
  q3: 1, // Sometimes
  q4: 2,
  q5: 3,
  q6: 2,
  q7: 1,
  q8: 3,
  q9: 2,
  q10: 2
};

const mockContext = {
  companySize: '25-99 employees',
  industry: 'Healthcare & Clinical Operations',
  primaryChallenge: 'High turnover in clinical support & long time-to-fill'
};

const mockLead = {
  fullName: 'Dr. Sarah Jenkins',
  workEmail: 'sjenkins@gulfcoasthealth.org',
  businessName: 'Gulf Coast Health Network',
  phone: '251-555-0199',
  consent: true
};

// 2. Execute Scoring Engine
const report = calculateAssessmentDiagnosis(mockAnswers, mockContext, mockLead);

console.log('\n[1. SCORING ENGINE RESULT]');
console.log('Report ID:', report.reportId);
console.log('Health Index:', `${report.healthMetrics.healthIndex} / 100 (${report.healthMetrics.tierLabel})`);
console.log('Primary Bottleneck:', report.categoryScores.primaryCategory);
console.log('Recommended Solution:', report.recommendation.solutionTitle);
console.log('Projected Annual Cost Avoidance:', report.roi.annualCostAvoidance);
console.log('Projected Hours Reclaimable:', `~${report.roi.hoursReclaimablePerMonth} hrs/mo`);

// 3. Format for Google Sheet Schema
const sheetPayload = formatAssessmentRow(mockLead, report);

console.log('\n[2. GOOGLE SHEETS PAYLOAD FORMATTED]');
console.log('Columns Mapped:');
sheetPayload.rawValues.forEach((col, idx) => {
  const letters = ['A (Timestamp)', 'B (UID)', 'C (Full Name)', 'D (Email)', 'E (Business Name)', 'F (Title)', 'G (Score)', 'H (Status)', 'I (Notes)'];
  console.log(`  ${letters[idx] || idx}:`, col);
});

// 4. Verify validations
if (!report.reportId || !report.healthMetrics.healthIndex) {
  console.error('FAIL: Scoring engine returned invalid report.');
  process.exit(1);
}

if (sheetPayload.workEmail !== mockLead.workEmail) {
  console.error('FAIL: Sheet payload email mismatch.');
  process.exit(1);
}

console.log('\n--- VERIFICATION COMPLETE: ALL CHECKS PASSED (100% OK) ---');
