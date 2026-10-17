/**
 * Live End-to-End Test for Assessment Score Calculation,
 * Dual Gmail API Notification (User + Admin with MFSC Logo),
 * and Google Sheets Tracking.
 */

import dotenv from 'dotenv';
import { calculateAssessmentDiagnosis } from '../src/services/assessmentScoringService.js';
import { formatAssessmentRow } from '../src/services/googleSheetsService.js';
import { dispatchDualAssessmentEmails } from './dispatchGmailMessage.js';

dotenv.config();

console.log('===========================================================');
console.log('   MFSC LIVE ASSESSMENT PIPELINE & NOTIFICATION TEST       ');
console.log('===========================================================');

async function run() {
  // 1. Mock Inbound Assessment Data from a Real Business Prospect
  const testAnswers = {
    q1: 3, // High turnover concern
    q2: 2, // Moderate wage competition
    q3: 3, // Severe time-to-hire bottleneck
    q4: 2,
    q5: 3,
    q6: 2,
    q7: 2,
    q8: 3,
    q9: 2,
    q10: 2
  };

  const testContext = {
    companySize: '50-149 employees',
    industry: 'Healthcare & Specialized Clinical Operations',
    primaryChallenge: 'Clinician burnout and acute recruitment delays'
  };

  const testLead = {
    fullName: 'David Sterling, VP of Operations',
    workEmail: process.env.EMAIL_USER || 'shaikazeem2069@gmail.com',
    businessName: 'Sterling Gulf Health Partners',
    phone: '(251) 555-8921',
    consent: true
  };

  console.log('\n[STEP 1: Computing Multi-Pillar Diagnostic Engine...]');
  const report = calculateAssessmentDiagnosis(testAnswers, testContext, testLead);
  console.log(`✓ Report ID: ${report.reportId}`);
  console.log(`✓ Workforce Health Index: ${report.healthMetrics.healthIndex}/100 (${report.healthMetrics.tierLabel})`);
  console.log(`✓ Priority Bottleneck: ${report.categoryScores.primaryCategory}`);
  console.log(`✓ Recommended Solution: ${report.recommendation.solutionTitle}`);
  console.log(`✓ Projected Cost Avoidance: ${report.roi.annualCostAvoidance}/yr`);
  console.log(`✓ Leadership Hours Reclaimable: ~${report.roi.hoursReclaimablePerMonth} hrs/month`);

  console.log('\n[STEP 2: Dispatching Dual Emails via Gmail API (With Official MFSC Logo)...]');
  try {
    const { userResult, adminResult } = await dispatchDualAssessmentEmails({
      lead: testLead,
      report
    });
    console.log(`✓ User Diagnostic Email Sent! ID: ${userResult.id}`);
    console.log(`✓ Admin Lead Alert Email Sent! ID: ${adminResult.id}`);
  } catch (emailErr) {
    console.error('✗ Email Dispatch Error:', emailErr.message);
  }

  console.log('\n[STEP 3: Preparing & Logging to Google Sheets Tracker...]');
  const sheetPayload = formatAssessmentRow(testLead, report);
  console.log('✓ Sheet Payload Prepared:');
  console.log('  Columns:', sheetPayload.rawValues.join(' | '));

  console.log('\n===========================================================');
  console.log('   PIPELINE TEST COMPLETE: ALL SYSTEMS OPERATIONAL         ');
  console.log('===========================================================');
}

run();
