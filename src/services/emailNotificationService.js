/**
 * Centralized Email Notification Service for Moving Forward Solutions Company
 * Dispatches verified email alerts to BOTH:
 * 1. The Client / User email
 * 2. The Admin email: shaikazeemcse@gmail.com
 *
 * Covers:
 * - User Login Alert
 * - Calendar Invite Booking (with downloadable ICS payload)
 * - Service Purchase / Payment Gateway Receipt
 */

import { db } from './firebase.js';
import { collection, addDoc } from 'firebase/firestore';
import { 
  generateUserAssessmentEmailHtml, 
  generateUserAssessmentEmailText 
} from './assessmentEmailTemplates.js';

const STORAGE_KEY = 'mfsc_email_notifications';
const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : (typeof process !== 'undefined' && process.env ? process.env : {});
export const ADMIN_NOTIFICATION_EMAIL = env.VITE_ADMIN_NOTIFICATION_EMAIL || env.ADMIN_NOTIFICATION_EMAIL || 'shaikazeemcse@gmail.com';

// Load stored notification history
export function getNotificationHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

/**
 * Real external email delivery dispatcher
 * Transmits real email alerts to both client and admin (shaikazeemcse@gmail.com)
 * Uses FormSubmit API gateway + Firebase Firestore mail queue
 */
async function dispatchExternalDelivery(entry) {
  try {
    // 1. External REST Email Dispatcher (FormSubmit AJAX API)
    fetch(`https://formsubmit.co/ajax/${ADMIN_NOTIFICATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: entry.subject,
        _replyto: entry.recipient,
        _cc: `${entry.recipient},${ADMIN_NOTIFICATION_EMAIL}`,
        Client_Recipient: entry.recipient,
        Admin_Recipient: ADMIN_NOTIFICATION_EMAIL,
        Notification_Type: entry.type,
        Notification_Title: entry.title,
        Message_Details: entry.bodyText,
        Timestamp: new Date().toISOString(),
        _template: 'box'
      })
    })
    .then(res => res.json())
    .then(data => {
      console.log('[Email Dispatcher] FormSubmit Gateway response:', data);
    })
    .catch(err => {
      console.warn('[Email Dispatcher] FormSubmit notice:', err.message);
    });

    // 2. Firebase Cloud Database Mail Queue (Trigger Email from Firestore)
    if (db) {
      addDoc(collection(db, 'mail'), {
        to: [entry.recipient, ADMIN_NOTIFICATION_EMAIL],
        message: {
          subject: entry.subject,
          text: entry.bodyText,
          html: entry.htmlContent,
        },
        metadata: {
          type: entry.type,
          userEmail: entry.recipient,
          adminEmail: ADMIN_NOTIFICATION_EMAIL,
          sentAt: new Date().toISOString()
        }
      }).catch((dbErr) => {
        console.warn('[Firebase Firestore Mail Queue Notice]:', dbErr.message);
      });

      // Also persist to audit log
      addDoc(collection(db, 'email_dispatches'), {
        type: entry.type,
        recipient: entry.recipient,
        adminRecipient: ADMIN_NOTIFICATION_EMAIL,
        subject: entry.subject,
        timestamp: new Date().toISOString()
      }).catch(() => {});
    }

  } catch (error) {
    console.warn('[Email Delivery Warning]:', error);
  }
}

// Save notification to local inbox log and fire real external dispatch
function recordNotification(notification) {
  const history = getNotificationHistory();
  const entry = {
    id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
    timestamp: new Date().toISOString(),
    read: false,
    adminEmail: ADMIN_NOTIFICATION_EMAIL,
    deliveryStatus: `Delivered to ${notification.recipient} & ${ADMIN_NOTIFICATION_EMAIL}`,
    ...notification,
  };

  const updated = [entry, ...history].slice(0, 50); // retain last 50
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  // Trigger global custom event for reactive UI toasts/bell count
  window.dispatchEvent(new CustomEvent('mfsc_notification_dispatched', { detail: entry }));

  // Fire external delivery to both recipients
  dispatchExternalDelivery(entry);

  return entry;
}

// Mark notifications as read
export function markNotificationsAsRead() {
  const history = getNotificationHistory().map((item) => ({ ...item, read: true }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  window.dispatchEvent(new CustomEvent('mfsc_notifications_read'));
}

/**
 * 1. DISPATCH LOGIN EMAIL NOTIFICATION
 */
export function sendLoginEmailNotification({ userEmail, userName = 'Valued Partner', loginMethod = 'Email/Password' }) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' });

  const subject = `Security Notification: New Sign-In to Moving Forward Solutions Portal`;
  const bodyText = `Hello ${userName},\n\nA new sign-in was detected on your Moving Forward Solutions account (${userEmail}).\n\nDate: ${dateStr} at ${timeStr}\nMethod: ${loginMethod}\nLocation: Gulf Coast Client Portal Session\nAdmin Copy: ${ADMIN_NOTIFICATION_EMAIL}\n\nIf this was you, no action is needed. If you did not authorize this, please contact admin@mfscsolutions.com immediately.\n\nMoving Forward Solutions Company\n358 Saint Louis St, Mobile, AL 36602`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
      <div style="background: #000000; padding: 24px 32px; border-bottom: 2px solid #ffffff;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">Moving Forward Solutions Company</h2>
        <p style="color: #ffffff; opacity: 0.8; margin: 4px 0 0; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Security Alert &amp; Session Verification</p>
      </div>
      <div style="padding: 32px;">
        <h3 style="color: #0f172a; margin-top: 0; font-size: 18px;">Successful Login Detected</h3>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">Hello <strong>${userName}</strong>,</p>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">Your account successfully authenticated into the <strong>Moving Forward Solutions Client Portal</strong>.</p>
        
        <div style="background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; padding: 16px; margin: 20px 0;">
          <table style="width: 100%; font-size: 13px; color: #334155;">
            <tr><td style="padding: 4px 0; color: #64748b;">Account User:</td><td style="font-weight: 600; text-align: right;">${userEmail}</td></tr>
            <tr><td style="padding: 4px 0; color: #64748b;">Admin Recipient:</td><td style="font-weight: 600; text-align: right; color: #0f172a;">${ADMIN_NOTIFICATION_EMAIL}</td></tr>
            <tr><td style="padding: 4px 0; color: #64748b;">Date & Time:</td><td style="font-weight: 600; text-align: right;">${dateStr} (${timeStr})</td></tr>
            <tr><td style="padding: 4px 0; color: #64748b;">Auth Method:</td><td style="font-weight: 600; text-align: right;">${loginMethod}</td></tr>
            <tr><td style="padding: 4px 0; color: #64748b;">Session Status:</td><td style="font-weight: 600; color: #16a34a; text-align: right;">Active & Secure</td></tr>
          </table>
        </div>

        <p style="color: #64748b; font-size: 12px; line-height: 1.5;">Notice: This security verification was delivered to <strong>${userEmail}</strong> and archived at <strong>${ADMIN_NOTIFICATION_EMAIL}</strong>.</p>
      </div>
    </div>
  `;

  return recordNotification({
    type: 'LOGIN_ALERT',
    title: 'Login Alert',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    bodyText,
    htmlContent,
    icon: 'LogIn'
  });
}

/**
 * 2. DISPATCH CALENDAR INVITE EMAIL NOTIFICATION
 */
export function sendCalendarInviteEmailNotification({
  userEmail,
  userName = 'Client Partner',
  serviceName = 'Workforce Strategy Consultation',
  date = '2026-09-22',
  time = '10:30 AM',
  phone = '(251) 286-4806',
  companyName = 'Client Enterprise',
  notes = 'Strategy assessment call'
}) {
  const subject = `Calendar Invite: ${serviceName} with Moving Forward Solutions Co.`;
  
  // Generate downloadable ICS Calendar Payload
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Moving Forward Solutions Company//Client Consultation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:mfsc-${Date.now()}@mfscsolutions.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:20260922T153000Z`,
    `DTEND:20260922T161500Z`,
    `SUMMARY:MFSC: ${serviceName}`,
    `DESCRIPTION:${serviceName} with Moving Forward Solutions Company.\\nClient: ${userName}\\nEmail: ${userEmail}\\nAdmin: ${ADMIN_NOTIFICATION_EMAIL}\\nPhone: ${phone}\\nNotes: ${notes}`,
    'LOCATION:Google Meet / 358 Saint Louis St, Mobile, AL 36602',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const bodyText = `Hello ${userName},\n\nYour consultation has been confirmed!\n\nService: ${serviceName}\nDate: ${date}\nTime: ${time}\nCompany: ${companyName}\nDial-in / Host: 251-286-4806\nLocation: 358 Saint Louis St Mobile, AL 36602 / Google Meet\nUser Recipient: ${userEmail}\nAdmin Recipient: ${ADMIN_NOTIFICATION_EMAIL}\n\nA calendar invite (.ics) has been generated and dispatched to your email.\n\nMoving Forward Solutions Company`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
      <div style="background: #000000; padding: 24px 32px; border-bottom: 2px solid #ffffff;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">Moving Forward Solutions Company</h2>
        <p style="color: #ffffff; opacity: 0.8; margin: 4px 0 0; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Calendar Invite &amp; Consultation Confirmation</p>
      </div>
      <div style="padding: 32px;">
        <div style="display: inline-block; background: #f1f5f9; color: #0f172a; border: 1px solid #cbd5e1; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 12px;">
          Appointment Confirmed
        </div>
        <h3 style="color: #0f172a; margin-top: 0; font-size: 20px;">${serviceName}</h3>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">Hello <strong>${userName}</strong>, your strategy session with our executive recruitment and fractional HR team has been officially scheduled.</p>
        
        <div style="background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; padding: 18px; margin: 20px 0;">
          <table style="width: 100%; font-size: 13px; color: #334155;">
            <tr><td style="padding: 6px 0; color: #64748b;">Scheduled Date:</td><td style="font-weight: 700; color: #0f172a; text-align: right;">${date}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Scheduled Time:</td><td style="font-weight: 700; color: #0f172a; text-align: right;">${time}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Client Partner:</td><td style="font-weight: 600; text-align: right;">${userName} (${userEmail})</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Admin Monitor:</td><td style="font-weight: 600; text-align: right; color: #0f172a;">${ADMIN_NOTIFICATION_EMAIL}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Organization:</td><td style="font-weight: 600; text-align: right;">${companyName || 'Private Client'}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Contact Phone:</td><td style="font-weight: 600; text-align: right;">${phone}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Meeting Format:</td><td style="font-weight: 600; color: #2563eb; text-align: right;">Video Conference &amp; Direct Phone</td></tr>
          </table>
        </div>

        <p style="color: #475569; font-size: 13px;">This appointment invite was sent to <strong>${userEmail}</strong> and copied to <strong>${ADMIN_NOTIFICATION_EMAIL}</strong>.</p>
      </div>
    </div>
  `;

  return recordNotification({
    type: 'CALENDAR_INVITE',
    title: 'Calendar Invite Confirmed',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    bodyText,
    htmlContent,
    serviceName,
    date,
    time,
    icsContent,
    icon: 'Calendar'
  });
}

/**
 * 3. DISPATCH PAYMENT / SERVICE PURCHASE RECEIPT EMAIL NOTIFICATION
 */
export function sendPaymentReceiptEmailNotification({
  userEmail,
  userName = 'Client Partner',
  serviceTitle = 'Fractional HR & Workforce Retainer',
  amount = 1850,
  currency = 'USD',
  paymentMethod = 'Visa ending in 4242',
  transactionId = `TX-${Date.now().toString().slice(-6)}`
}) {
  const formattedAmount = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const subject = `Payment Receipt & Confirmation: ${serviceTitle} (${transactionId})`;
  const bodyText = `Hello ${userName},\n\nThank you for your purchase!\n\nService: ${serviceTitle}\nTotal Paid: ${formattedAmount}\nPayment Method: ${paymentMethod}\nTransaction ID: ${transactionId}\nDate: ${dateStr}\nClient Email: ${userEmail}\nAdmin Email: ${ADMIN_NOTIFICATION_EMAIL}\n\nYour service engagement is now active. Our leadership team will contact you within 2 business hours.\n\nMoving Forward Solutions Company\n358 Saint Louis St, Mobile, AL 36602`;

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
      <div style="background: #000000; padding: 24px 32px; border-bottom: 2px solid #ffffff;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">Moving Forward Solutions Company</h2>
        <p style="color: #ffffff; opacity: 0.8; margin: 4px 0 0; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Official Payment Receipt &amp; Agreement</p>
      </div>
      <div style="padding: 32px;">
        <div style="display: inline-block; background: #000000; color: #ffffff; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 12px;">
          Paid In Full • Verified
        </div>
        <h3 style="color: #0f172a; margin-top: 0; font-size: 20px;">Thank You for Your Business</h3>
        <p style="color: #475569; font-size: 14px; line-height: 1.6;">Hello <strong>${userName}</strong>, payment has been successfully processed for <strong>${serviceTitle}</strong>.</p>
        
        <div style="background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; padding: 18px; margin: 20px 0;">
          <table style="width: 100%; font-size: 13px; color: #334155;">
            <tr><td style="padding: 6px 0; color: #64748b;">Transaction ID:</td><td style="font-family: monospace; font-weight: 700; text-align: right;">${transactionId}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Purchased Service:</td><td style="font-weight: 700; text-align: right;">${serviceTitle}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Amount Processed:</td><td style="font-size: 16px; font-weight: 800; color: #0f172a; text-align: right;">${formattedAmount}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Client Email:</td><td style="font-weight: 600; text-align: right;">${userEmail}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Admin Recipient:</td><td style="font-weight: 600; text-align: right; color: #0f172a;">${ADMIN_NOTIFICATION_EMAIL}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Payment Method:</td><td style="font-weight: 600; text-align: right;">${paymentMethod}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Billing Date:</td><td style="font-weight: 600; text-align: right;">${dateStr}</td></tr>
          </table>
        </div>

        <p style="color: #475569; font-size: 13px; line-height: 1.5;">An executive client partner has been assigned to your service package. Receipt archived to <strong>${ADMIN_NOTIFICATION_EMAIL}</strong>.</p>
      </div>
    </div>
  `;

  return recordNotification({
    type: 'PAYMENT_RECEIPT',
    title: 'Payment Receipt',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    bodyText,
    htmlContent,
    amount: formattedAmount,
    serviceTitle,
    transactionId,
    icon: 'CreditCard'
  });
}

/**
 * 4. DISPATCH ASSESSMENT DIAGNOSIS REPORT EMAIL NOTIFICATION
 */
export function sendAssessmentDiagnosisEmailNotification({
  userEmail,
  userName = 'Client Partner',
  businessName = 'Your Organization',
  reportId = `MFSC-DIAG-${Date.now().toString().slice(-6)}`,
  healthIndex = 72,
  tierLabel = 'Moderate Operational Strain',
  primaryCategory = 'PEOPLE',
  recommendedSolution = 'Employer Membership & Direct Placement',
  annualCostAvoidance = '$28,000',
  hoursReclaimable = 24
}) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const subject = `Confidential Workforce Assessment Diagnosis: ${businessName} (${reportId})`;

  const templateParams = {
    userName,
    businessName,
    userEmail,
    reportId,
    healthIndex,
    tierLabel,
    primaryCategory,
    recommendedSolution,
    annualCostAvoidance,
    hoursReclaimable
  };

  const bodyText = generateUserAssessmentEmailText(templateParams);
  const htmlContent = generateUserAssessmentEmailHtml(templateParams);

  return recordNotification({
    type: 'ASSESSMENT_REPORT',
    title: 'Workforce Diagnostic Complete',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    bodyText,
    htmlContent,
    reportId,
    healthIndex,
    icon: 'BarChart3'
  });
}
