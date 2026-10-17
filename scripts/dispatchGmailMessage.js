/**
 * Gmail REST API Dispatcher for Moving Forward Solutions Company
 * 
 * Uses Google OAuth2 Refresh Token to generate fresh access tokens on the fly
 * and dispatches emails via Google's official HTTPS REST API (Port 443).
 * 
 * Features:
 * - RFC 2046 compliant multipart/related structure
 * - Official MFSC circular logo embedded via Content-ID <mfsc_logo>
 * - Clean executive HTML and rich plain text fallback
 */

import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';

dotenv.config();

/**
 * Exchanges the Refresh Token for a fresh Google OAuth2 Access Token
 */
export async function getAccessToken() {
  const { CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN } = process.env;

  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    throw new Error('Missing Google OAuth2 credentials in environment.');
  }

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type: 'refresh_token'
    })
  });

  const data = await response.json();

  if (data.error) {
    throw new Error(`Google OAuth error: ${data.error_description || data.error}`);
  }

  return data.access_token;
}

/**
 * Encodes an email into base64url standard (RFC 2822 / RFC 2046) required by Gmail API,
 * with the official MFSC circular logo attached inline as Content-ID <mfsc_logo>.
 */
export function createRawEmail({ to, from, subject, html, text }) {
  const logoPath = path.resolve(process.cwd(), 'public/team/Brand Identity/Logo Family/MFSC LOGO WITH BACKGROUND 2.PNG');
  let logoBase64 = null;
  if (fs.existsSync(logoPath)) {
    const rawLogo = fs.readFileSync(logoPath);
    // Split into 76-character chunks per RFC 2045
    const chunkMatches = rawLogo.toString('base64').match(/.{1,76}/g);
    logoBase64 = chunkMatches ? chunkMatches.join('\r\n') : rawLogo.toString('base64');
  }

  const relatedBoundary = `==_MFSC_Related_${Date.now()}_==`;
  const altBoundary = `==_MFSC_Alt_${Date.now()}_==`;

  const headers = [
    `From: ${from}`,
    `To: ${to}`,
    `Subject: =?UTF-8?B?${Buffer.from(subject).toString('base64')}?=`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/related; type="text/html"; boundary="${relatedBoundary}"`
  ].join('\r\n');

  let body = [
    `--${relatedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    ``,
    `--${altBoundary}`,
    `Content-Type: text/plain; charset=utf-8`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    text || '',
    ``,
    `--${altBoundary}`,
    `Content-Type: text/html; charset=utf-8`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    html || '',
    ``,
    `--${altBoundary}--`,
    ``
  ].join('\r\n');

  if (logoBase64) {
    const attachment = [
      `--${relatedBoundary}`,
      `Content-Type: image/png; name="MFSC_LOGO.PNG"`,
      `Content-Transfer-Encoding: base64`,
      `Content-ID: <mfsc_logo>`,
      `Content-Disposition: inline; filename="MFSC_LOGO.PNG"`,
      ``,
      logoBase64,
      ``
    ].join('\r\n');
    body += attachment;
  }

  body += `--${relatedBoundary}--`;

  const rawMessage = `${headers}\r\n\r\n${body}`;

  // Base64URL encoding (RFC 4648)
  return Buffer.from(rawMessage)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

import { 
  generateUserAssessmentEmailHtml,
  generateUserAssessmentEmailText,
  generateAdminLeadAlertEmailHtml,
  generateAdminLeadAlertEmailText,
  generateCalendarInviteClientEmailHtml,
  generateCalendarInviteAdminEmailHtml,
  generateCalendarInviteEmailText
} from '../src/services/assessmentEmailTemplates.js';

/**
 * Sends an email directly via the Gmail REST API v1
 */
export async function sendGmailMessage({ to, subject, html, text }) {
  const senderEmail = process.env.EMAIL_USER || 'shaikazeem2069@gmail.com';
  const accessToken = await getAccessToken();

  const raw = createRawEmail({
    from: `"Moving Forward Solutions Co." <${senderEmail}>`,
    to,
    subject,
    html,
    text
  });

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ raw })
  });

  const result = await response.json();

  if (result.error) {
    throw new Error(`Gmail API Error: ${result.error.message}`);
  }

  return result;
}

/**
 * Dispatches both the User Diagnostic Report and the Admin Lead Alert via Gmail API
 */
export async function dispatchDualAssessmentEmails({ lead, report }) {
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.EMAIL_USER || 'shaikazeem2069@gmail.com';
  const senderEmail = process.env.EMAIL_USER || 'shaikazeem2069@gmail.com';

  const templateParams = {
    userName: lead.fullName,
    businessName: lead.businessName,
    userEmail: lead.workEmail,
    phone: lead.phone,
    reportId: report.reportId,
    healthIndex: report.healthMetrics.healthIndex,
    tierLabel: report.healthMetrics.tierLabel,
    primaryCategory: report.categoryScores.primaryCategory,
    recommendedSolution: report.recommendation.solutionTitle,
    annualCostAvoidance: report.roi.annualCostAvoidance,
    hoursReclaimable: report.roi.hoursReclaimablePerMonth
  };

  // 1. Generate User Templates
  const userHtml = generateUserAssessmentEmailHtml(templateParams);
  const userText = generateUserAssessmentEmailText(templateParams);

  // 2. Generate Admin Templates
  const adminHtml = generateAdminLeadAlertEmailHtml(templateParams);
  const adminText = generateAdminLeadAlertEmailText(templateParams);

  // 3. Send to User
  console.log(`[Gmail Dispatcher] Sending diagnostic report to client: ${lead.workEmail}...`);
  const userResult = await sendGmailMessage({
    to: lead.workEmail,
    subject: `Your Workforce Strategy Diagnostic Report: ${lead.businessName} (${report.reportId})`,
    html: userHtml,
    text: userText
  });
  console.log(`✓ User report sent via Gmail API! Message ID: ${userResult.id}`);

  // 4. Send to Admin (deliver to both configured admin recipients if different)
  console.log(`[Gmail Dispatcher] Sending executive lead alert to admin: ${adminEmail}...`);
  const adminResult = await sendGmailMessage({
    to: adminEmail,
    subject: `🚨 NEW ASSESSMENT LEAD: ${lead.businessName} — Health Score ${report.healthMetrics.healthIndex}/100`,
    html: adminHtml,
    text: adminText
  });
  console.log(`✓ Admin alert sent via Gmail API! Message ID: ${adminResult.id}`);

  // If EMAIL_USER and ADMIN_NOTIFICATION_EMAIL are different (e.g., shaikazeem2069 vs shaikazeemcse), also ensure both get notified
  if (senderEmail && senderEmail.toLowerCase() !== adminEmail.toLowerCase()) {
    try {
      console.log(`[Gmail Dispatcher] Also sending copy to primary admin: ${senderEmail}...`);
      await sendGmailMessage({
        to: senderEmail,
        subject: `🚨 NEW ASSESSMENT LEAD: ${lead.businessName} — Health Score ${report.healthMetrics.healthIndex}/100`,
        html: adminHtml,
        text: adminText
      });
      console.log(`✓ Copy sent to primary admin ${senderEmail}`);
    } catch (e) {
      console.warn(`[Gmail Dispatcher] Note on secondary copy:`, e.message);
    }
  }

  return { userResult, adminResult };
}

/**
 * Dispatches Strategy Consultation Calendar Booking Emails via Gmail API
 */
export async function dispatchCalendarInviteGmailMessage({
  userEmail,
  userName = 'Client Partner',
  serviceName = 'Workforce Strategy Consultation',
  date = '2026-09-22',
  time = '10:30 AM',
  phone = '(251) 286-4806',
  companyName = 'Client Enterprise',
  notes = 'Strategy assessment call'
}) {
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.EMAIL_USER || 'shaikazeem2069@gmail.com';

  const clientHtml = generateCalendarInviteClientEmailHtml({
    userName,
    userEmail,
    serviceName,
    date,
    time,
    phone,
    companyName,
    notes
  });

  const clientText = generateCalendarInviteEmailText({
    userName,
    userEmail,
    serviceName,
    date,
    time,
    phone,
    companyName,
    notes,
    adminEmail
  });

  const adminHtml = generateCalendarInviteAdminEmailHtml({
    userName,
    userEmail,
    serviceName,
    date,
    time,
    phone,
    companyName,
    notes,
    adminEmail
  });

  console.log(`[Gmail Dispatcher] Sending consultation confirmation to client: ${userEmail}...`);
  const clientResult = await sendGmailMessage({
    to: userEmail,
    subject: `Confirmed: ${serviceName} with Moving Forward Solutions Co.`,
    html: clientHtml,
    text: clientText
  });
  console.log(`✓ Consultation confirmation sent to client! Message ID: ${clientResult.id}`);

  console.log(`[Gmail Dispatcher] Sending consultation alert to admin: ${adminEmail}...`);
  const adminResult = await sendGmailMessage({
    to: adminEmail,
    subject: `🚨 NEW STRATEGY CALL: ${userName} (${companyName || 'Private Enterprise'}) — ${date} at ${time}`,
    html: adminHtml,
    text: clientText
  });
  console.log(`✓ Consultation alert sent to admin! Message ID: ${adminResult.id}`);

  return { clientResult, adminResult };
}
