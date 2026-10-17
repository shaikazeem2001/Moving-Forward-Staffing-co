/**
 * Google Sheets Assessment Tracker Service for Moving Forward Solutions Company
 * 
 * Synchronizes user assessment submissions directly to the official Google Sheet:
 * Sheet URL: https://docs.google.com/spreadsheets/d/1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg/edit
 * Sheet ID: 1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg
 *
 * Supports:
 * 1. Google Apps Script Webhook (Instant, 0-server, secure)
 * 2. Backend Cloud API (Service Account / REST)
 * 3. Firestore / Local storage persistence fallback
 */

import { db } from './firebase.js';
import { collection, addDoc } from 'firebase/firestore';

const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : (typeof process !== 'undefined' && process.env ? process.env : {});

export const ASSESSMENT_SHEET_ID = env.VITE_ASSESSMENT_SHEET_ID || env.ASSESSMENT_SHEET_ID || '1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg';
export const ASSESSMENT_SHEET_WEBHOOK_URL = env.VITE_ASSESSMENT_SHEET_WEBHOOK_URL || env.ASSESSMENT_SHEET_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbwyxuwMukoHE--F87BSLA3uX_87x-g6nfi4YFoRtue6OWh7aiXf02UmlzTCkZ5qsr_Q/exec';

const SHEETS_BACKLOG_KEY = 'mfsc_assessment_sheets_backlog';

/**
 * Format assessment submission into standardized Google Sheet row columns:
 * [Timestamp, UserID/Session, Full Name, Work Email, Business Name, Assessment Title, Score, Status, Feedback/Notes]
 */
export function formatAssessmentRow(lead, report) {
  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const uid = lead.uid || `anon_${Date.now().toString(36)}`;
  const fullName = lead.fullName || 'Anonymous Leader';
  const workEmail = lead.workEmail || 'N/A';
  const businessName = lead.businessName || 'Organization';
  const authProvider = lead.authProvider || lead.businessName || 'Web Diagnostic';
  const assessmentTitle = report?.recommendation?.solutionTitle || 'Workforce Strategy Diagnostic';
  const score = report?.healthMetrics?.healthIndex ? `${report.healthMetrics.healthIndex}%` : 'N/A';
  const tier = report?.healthMetrics?.tierLabel || 'N/A';
  const bottleneck = report?.categoryScores?.primaryCategory || 'N/A';
  const annualSavings = report?.roi?.annualCostAvoidance || '$0';
  const status = 'Completed';
  const phone = lead.phoneNumber || lead.phone || 'N/A';

  const notes = `Company: ${businessName} | Phone: ${phone} | Bottleneck: ${bottleneck} | Est. Cost Avoidance: ${annualSavings}/yr | Tier: ${tier} | Report ID: ${report?.reportId || 'N/A'}`;

  return {
    timestamp,
    uid,
    fullName,
    workEmail,
    businessName,
    authProvider,
    title: assessmentTitle,
    score,
    status,
    notes,
    rawValues: [
      timestamp,
      uid,
      fullName,
      workEmail,
      authProvider,
      assessmentTitle,
      score,
      status,
      notes
    ]
  };
}

/**
 * Appends assessment record to Google Sheet Tracker
 */
export async function appendAssessmentRecord(lead, report) {
  const payload = formatAssessmentRow(lead, report);

  console.log('[Google Sheets Tracker] Initiating sync for:', payload.workEmail);

  // 1. Primary: If Webhook URL is configured in .env, POST directly to Google Apps Script
  if (ASSESSMENT_SHEET_WEBHOOK_URL) {
    try {
      // NOTE: Using text/plain with no-cors avoids browser CORS preflight OPTIONS rejection
      await fetch(ASSESSMENT_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });
      console.log('[Google Sheets Tracker] Dispatched directly to Google Apps Script Webhook');
      return { success: true, method: 'webhook' };
    } catch (err) {
      console.warn('[Google Sheets Tracker] Webhook error:', err);
    }
  }

  // 2. Secondary: Store in Firebase Cloud Firestore collection 'assessment_sheet_submissions'
  if (db) {
    try {
      await addDoc(collection(db, 'assessment_sheet_submissions'), {
        ...payload,
        sheetId: ASSESSMENT_SHEET_ID,
        createdAt: new Date().toISOString()
      });
      console.log('[Google Sheets Tracker] Stored in Firestore assessment_sheet_submissions queue');
    } catch (dbErr) {
      console.warn('[Google Sheets Tracker] Firestore notice:', dbErr.message);
    }
  }

  // 3. Fallback: Retain in browser localStorage backlog
  try {
    const rawBacklog = localStorage.getItem(SHEETS_BACKLOG_KEY);
    const backlog = rawBacklog ? JSON.parse(rawBacklog) : [];
    backlog.unshift(payload);
    localStorage.setItem(SHEETS_BACKLOG_KEY, JSON.stringify(backlog.slice(0, 100)));
  } catch (storageErr) {
    console.warn('[Google Sheets Tracker] Local backlog notice:', storageErr);
  }

  return { success: true, method: 'local_and_firestore' };
}
