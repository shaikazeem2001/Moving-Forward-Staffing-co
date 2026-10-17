/**
 * MFSC Production - Gmail API / OAuth2 & Google Sheets Dispatcher Server
 * 
 * Implements:
 * 1. Nodemailer OAuth2 transport via Google Cloud Console credentials
 * 2. Google Sheets API v4 append service via Service Account
 * 
 * Environment variables expected (in .env or deployment runtime):
 * - EMAIL_USER: The sending Gmail address (e.g., admin@mfscsolutions.com or shaikazeemcse@gmail.com)
 * - CLIENT_ID: Google Cloud OAuth 2.0 Client ID
 * - CLIENT_SECRET: Google Cloud OAuth 2.0 Client Secret
 * - REFRESH_TOKEN: Google Cloud OAuth 2.0 Refresh Token
 * - ASSESSMENT_SHEET_ID: 1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg
 * - GOOGLE_SERVICE_ACCOUNT_KEY: Raw JSON string or path to service-account.json
 */

import nodemailer from 'nodemailer';
import { google } from 'googleapis';
import dotenv from 'dotenv';

dotenv.config();

/**
 * 1. Initialize Nodemailer OAuth2 Transporter for Gmail API
 */
export function createOAuth2Transporter() {
  const { EMAIL_USER, CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN } = process.env;

  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    console.warn('[Gmail OAuth2] Missing OAuth credentials in environment.');
    return null;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      type: 'OAuth2',
      user: EMAIL_USER || 'shaikazeemcse@gmail.com',
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      refreshToken: REFRESH_TOKEN,
    },
  });

  return transporter;
}

/**
 * Send Assessment Diagnosis Email via Gmail OAuth2 Transporter
 */
export async function sendAssessmentEmailOAuth2({
  userEmail,
  userName,
  businessName,
  reportId,
  healthIndex,
  tierLabel,
  primaryCategory,
  recommendedSolution,
  annualCostAvoidance,
  hoursReclaimable,
  htmlContent,
  bodyText
}) {
  const transporter = createOAuth2Transporter();
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'shaikazeemcse@gmail.com';
  const senderEmail = process.env.EMAIL_USER || adminEmail;

  const mailOptions = {
    from: `"Moving Forward Solutions Co." <${senderEmail}>`,
    to: userEmail,
    cc: adminEmail,
    subject: `Confidential Workforce Assessment Diagnosis: ${businessName} (${reportId})`,
    text: bodyText,
    html: htmlContent
  };

  if (!transporter) {
    console.log('[Gmail OAuth2] Simulation mode: Transporter not configured.');
    return { success: false, reason: 'Credentials not provided' };
  }

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('[Gmail OAuth2] Email dispatched successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('[Gmail OAuth2] Delivery error:', error);
    throw error;
  }
}

/**
 * 2. Append Assessment Record directly to Google Sheets via Service Account
 */
export async function appendAssessmentRecordToGoogleSheets(userData, assessmentData) {
  const sheetId = process.env.ASSESSMENT_SHEET_ID || '1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg';
  const serviceAccountRaw = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;

  if (!serviceAccountRaw) {
    console.warn('[Google Sheets Service Account] GOOGLE_SERVICE_ACCOUNT_KEY not provided.');
    return { success: false, reason: 'Missing Service Account Key' };
  }

  try {
    const credentials = JSON.parse(serviceAccountRaw);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Sheet1!B:J',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          new Date().toISOString(),
          userData.uid || 'N/A',
          userData.displayName || userData.fullName || 'N/A',
          userData.email || userData.workEmail,
          userData.businessName || 'N/A',
          assessmentData.title || 'Workforce Diagnostic',
          assessmentData.score || assessmentData.healthIndex,
          'Completed',
          assessmentData.feedback || assessmentData.notes || ''
        ]],
      },
    });

    console.log('[Google Sheets API] Row appended successfully:', response.data.updates);
    return { success: true, updates: response.data.updates };
  } catch (error) {
    console.error('[Google Sheets API] Append error:', error);
    throw error;
  }
}
