/**
 * Executive HTML & Text Email Templates for Moving Forward Solutions Company
 * 
 * Generates:
 * 1. Client Strategy Consultation Confirmation (Calendar Invite)
 * 2. Admin Executive Strategy Booking Alert
 * 3. User Workforce Diagnostic Report (Client Notification)
 * 4. Admin Executive Lead Notification Alert (Admin Notification)
 * 5. Security & Session Sign-In Notification
 * 6. Official Service Engagement Payment Receipt
 * 
 * Features:
 * - Official MFSC High-Resolution Monogram & Circular Brand Emblem
 * - Luxury corporate aesthetic: Obsidian Black (#090d16), Executive Gold (#d4af37 / #e1a859), Emerald (#10b981)
 * - 100% Responsive HTML table layout for Gmail (Desktop & Mobile App), iOS Mail, Outlook, Android
 * - Direct pre-filled "Add to Google Calendar" dynamic action button
 * - Executive sign-off from Founders Travis Wells & Ebonee' Wells
 */

import { MFSC_LOGO_DATA_URI } from './brandAssets.js';

export const MFSC_LOGO_SRC = MFSC_LOGO_DATA_URI;

export function getLogoDefault() {
  return MFSC_LOGO_DATA_URI;
}

/**
 * Generates a pre-filled Google Calendar URL for one-click calendar addition
 */
export function generateGoogleCalendarUrl({
  title = 'Workforce Strategy Consultation | Moving Forward Solutions Co.',
  details = "Strategy session with Travis Wells & Ebonee' Wells, Managing Partners of Moving Forward Solutions Company.\n\nMeeting Format: Google Meet Video Conference & Direct Phone\nOffice: 358 Saint Louis St, Mobile, AL 36602\nDirect Host: (251) 286-4806\nEmail: admin@mfscsolutions.com",
  location = '358 Saint Louis St, Mobile, AL 36602 / Google Meet',
  dateStr = '2026-09-22',
  timeStr = '10:30 AM',
  durationMinutes = 45
}) {
  try {
    const [year, month, day] = (dateStr || '').split('-').map(Number);
    let hours = 10;
    let minutes = 30;
    const match = (timeStr || '').match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      const ampm = (match[3] || '').toUpperCase();
      if (ampm === 'PM' && hours < 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;
    }
    const pad = (n) => String(n).padStart(2, '0');
    const startIso = `${year}${pad(month)}${pad(day)}T${pad(hours)}${pad(minutes)}00`;
    const endTotalMinutes = hours * 60 + minutes + durationMinutes;
    const endHours = Math.floor(endTotalMinutes / 60) % 24;
    const endMinutes = endTotalMinutes % 60;
    const endIso = `${year}${pad(month)}${pad(day)}T${pad(endHours)}${pad(endMinutes)}00`;

    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.set('action', 'TEMPLATE');
    url.searchParams.set('text', title);
    url.searchParams.set('dates', `${startIso}/${endIso}`);
    url.searchParams.set('details', details);
    url.searchParams.set('location', location);
    url.searchParams.set('ctz', 'America/Chicago');
    return url.toString();
  } catch (err) {
    return 'https://calendar.google.com';
  }
}

/**
 * 1. CLIENT STRATEGY CONSULTATION CONFIRMATION EMAIL (HTML)
 */
export function generateCalendarInviteClientEmailHtml({
  userName = 'Client Partner',
  userEmail = 'client@company.com',
  serviceName = 'Workforce Strategy Consultation',
  date = '2026-09-22',
  time = '10:30 AM',
  phone = '(251) 286-4806',
  companyName = 'Client Enterprise',
  notes = 'Strategy assessment call',
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();

  let formattedDate = date;
  try {
    const [y, m, d] = date.split('-').map(Number);
    const dObj = new Date(y, m - 1, d);
    formattedDate = dObj.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (e) {}

  const gCalUrl = generateGoogleCalendarUrl({
    title: `${serviceName} | Moving Forward Solutions Co.`,
    details: `Executive Strategy Session with Travis Wells & Ebonee' Wells, Managing Partners of Moving Forward Solutions Company.\n\nClient: ${userName}\nOrganization: ${companyName}\nEmail: ${userEmail}\nPhone: ${phone}\nFormat: Google Meet & Direct Phone\nOffice: 358 Saint Louis St, Mobile, AL 36602\nDirect Host: (251) 286-4806`,
    location: '358 Saint Louis St, Mobile, AL 36602 / Google Meet',
    dateStr: date,
    timeStr: time,
    durationMinutes: 45
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Strategy Consultation Confirmed | Moving Forward Solutions Company</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0b0f19;">
    <tr>
      <td align="center">
        <!-- Main Email Container Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid rgba(225, 168, 89, 0.3); box-shadow: 0 25px 50px rgba(0, 0, 0, 0.45);">
          
          <!-- Top Accent Gold Stripe -->
          <tr>
            <td style="background: linear-gradient(90deg, #d4af37 0%, #e1a859 50%, #d4af37 100%); height: 4px; line-height: 4px; font-size: 0;">&nbsp;</td>
          </tr>

          <!-- Luxury Brand Header -->
          <tr>
            <td style="background-color: #090d16; padding: 36px 40px; text-align: center; border-bottom: 1px solid #1e293b;">
              <!-- Official Brand Monogram Emblem -->
              <div style="margin-bottom: 16px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="68" 
                  height="68" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #e1a859; background-color: #000000; box-shadow: 0 8px 20px rgba(225, 168, 89, 0.25);"
                />
              </div>
              
              <div style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); color: #10b981; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; padding: 5px 14px; border-radius: 9999px; border: 1px solid rgba(16, 185, 129, 0.3); margin-bottom: 10px;">
                ● APPOINTMENT CONFIRMED
              </div>
              <h1 style="color: #ffffff; font-size: 22px; margin: 0; font-weight: 800; letter-spacing: -0.3px; line-height: 1.3;">
                Moving Forward Solutions Company
              </h1>
              <p style="color: #94a3b8; font-size: 12px; margin: 6px 0 0 0; letter-spacing: 0.5px;">
                Workforce Strategy &bull; Executive Search &bull; Fractional HR Advisory
              </p>
            </td>
          </tr>

          <!-- Main Email Content Body -->
          <tr>
            <td style="padding: 38px 40px 32px 40px;">
              
              <p style="font-size: 17px; line-height: 1.6; color: #0f172a; margin: 0 0 14px 0;">
                Dear <strong>${userName}</strong>,
              </p>
              
              <p style="font-size: 14px; line-height: 1.7; color: #475569; margin: 0 0 26px 0;">
                Your executive consultation has been scheduled with <strong>Moving Forward Solutions Company</strong>. Managing Partners <strong>Travis Wells &amp; Ebonee' Wells</strong> have received your booking details and look forward to partnering with your organization.
              </p>

              <!-- Scheduled Session Spotlight Box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #090d16 0%, #172033 100%); border-radius: 16px; margin-bottom: 28px; border: 1px solid #334155; box-shadow: 0 10px 25px rgba(0,0,0,0.12);">
                <tr>
                  <td style="padding: 26px 24px; text-align: center;">
                    <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.8px; color: #e1a859; margin-bottom: 6px;">
                      SCHEDULED APPOINTMENT
                    </div>
                    <div style="font-size: 24px; font-weight: 900; color: #ffffff; line-height: 1.2; letter-spacing: -0.5px; margin-bottom: 4px;">
                      ${formattedDate}
                    </div>
                    <div style="font-size: 18px; font-weight: 700; color: #38bdf8;">
                      ${time} <span style="font-size: 12px; font-weight: 600; color: #94a3b8; text-transform: uppercase;">Central Time (CDT)</span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Detailed Booking Intelligence Table -->
              <h2 style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: #0f172a; margin: 0 0 12px 0;">
                Consultation Overview
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; margin-bottom: 28px; font-size: 13px;">
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Selected Service:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 800; color: #0f172a;">${serviceName}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Organization:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 700; color: #0f172a;">${companyName || 'Private Enterprise'}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Client Contact:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #2563eb;">${userEmail}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Contact Phone:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #0f172a;">${phone || '(251) 286-4806'}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Meeting Format:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 700; color: #10b981;">Video Conference (Google Meet) &amp; Direct Phone</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Host Location:</td>
                  <td style="padding: 13px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #0f172a;">358 Saint Louis St, Mobile, AL 36602</td>
                </tr>
                <tr>
                  <td style="padding: 13px 18px; color: #64748b; font-weight: 600;">Session Focus / Notes:</td>
                  <td style="padding: 13px 18px; text-align: right; font-style: italic; color: #475569;">"${notes || 'Workforce Strategy & Operational Optimization'}"</td>
                </tr>
              </table>

              <!-- Interactive Actions Call-to-Action -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 28px;">
                <tr>
                  <td align="center">
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center" style="border-radius: 9999px; background-color: #090d16;">
                          <a href="${gCalUrl}" target="_blank" style="display: inline-block; background-color: #090d16; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; padding: 15px 32px; border-radius: 9999px; border: 1px solid #e1a859;">
                            🗓 &nbsp; Add to Google Calendar &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- What to Expect / Preparation Tips -->
              <div style="background-color: #f8fafc; border-left: 4px solid #e1a859; border-radius: 10px; padding: 18px 20px; margin-bottom: 30px;">
                <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">
                  Session Preparation Checklist:
                </div>
                <div style="font-size: 13px; color: #475569; line-height: 1.6;">
                  &bull; We recommend having your current headcount targets, recruitment timelines, or HR bottleneck priorities available.<br />
                  &bull; A calendar invitation (.ics) file is included to sync automatically with Apple Calendar, Outlook, and Gmail.<br />
                  &bull; Need to reschedule or invite additional executive colleagues? Simply reply to this email or call <strong>(251) 286-4806</strong>.
                </div>
              </div>

              <!-- Executive Signature Block -->
              <div style="border-top: 1px solid #e2e8f0; padding-top: 24px; margin-top: 24px;">
                <p style="margin: 0 0 4px 0; font-size: 14px; color: #64748b;">
                  Warm regards,
                </p>
                <p style="margin: 0; font-size: 16px; font-weight: 800; color: #0f172a;">
                  Travis Wells &amp; Ebonee' Wells
                </p>
                <p style="margin: 2px 0 0 0; font-size: 12px; font-weight: 600; color: #e1a859; letter-spacing: 0.5px;">
                  Founders &amp; Managing Partners &bull; Moving Forward Solutions Company
                </p>
              </div>

            </td>
          </tr>

          <!-- Footer with MFSC Circular Logo & Corporate Address -->
          <tr>
            <td style="background-color: #f8fafc; padding: 32px 40px; text-align: center; border-top: 1px solid #e2e8f0;">
              
              <div style="margin-bottom: 14px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="52" 
                  height="52" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #e1a859; background-color: #ffffff;"
                />
              </div>

              <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 4px;">
                Moving Forward Solutions Company
              </div>
              <div style="font-size: 12px; color: #64748b; margin-bottom: 12px; line-height: 1.5;">
                358 Saint Louis St, Mobile, AL 36602 &bull; (251) 286-4806 &bull; <a href="mailto:admin@mfscsolutions.com" style="color: #2563eb; text-decoration: none;">admin@mfscsolutions.com</a>
              </div>
              <div style="font-size: 11px; color: #94a3b8; line-height: 1.5; max-width: 480px; margin: 0 auto;">
                &copy; ${new Date().getFullYear()} Moving Forward Solutions Company. Confidential client engagement dispatch.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 2. ADMIN STRATEGY CONSULTATION BOOKING ALERT EMAIL (HTML)
 */
export function generateCalendarInviteAdminEmailHtml({
  userName = 'Client Partner',
  userEmail = 'client@company.com',
  serviceName = 'Workforce Strategy Consultation',
  date = '2026-09-22',
  time = '10:30 AM',
  phone = '(251) 286-4806',
  companyName = 'Client Enterprise',
  notes = 'Strategy assessment call',
  adminEmail = 'shaikazeemcse@gmail.com',
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();
  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  const gCalUrl = generateGoogleCalendarUrl({
    title: `[MFSC Client Call] ${userName} (${companyName || 'Enterprise'})`,
    details: `Consultation with ${userName}\nCompany: ${companyName}\nEmail: ${userEmail}\nPhone: ${phone}\nNotes: ${notes}\nHost Dial-in: 251-286-4806`,
    location: 'Google Meet / 358 Saint Louis St, Mobile, AL 36602',
    dateStr: date,
    timeStr: time,
    durationMinutes: 45
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Strategy Call Booked | MFSC Admin</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #030712; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f8fafc; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #0f172a; border-radius: 20px; overflow: hidden; border: 1px solid #1e293b; box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #000000; padding: 32px 40px; border-bottom: 3px solid #e1a859;">
              <div style="display: inline-block; background-color: rgba(225, 168, 89, 0.2); color: #e1a859; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; padding: 4px 12px; border-radius: 9999px; margin-bottom: 10px; border: 1px solid rgba(225, 168, 89, 0.4);">
                🚨 NEW STRATEGY CALL BOOKED
              </div>
              <h1 style="color: #ffffff; font-size: 22px; margin: 0; font-weight: 800; letter-spacing: -0.5px;">
                ${userName} &bull; ${companyName || 'Private Enterprise'}
              </h1>
              <p style="color: #94a3b8; font-size: 12px; margin: 6px 0 0 0;">
                Logged at ${timestamp} Central Time &bull; Sent to ${adminEmail}
              </p>
            </td>
          </tr>

          <!-- Booking Intelligence Details Table -->
          <tr>
            <td style="padding: 36px 40px 28px 40px;">
              <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1.2px; color: #94a3b8; margin: 0 0 14px 0;">
                Scheduled Session Specifications
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1e293b; border-radius: 14px; border: 1px solid #334155; margin-bottom: 28px; font-size: 13px;">
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Date &amp; Time:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 900; color: #e1a859; font-size: 15px;">${date} at ${time}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Service Requested:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 800; color: #ffffff;">${serviceName}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Client Executive:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 700; color: #ffffff;">${userName}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Organization:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 800; color: #10b981;">${companyName || 'Private Client'}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Contact Email:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 700; color: #38bdf8;">
                    <a href="mailto:${userEmail}" style="color: #38bdf8; text-decoration: none;">${userEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Phone Number:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 700; color: #ffffff;">
                    <a href="tel:${phone}" style="color: #ffffff; text-decoration: none;">${phone || 'Not provided'}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; color: #94a3b8; font-weight: 600;">Client Intake Notes:</td>
                  <td style="padding: 13px 20px; text-align: right; font-style: italic; color: #cbd5e1;">"${notes || 'None provided'}"</td>
                </tr>
              </table>

              <!-- Action Buttons for Admin -->
              <div style="text-align: center; margin-bottom: 24px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 auto;">
                  <tr>
                    <td style="padding: 0 6px;">
                      <a href="tel:${phone}" style="display: inline-block; background-color: #10b981; color: #000000; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 13px 24px; border-radius: 9999px;">
                        📞 Call Client
                      </a>
                    </td>
                    <td style="padding: 0 6px;">
                      <a href="mailto:${userEmail}?subject=Strategy%20Consultation%20Confirmation%20-%20Moving%20Forward%20Solutions%20Co." style="display: inline-block; background-color: #1e293b; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 13px 24px; border-radius: 9999px; border: 1px solid #475569;">
                        ✉️ Email Client
                      </a>
                    </td>
                    <td style="padding: 0 6px;">
                      <a href="${gCalUrl}" target="_blank" style="display: inline-block; background-color: #d4af37; color: #000000; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 13px 24px; border-radius: 9999px;">
                        🗓 Add to Calendar
                      </a>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- Footer with MFSC Circular Logo -->
          <tr>
            <td style="background-color: #000000; padding: 28px 40px; text-align: center; border-top: 1px solid #1e293b;">
              <div style="margin-bottom: 12px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="54" 
                  height="54" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #e1a859; background-color: #ffffff;"
                />
              </div>
              <div style="font-size: 13px; font-weight: 800; color: #ffffff; margin-bottom: 4px;">
                Moving Forward Solutions Company
              </div>
              <div style="font-size: 11px; color: #64748b;">
                Internal Executive Briefing &bull; MFSC Operations Dispatch Hub
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 3. STRATEGY CONSULTATION PLAIN TEXT VERSION
 */
export function generateCalendarInviteEmailText({
  userName,
  userEmail,
  serviceName,
  date,
  time,
  phone,
  companyName,
  notes,
  adminEmail
}) {
  return `================================================================================
MOVING FORWARD SOLUTIONS COMPANY | STRATEGY CONSULTATION CONFIRMATION
Workforce Strategy • Executive Search • Fractional HR Advisory
================================================================================

Dear ${userName},

Your consultation with Moving Forward Solutions Company has been confirmed.
Managing Partners Travis Wells & Ebonee' Wells look forward to connecting with you.

APPOINTMENT SPECIFICATIONS:
• Service:        ${serviceName}
• Scheduled Date: ${date}
• Scheduled Time: ${time} Central Time (CDT)
• Client Contact: ${userName} (${userEmail})
• Organization:   ${companyName || 'Private Client'}
• Contact Phone:  ${phone}
• Meeting Format: Video Conference (Google Meet) & Direct Phone
• Office Address: 358 Saint Louis St, Mobile, AL 36602
• Direct Host:    (251) 286-4806

SESSION INTAKE NOTES:
${notes || 'Workforce and organizational strategy session'}

A calendar invite (.ics) has been dispatched to sync with your schedule.
To reschedule or invite additional executive colleagues, reply directly to this email
or call our Mobile headquarters at (251) 286-4806.

Warm regards,
Travis Wells & Ebonee' Wells
Founders & Managing Partners
Moving Forward Solutions Company
358 Saint Louis St, Mobile, AL 36602 • (251) 286-4806 • admin@mfscsolutions.com
================================================================================`;
}

/**
 * 4. CLIENT ASSESSMENT RESULTS EMAIL TEMPLATE (HTML)
 */
export function generateUserAssessmentEmailHtml({
  userName,
  businessName,
  userEmail,
  reportId,
  healthIndex,
  tierLabel,
  primaryCategory,
  recommendedSolution,
  annualCostAvoidance,
  hoursReclaimable,
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();
  const dateStr = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const scoreNum = Number(healthIndex) || 0;
  const scoreColor = scoreNum >= 80 ? '#10b981' : scoreNum >= 60 ? '#f59e0b' : '#ef4444';
  const scoreBadgeBg = scoreNum >= 80 ? 'rgba(16, 185, 129, 0.15)' : scoreNum >= 60 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Workforce Strategy Diagnostic Report | Moving Forward Solutions Company</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0b0f19;">
    <tr>
      <td align="center">
        <!-- Main Email Container Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid rgba(225, 168, 89, 0.3); box-shadow: 0 25px 50px rgba(0, 0, 0, 0.45);">
          
          <!-- Top Accent Emerald Stripe -->
          <tr>
            <td style="background: linear-gradient(90deg, #059669 0%, #10b981 50%, #059669 100%); height: 4px; line-height: 4px; font-size: 0;">&nbsp;</td>
          </tr>

          <!-- Header Banner -->
          <tr>
            <td style="background-color: #090d16; padding: 36px 40px; text-align: center; border-bottom: 1px solid #1e293b;">
              <!-- Circular Monogram Logo -->
              <div style="margin-bottom: 16px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="68" 
                  height="68" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #10b981; background-color: #000000; box-shadow: 0 8px 20px rgba(16, 185, 129, 0.25);"
                />
              </div>

              <div style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); color: #10b981; font-size: 11px; font-weight: 800; letter-spacing: 1.8px; text-transform: uppercase; padding: 5px 14px; border-radius: 9999px; margin-bottom: 10px; border: 1px solid rgba(16, 185, 129, 0.3);">
                ● EXECUTIVE DIAGNOSTIC REPORT
              </div>
              <h1 style="color: #ffffff; font-size: 22px; margin: 0; font-weight: 800; letter-spacing: -0.5px; line-height: 1.2;">
                Moving Forward Solutions Company
              </h1>
              <p style="color: #94a3b8; font-size: 12px; margin: 6px 0 0 0; letter-spacing: 0.5px;">
                Workforce Strategy &bull; Organizational Health Assessment
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding: 38px 40px 32px 40px;">
              <p style="font-size: 17px; line-height: 1.6; color: #1e293b; margin: 0 0 14px 0;">
                Dear <strong>${userName}</strong>,
              </p>
              <p style="font-size: 14px; line-height: 1.7; color: #475569; margin: 0 0 28px 0;">
                Thank you for completing the MFSC Workforce Strategy Diagnostic for <strong>${businessName}</strong>. Our diagnostic scoring engine has evaluated your organization across our four core pillars: People, Human Resources, Operations, and Scalability.
              </p>

              <!-- Workforce Health Index Score Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #090d16 0%, #172033 100%); border-radius: 18px; margin-bottom: 32px; text-align: center; border: 1px solid #334155; box-shadow: 0 10px 25px rgba(0,0,0,0.12);">
                <tr>
                  <td style="padding: 32px 24px;">
                    <div style="display: inline-block; background-color: ${scoreBadgeBg}; color: ${scoreColor}; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; padding: 5px 14px; border-radius: 9999px; margin-bottom: 14px; border: 1px solid ${scoreColor}40;">
                      Workforce Health Index
                    </div>
                    <div style="font-size: 58px; font-weight: 900; color: #ffffff; line-height: 1; letter-spacing: -1.5px; margin-bottom: 8px;">
                      ${healthIndex}<span style="font-size: 26px; color: ${scoreColor}; font-weight: 700;">/100</span>
                    </div>
                    <div style="font-size: 14px; font-weight: 700; color: #cbd5e1; text-transform: uppercase; letter-spacing: 1px;">
                      ${tierLabel}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Key Diagnostic Findings Table -->
              <h2 style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; margin: 0 0 14px 0;">
                Diagnostic Assessment Findings
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; margin-bottom: 28px; font-size: 13px;">
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Report Reference:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700; color: #0f172a;">${reportId}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Primary Operational Strain:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 800; color: #e11d48;">${primaryCategory}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Recommended Solution:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 800; color: #0f172a;">${recommendedSolution}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Projected Cost Avoidance:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 900; color: #059669; font-size: 15px;">${annualCostAvoidance}/yr</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; color: #64748b; font-weight: 600;">Leadership Time Reclaimable:</td>
                  <td style="padding: 13px 20px; text-align: right; font-weight: 800; color: #0f172a;">~${hoursReclaimable} hrs/month</td>
                </tr>
              </table>

              <!-- Executive Action Callout -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f0fdf4; border-left: 4px solid #10b981; border-radius: 12px; margin-bottom: 28px; border-top: 1px solid #dcfce7; border-right: 1px solid #dcfce7; border-bottom: 1px solid #dcfce7;">
                <tr>
                  <td style="padding: 24px;">
                    <h3 style="margin: 0 0 8px 0; font-size: 15px; font-weight: 800; color: #065f46;">
                      Recommended Next Step:
                    </h3>
                    <p style="margin: 0 0 18px 0; font-size: 13px; color: #047857; line-height: 1.6;">
                      Schedule a 1-on-1 strategy consultation with managing partners <strong>Travis Wells &amp; Ebonee' Wells</strong> to review this diagnosis and implement custom cost-avoidance solutions.
                    </p>
                    <a href="mailto:admin@mfscsolutions.com?subject=Strategic%20Review:%20Report%20${reportId}%20(${businessName})" style="display: inline-block; background-color: #090d16; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 14px 28px; border-radius: 9999px;">
                      Schedule Strategic Review &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="font-size: 12px; color: #94a3b8; margin: 0; line-height: 1.5;">
                Assessment report prepared for <strong>${userEmail}</strong> on ${dateStr}.
              </p>
            </td>
          </tr>

          <!-- Bottom Footer with Official Circular MFSC Logo -->
          <tr>
            <td style="background-color: #f8fafc; padding: 36px 40px; text-align: center; border-top: 1px solid #e2e8f0;">
              
              <div style="margin-bottom: 16px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="60" 
                  height="60" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #10b981; background-color: #ffffff; box-shadow: 0 6px 16px rgba(0,0,0,0.08);"
                />
              </div>

              <div style="font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 4px;">
                Moving Forward Solutions Company
              </div>
              <div style="font-size: 12px; color: #64748b; margin-bottom: 12px; line-height: 1.5;">
                358 Saint Louis St, Mobile, AL 36602 &bull; (251) 286-4806 &bull; admin@mfscsolutions.com
              </div>
              <div style="font-size: 11px; color: #94a3b8; line-height: 1.5; max-width: 480px; margin: 0 auto;">
                &copy; ${new Date().getFullYear()} Moving Forward Solutions Company. Confidential diagnostic document. All rights reserved.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 5. USER ASSESSMENT PLAIN TEXT
 */
export function generateUserAssessmentEmailText({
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
}) {
  return `================================================================================
MOVING FORWARD SOLUTIONS COMPANY | DIAGNOSTIC REPORT
Workforce Strategy & Fractional HR Advisory
================================================================================

Dear ${userName},

Thank you for completing the MFSC Workforce Strategy Diagnostic for ${businessName}.
Our diagnostic engine has evaluated your organization across our core pillars:
People, Human Resources, Operations, and Scalability.

--------------------------------------------------------------------------------
WORKFORCE HEALTH INDEX: ${healthIndex}/100
OPERATIONAL TIER:       ${tierLabel}
--------------------------------------------------------------------------------

KEY DIAGNOSTIC FINDINGS:
• Report Reference:            ${reportId}
• Priority Operational Strain: ${primaryCategory}
• Recommended Solution:        ${recommendedSolution}
• Projected Cost Avoidance:    ${annualCostAvoidance}/year
• Leadership Time Reclaimable: ~${hoursReclaimable} hours/month

STRATEGIC NEXT STEPS:
Review these operational findings directly with our executive leadership, 
Travis Wells & Ebonee' Wells, to design a tailored fractional workforce roadmap.

To schedule your strategy review:
• Email: admin@mfscsolutions.com
• Phone: (251) 286-4806
• Office: 358 Saint Louis St, Mobile, AL 36602

================================================================================
Moving Forward Solutions Company
358 Saint Louis St, Mobile, AL 36602 • (251) 286-4806 • admin@mfscsolutions.com
================================================================================`;
}

/**
 * 6. ADMIN EXECUTIVE LEAD NOTIFICATION ALERT (HTML)
 */
export function generateAdminLeadAlertEmailHtml({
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
  hoursReclaimable,
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();
  const timestamp = new Date().toLocaleString('en-US', { 
    timeZone: 'America/Chicago',
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Inbound Assessment Lead Alert | MFSC Admin</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #030712; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f8fafc; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #0f172a; border-radius: 20px; overflow: hidden; border: 1px solid #1e293b; box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #000000; padding: 32px 40px; border-bottom: 3px solid #10b981;">
              <div style="display: inline-block; background-color: rgba(16, 185, 129, 0.2); color: #10b981; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; padding: 4px 10px; border-radius: 9999px; margin-bottom: 8px;">
                🚨 NEW INBOUND ASSESSMENT LEAD
              </div>
              <h1 style="color: #ffffff; font-size: 24px; margin: 0; font-weight: 800; letter-spacing: -0.5px;">
                ${businessName}
              </h1>
              <p style="color: #94a3b8; font-size: 12px; margin: 6px 0 0 0;">
                Logged at ${timestamp} Central Time
              </p>
            </td>
          </tr>

          <!-- Lead Details Table -->
          <tr>
            <td style="padding: 36px 40px 28px 40px;">
              <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin: 0 0 14px 0;">
                Prospect Contact Intelligence
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1e293b; border-radius: 14px; border: 1px solid #334155; margin-bottom: 28px; font-size: 13px;">
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Executive Leader:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 700; color: #ffffff;">${userName}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Organization:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 800; color: #10b981;">${businessName}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Work Email:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 700; color: #38bdf8;">
                    <a href="mailto:${userEmail}" style="color: #38bdf8; text-decoration: none;">${userEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Phone Number:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 600; color: #ffffff;">${phone || 'Not provided'}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; color: #94a3b8; font-weight: 600;">Report Reference:</td>
                  <td style="padding: 13px 20px; text-align: right; font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700; color: #cbd5e1;">${reportId}</td>
                </tr>
              </table>

              <!-- Diagnostic Score & Value Breakdown -->
              <h2 style="font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin: 0 0 14px 0;">
                Assessment Diagnosis &amp; Opportunity
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #1e293b; border-radius: 14px; border: 1px solid #334155; margin-bottom: 28px; font-size: 13px;">
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Workforce Health Index:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 900; color: #10b981; font-size: 15px;">
                    ${healthIndex}/100 (${tierLabel})
                  </td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Primary Bottleneck:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 800; color: #f87171;">${primaryCategory}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Target Solution Package:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 800; color: #ffffff;">${recommendedSolution}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; color: #94a3b8; font-weight: 600;">Est. Annual Value to Client:</td>
                  <td style="padding: 13px 20px; border-bottom: 1px solid #334155; text-align: right; font-weight: 900; color: #a3e635; font-size: 14px;">${annualCostAvoidance}/yr</td>
                </tr>
                <tr>
                  <td style="padding: 13px 20px; color: #94a3b8; font-weight: 600;">Leadership Reclaimable Hours:</td>
                  <td style="padding: 13px 20px; text-align: right; font-weight: 800; color: #ffffff;">~${hoursReclaimable} hrs/month</td>
                </tr>
              </table>

              <!-- Google Sheets Sync Callout -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #064e3b; border: 1px solid #059669; border-radius: 12px; margin-bottom: 28px;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <div style="font-size: 13px; color: #a7f3d0; line-height: 1.5;">
                      <strong style="color: #ffffff;">✓ Recorded to Google Sheets Tracker:</strong> This lead has been recorded in the <a href="https://docs.google.com/spreadsheets/d/1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg/edit" style="color: #ffffff; text-decoration: underline; font-weight: bold;">MFSC User Assessments Tracker</a>.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Primary Action CTA -->
              <div style="text-align: center; margin-bottom: 12px;">
                <a href="mailto:${userEmail}?subject=Regarding%20Your%20MFSC%20Workforce%20Assessment%20(${businessName})" style="display: inline-block; background-color: #10b981; color: #000000; text-decoration: none; font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; padding: 15px 32px; border-radius: 9999px;">
                  Reach Out to ${userName} &rarr;
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer with MFSC Circular Logo -->
          <tr>
            <td style="background-color: #000000; padding: 28px 40px; text-align: center; border-top: 1px solid #1e293b;">
              <div style="margin-bottom: 14px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="60" 
                  height="60" 
                  style="display: inline-block; border-radius: 50%; border: 2px solid #10b981; background-color: #ffffff;"
                />
              </div>
              <div style="font-size: 13px; font-weight: 800; color: #ffffff; margin-bottom: 4px;">
                Moving Forward Solutions Company
              </div>
              <div style="font-size: 11px; color: #64748b;">
                Internal Executive Briefing &bull; MFSC Dispatch Hub
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 7. ADMIN EXECUTIVE LEAD ALERT (PLAIN TEXT)
 */
export function generateAdminLeadAlertEmailText({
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
}) {
  const timestamp = new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' });

  return `================================================================================
🚨 NEW INBOUND ASSESSMENT LEAD NOTIFICATION
================================================================================

A new business executive has completed the Workforce Strategy Diagnostic
and requested their diagnostic score and roadmap.

PROSPECT CONTACT INTELLIGENCE:
• Executive Name:   ${userName}
• Business Name:    ${businessName}
• Work Email:       ${userEmail}
• Phone Number:     ${phone || 'Not provided'}
• Report Reference: ${reportId}
• Logged At:        ${timestamp} Central Time

ASSESSMENT DIAGNOSTIC FINDINGS:
• Workforce Health Index:        ${healthIndex}/100 (${tierLabel})
• Primary Bottleneck:            ${primaryCategory}
• Target Solution Pathway:       ${recommendedSolution}
• Projected Annual Client Value: ${annualCostAvoidance}/year
• Leadership Reclaimable Hours:  ~${hoursReclaimable} hours/month

GOOGLE SHEETS TRACKER:
✓ Automatically synced to Google Sheets:
  https://docs.google.com/spreadsheets/d/1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg/edit

NEXT ACTION:
Reach out to ${userName} at ${userEmail} or call ${phone || 'them'} to schedule
their executive briefing.

================================================================================
Internal Executive Alert • Moving Forward Solutions Company Dispatch Hub
================================================================================`;
}

/**
 * 8. LOGIN SECURITY NOTIFICATION EMAIL (HTML)
 */
export function generateLoginAlertEmailHtml({
  userName = 'Valued Partner',
  userEmail = 'client@company.com',
  dateStr = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }),
  loginMethod = 'Email/Password',
  adminEmail = 'shaikazeemcse@gmail.com',
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Security Alert: New Sign-In | MFSC</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0b0f19;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 580px; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 20px 45px rgba(0,0,0,0.3);">
          
          <tr>
            <td style="background-color: #090d16; padding: 28px 36px; text-align: center; border-bottom: 2px solid #3b82f6;">
              <div style="margin-bottom: 12px;">
                <img src="${logo}" alt="MFSC" width="56" height="56" style="display: inline-block; border-radius: 50%; border: 2px solid #3b82f6; background: #000;" />
              </div>
              <div style="display: inline-block; background: rgba(59, 130, 246, 0.15); color: #60a5fa; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 12px; border-radius: 9999px; margin-bottom: 8px;">
                SECURITY NOTIFICATION
              </div>
              <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 800;">Moving Forward Solutions Company</h2>
            </td>
          </tr>

          <tr>
            <td style="padding: 36px;">
              <h3 style="color: #0f172a; margin-top: 0; font-size: 18px; font-weight: 800;">Successful Portal Sign-In</h3>
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">Hello <strong>${userName}</strong>,</p>
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">Your account successfully authenticated into the <strong>Moving Forward Solutions Client Portal</strong>.</p>
              
              <div style="background: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; padding: 18px; margin: 20px 0;">
                <table style="width: 100%; font-size: 13px; color: #334155;">
                  <tr><td style="padding: 6px 0; color: #64748b;">Account User:</td><td style="font-weight: 700; text-align: right;">${userEmail}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Timestamp:</td><td style="font-weight: 600; text-align: right;">${dateStr} (${timeStr})</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Authentication:</td><td style="font-weight: 600; text-align: right;">${loginMethod}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Session Status:</td><td style="font-weight: 800; color: #16a34a; text-align: right;">Active &bull; Verified</td></tr>
                </table>
              </div>

              <p style="color: #64748b; font-size: 12px; line-height: 1.6; margin: 0;">
                If this was you, no action is needed. If you did not authorize this access, please notify our team at <a href="mailto:admin@mfscsolutions.com" style="color: #2563eb;">admin@mfscsolutions.com</a> immediately.
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color: #f8fafc; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0;">
              <div style="font-size: 11px; color: #94a3b8;">
                &copy; ${new Date().getFullYear()} Moving Forward Solutions Company &bull; 358 Saint Louis St, Mobile, AL 36602
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * 9. PAYMENT & ENGAGEMENT RECEIPT EMAIL (HTML)
 */
export function generatePaymentReceiptEmailHtml({
  userName = 'Client Partner',
  userEmail = 'client@company.com',
  serviceTitle = 'Fractional HR & Workforce Retainer',
  amount = '$1,850.00',
  paymentMethod = 'Visa ending in 4242',
  transactionId = `TX-${Date.now().toString().slice(-6)}`,
  dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
  adminEmail = 'shaikazeemcse@gmail.com',
  logoSrc
}) {
  const logo = logoSrc || getLogoDefault();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Payment Receipt: ${serviceTitle} | MFSC</title>
</head>
<body style="margin: 0; padding: 32px 12px; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #0b0f19;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 580px; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid rgba(225,168,89,0.3); box-shadow: 0 25px 45px rgba(0,0,0,0.35);">
          
          <tr>
            <td style="background: linear-gradient(90deg, #d4af37 0%, #e1a859 100%); height: 4px; line-height: 4px; font-size: 0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="background-color: #090d16; padding: 30px 36px; text-align: center; border-bottom: 1px solid #1e293b;">
              <div style="margin-bottom: 12px;">
                <img src="${logo}" alt="MFSC" width="60" height="60" style="display: inline-block; border-radius: 50%; border: 2px solid #e1a859; background: #000;" />
              </div>
              <div style="display: inline-block; background: rgba(16, 185, 129, 0.15); color: #10b981; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 12px; border-radius: 9999px; margin-bottom: 8px;">
                ✓ PAYMENT VERIFIED &bull; ENGAGEMENT ACTIVE
              </div>
              <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 800;">Moving Forward Solutions Company</h2>
              <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0;">Official Payment Confirmation &amp; Engagement Receipt</p>
            </td>
          </tr>

          <tr>
            <td style="padding: 36px;">
              <h3 style="color: #0f172a; margin-top: 0; font-size: 20px; font-weight: 800;">Thank You for Partnering with MFSC</h3>
              <p style="color: #475569; font-size: 14px; line-height: 1.6;">Hello <strong>${userName}</strong>, payment has been successfully processed for <strong>${serviceTitle}</strong>.</p>
              
              <div style="background: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; padding: 20px; margin: 22px 0;">
                <table style="width: 100%; font-size: 13px; color: #334155;">
                  <tr><td style="padding: 6px 0; color: #64748b;">Transaction Reference:</td><td style="font-family: monospace; font-weight: 800; text-align: right; color: #0f172a;">${transactionId}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Retainer / Package:</td><td style="font-weight: 700; text-align: right; color: #0f172a;">${serviceTitle}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Amount Processed:</td><td style="font-size: 18px; font-weight: 900; color: #10b981; text-align: right;">${amount}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Payment Method:</td><td style="font-weight: 600; text-align: right;">${paymentMethod}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Billing Date:</td><td style="font-weight: 600; text-align: right;">${dateStr}</td></tr>
                  <tr><td style="padding: 6px 0; color: #64748b;">Account Email:</td><td style="font-weight: 600; text-align: right;">${userEmail}</td></tr>
                </table>
              </div>

              <div style="background-color: #f0fdf4; border-left: 4px solid #10b981; border-radius: 10px; padding: 16px 18px; margin-bottom: 24px;">
                <div style="font-size: 13px; font-weight: 800; color: #065f46; margin-bottom: 4px;">
                  What Happens Next?
                </div>
                <div style="font-size: 13px; color: #047857; line-height: 1.5;">
                  An executive client partner has been assigned to your account. Our managing partners will reach out within 2 business hours with your onboarding roadmap.
                </div>
              </div>

              <div style="border-top: 1px solid #e2e8f0; padding-top: 20px;">
                <p style="margin: 0; font-size: 14px; font-weight: 800; color: #0f172a;">
                  Travis Wells &amp; Ebonee' Wells
                </p>
                <p style="margin: 2px 0 0 0; font-size: 12px; font-weight: 600; color: #e1a859;">
                  Managing Partners &bull; Moving Forward Solutions Company
                </p>
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color: #f8fafc; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0;">
              <div style="font-size: 11px; color: #94a3b8;">
                &copy; ${new Date().getFullYear()} Moving Forward Solutions Company &bull; 358 Saint Louis St, Mobile, AL 36602 &bull; (251) 286-4806
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
