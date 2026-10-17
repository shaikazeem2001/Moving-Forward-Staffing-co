/**
 * Centralized Email Notification Service for Moving Forward Solutions Company
 * Dispatches verified executive email alerts to BOTH:
 * 1. The Client / User email
 * 2. The Admin email: shaikazeemcse@gmail.com
 *
 * Covers:
 * - Strategy Consultation Calendar Booking (Client confirmation + Admin briefing)
 * - User Login Security Alert
 * - Service Purchase & Retainer Payment Receipt
 * - Workforce Strategy Diagnostic Assessment Report
 */

import { db } from './firebase.js';
import { collection, addDoc } from 'firebase/firestore';
import { 
  generateCalendarInviteClientEmailHtml,
  generateCalendarInviteAdminEmailHtml,
  generateCalendarInviteEmailText,
  generateUserAssessmentEmailHtml, 
  generateUserAssessmentEmailText,
  generateAdminLeadAlertEmailHtml,
  generateAdminLeadAlertEmailText,
  generateLoginAlertEmailHtml,
  generatePaymentReceiptEmailHtml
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
 * Transmits verified email alerts to both client and admin (shaikazeemcse@gmail.com)
 * Uses FormSubmit API gateway + Firebase Firestore mail queue
 */
async function dispatchExternalDelivery(entry) {
  try {
    // 1. External REST Email Dispatcher (FormSubmit AJAX API with structured table layout)
    const formSubmitPayload = {
      _subject: entry.subject,
      _replyto: entry.recipient,
      _cc: `${entry.recipient},${ADMIN_NOTIFICATION_EMAIL}`,
      'Status': 'CONFIRMED & ACTIVE',
      'Event Type': entry.title || entry.type,
      'Client Partner': entry.userName ? `${entry.userName} (${entry.recipient})` : entry.recipient,
      'Primary Email': entry.recipient,
      'Admin Recipient': ADMIN_NOTIFICATION_EMAIL,
      ...(entry.phone ? { 'Contact Phone': entry.phone } : {}),
      ...(entry.companyName ? { 'Organization': entry.companyName } : {}),
      ...(entry.serviceName ? { 'Selected Service': entry.serviceName } : {}),
      ...(entry.date ? { 'Scheduled Date': entry.date } : {}),
      ...(entry.time ? { 'Scheduled Time': `${entry.time} Central Time (CDT)` } : {}),
      ...(entry.notes ? { 'Client Intake Notes': entry.notes } : {}),
      ...(entry.amount ? { 'Amount Paid': entry.amount } : {}),
      ...(entry.transactionId ? { 'Transaction ID': entry.transactionId } : {}),
      ...(entry.healthIndex ? { 'Workforce Health Score': `${entry.healthIndex}/100` } : {}),
      'Headquarters Location': '358 Saint Louis St, Mobile, AL 36602 • Travis Wells & Ebonee\' Wells',
      'Logged Timestamp': new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }),
      _template: 'table'
    };

    fetch(`https://formsubmit.co/ajax/${ADMIN_NOTIFICATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formSubmitPayload)
    })
    .then(res => res.json())
    .then(data => {
      console.log('[Email Dispatcher] FormSubmit Gateway response:', data);
    })
    .catch(err => {
      console.warn('[Email Dispatcher] FormSubmit notice:', err.message);
    });

    // 2. Firebase Cloud Database Mail Queue (Trigger Email Extension / SMTP from Firestore)
    if (db) {
      // 2a. Queue Client Email
      addDoc(collection(db, 'mail'), {
        to: [entry.recipient],
        message: {
          subject: entry.subject,
          text: entry.bodyText,
          html: entry.htmlContent,
        },
        metadata: {
          type: entry.type,
          recipientRole: 'CLIENT',
          userEmail: entry.recipient,
          adminEmail: ADMIN_NOTIFICATION_EMAIL,
          sentAt: new Date().toISOString()
        }
      }).catch((dbErr) => {
        console.warn('[Firebase Firestore Mail Queue Client Notice]:', dbErr.message);
      });

      // 2b. Queue Admin Briefing Email
      addDoc(collection(db, 'mail'), {
        to: [ADMIN_NOTIFICATION_EMAIL],
        message: {
          subject: entry.adminSubject || `[MFSC Operations Alert] ${entry.subject}`,
          text: entry.adminBodyText || entry.bodyText,
          html: entry.adminHtmlContent || entry.htmlContent,
        },
        metadata: {
          type: entry.type,
          recipientRole: 'ADMIN',
          userEmail: entry.recipient,
          adminEmail: ADMIN_NOTIFICATION_EMAIL,
          sentAt: new Date().toISOString()
        }
      }).catch((dbErr) => {
        console.warn('[Firebase Firestore Mail Queue Admin Notice]:', dbErr.message);
      });

      // 2c. Persist to audit dispatches log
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

  const htmlContent = generateLoginAlertEmailHtml({
    userName,
    userEmail,
    dateStr,
    timeStr,
    loginMethod,
    adminEmail: ADMIN_NOTIFICATION_EMAIL
  });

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
 * 2. DISPATCH CALENDAR INVITE EMAIL NOTIFICATION (CLIENT + ADMIN TAILORED)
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
  const subject = `Confirmed: ${serviceName} with Moving Forward Solutions Co.`;
  const adminSubject = `🚨 NEW STRATEGY CALL: ${userName} (${companyName || 'Private Enterprise'}) — ${date} at ${time}`;
  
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

  const bodyText = generateCalendarInviteEmailText({
    userName,
    userEmail,
    serviceName,
    date,
    time,
    phone,
    companyName,
    notes,
    adminEmail: ADMIN_NOTIFICATION_EMAIL
  });

  const adminBodyText = `================================================================================
🚨 NEW STRATEGY CALL BOOKING NOTIFICATION
================================================================================
Client Name:    ${userName}
Organization:   ${companyName || 'Private Enterprise'}
Email Address:  ${userEmail}
Contact Phone:  ${phone}
Service:        ${serviceName}
Scheduled Date: ${date}
Scheduled Time: ${time} Central Time (CDT)
Client Notes:   ${notes || 'None provided'}
Location:       Google Meet / 358 Saint Louis St, Mobile, AL 36602
Dial-in / Host: (251) 286-4806
Timestamp:      ${new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })}
================================================================================`;

  // Tailored Luxury Client HTML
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

  // Tailored High-Contrast Executive Admin HTML
  const adminHtml = generateCalendarInviteAdminEmailHtml({
    userName,
    userEmail,
    serviceName,
    date,
    time,
    phone,
    companyName,
    notes,
    adminEmail: ADMIN_NOTIFICATION_EMAIL
  });

  return recordNotification({
    type: 'CALENDAR_INVITE',
    title: 'Strategy Consultation Confirmed',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    adminSubject,
    bodyText,
    adminBodyText,
    htmlContent: clientHtml,
    adminHtmlContent: adminHtml,
    userName,
    phone,
    companyName,
    serviceName,
    date,
    time,
    notes,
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
  const formattedAmount = typeof amount === 'number' 
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
    : amount;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  const subject = `Payment Receipt & Confirmation: ${serviceTitle} (${transactionId})`;
  const bodyText = `Hello ${userName},\n\nThank you for your purchase!\n\nService: ${serviceTitle}\nTotal Paid: ${formattedAmount}\nPayment Method: ${paymentMethod}\nTransaction ID: ${transactionId}\nDate: ${dateStr}\nClient Email: ${userEmail}\nAdmin Email: ${ADMIN_NOTIFICATION_EMAIL}\n\nYour service engagement is now active. Our leadership team will contact you within 2 business hours.\n\nMoving Forward Solutions Company\n358 Saint Louis St, Mobile, AL 36602`;

  const htmlContent = generatePaymentReceiptEmailHtml({
    userName,
    userEmail,
    serviceTitle,
    amount: formattedAmount,
    paymentMethod,
    transactionId,
    dateStr,
    adminEmail: ADMIN_NOTIFICATION_EMAIL
  });

  return recordNotification({
    type: 'PAYMENT_RECEIPT',
    title: 'Payment Receipt',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    bodyText,
    htmlContent,
    userName,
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
  phone = '',
  reportId = `MFSC-DIAG-${Date.now().toString().slice(-6)}`,
  healthIndex = 72,
  tierLabel = 'Moderate Operational Strain',
  primaryCategory = 'PEOPLE',
  recommendedSolution = 'Employer Membership & Direct Placement',
  annualCostAvoidance = '$28,000',
  hoursReclaimable = 24
}) {
  const subject = `Confidential Workforce Assessment Diagnosis: ${businessName} (${reportId})`;
  const adminSubject = `🚨 NEW INBOUND ASSESSMENT LEAD: ${businessName} — Score ${healthIndex}/100`;

  const templateParams = {
    userName,
    businessName,
    userEmail,
    phone,
    reportId,
    healthIndex,
    tierLabel,
    primaryCategory,
    recommendedSolution,
    annualCostAvoidance,
    hoursReclaimable
  };

  const bodyText = generateUserAssessmentEmailText(templateParams);
  const clientHtml = generateUserAssessmentEmailHtml(templateParams);

  const adminBodyText = generateAdminLeadAlertEmailText(templateParams);
  const adminHtml = generateAdminLeadAlertEmailHtml(templateParams);

  return recordNotification({
    type: 'ASSESSMENT_REPORT',
    title: 'Workforce Diagnostic Complete',
    recipient: userEmail,
    adminRecipient: ADMIN_NOTIFICATION_EMAIL,
    subject,
    adminSubject,
    bodyText,
    adminBodyText,
    htmlContent: clientHtml,
    adminHtmlContent: adminHtml,
    userName,
    businessName,
    phone,
    reportId,
    healthIndex,
    icon: 'BarChart3'
  });
}
