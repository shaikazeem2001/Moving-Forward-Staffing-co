/**
 * Executive HTML & Text Email Templates for Moving Forward Solutions Company
 * 
 * Generates:
 * 1. User Workforce Diagnostic Report (Client Notification)
 * 2. Admin Executive Lead Notification Alert (Admin Notification)
 * 
 * Features:
 * - Official MFSC Logo at the bottom (public/team/Brand Identity/Logo Family/MFSC LOGO WITH BACKGROUND 2.PNG)
 * - Ultra-clean, modern, executive visual hierarchy with balanced whitespace
 * - Responsive layout for Gmail (Desktop, iOS, Android)
 * - Detailed score breakdown & ROI projections
 */

export const MFSC_LOGO_SRC = '/team/Brand%20Identity/Logo%20Family/MFSC%20LOGO%20WITH%20BACKGROUND%202.PNG';

export function getLogoDefault() {
  if (typeof window !== 'undefined') {
    return MFSC_LOGO_SRC;
  }
  return 'cid:mfsc_logo';
}

/**
 * 1. Client Assessment Results Email Template (HTML)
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
  // Use inline CID for Gmail API dispatch or base64/URL fallback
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
<body style="margin: 0; padding: 32px 12px; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9;">
    <tr>
      <td align="center">
        <!-- Main Email Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #090d16; padding: 36px 40px; text-align: left; border-bottom: 3px solid #10b981;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="display: inline-block; background-color: rgba(16, 185, 129, 0.2); color: #10b981; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; padding: 4px 10px; border-radius: 9999px; margin-bottom: 12px;">
                      ● EXECUTIVE DIAGNOSTIC REPORT
                    </div>
                    <h1 style="color: #ffffff; font-size: 24px; margin: 0; font-weight: 800; letter-spacing: -0.5px; line-height: 1.2;">
                      Moving Forward Solutions Company
                    </h1>
                    <p style="color: #94a3b8; font-size: 13px; margin: 6px 0 0 0; letter-spacing: 0.5px;">
                      Workforce Strategy &amp; Fractional HR Advisory
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding: 40px 40px 32px 40px;">
              <p style="font-size: 16px; line-height: 1.6; color: #1e293b; margin: 0 0 16px 0;">
                Dear <strong>${userName}</strong>,
              </p>
              <p style="font-size: 14px; line-height: 1.7; color: #475569; margin: 0 0 28px 0;">
                Thank you for completing the MFSC Workforce Strategy Diagnostic for <strong>${businessName}</strong>. Our diagnostic scoring model has evaluated your organizational structure across our four foundational pillars: People, Human Resources, Operations, and Scalability.
              </p>

              <!-- Workforce Health Index Score Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #090d16 0%, #1e293b 100%); border-radius: 18px; margin-bottom: 32px; text-align: center; border: 1px solid #334155;">
                <tr>
                  <td style="padding: 32px 24px;">
                    <div style="display: inline-block; background-color: ${scoreBadgeBg}; color: ${scoreColor}; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; padding: 5px 14px; border-radius: 9999px; margin-bottom: 14px; border: 1px solid ${scoreColor}40;">
                      Workforce Health Index
                    </div>
                    <div style="font-size: 56px; font-weight: 900; color: #ffffff; line-height: 1; letter-spacing: -1.5px; margin-bottom: 10px;">
                      ${healthIndex}<span style="font-size: 26px; color: ${scoreColor}; font-weight: 700;">/100</span>
                    </div>
                    <div style="font-size: 14px; font-weight: 700; color: #cbd5e1; text-transform: uppercase; letter-spacing: 1px;">
                      ${tierLabel}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Key Diagnostic Findings Table -->
              <h2 style="font-size: 15px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; margin: 0 0 14px 0;">
                Key Diagnostic Findings
              </h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border-radius: 14px; border: 1px solid #e2e8f0; margin-bottom: 32px; font-size: 13px;">
                <tr>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Report Reference:</td>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-family: ui-monospace, Menlo, Consolas, monospace; font-weight: 700; color: #0f172a;">${reportId}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Priority Bottleneck:</td>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 800; color: #e11d48;">${primaryCategory}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Recommended Solution:</td>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 800; color: #0f172a;">${recommendedSolution}</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-weight: 600;">Projected Cost Avoidance:</td>
                  <td style="padding: 14px 20px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 900; color: #059669; font-size: 14px;">${annualCostAvoidance}/yr</td>
                </tr>
                <tr>
                  <td style="padding: 14px 20px; color: #64748b; font-weight: 600;">Leadership Time Reclaimable:</td>
                  <td style="padding: 14px 20px; text-align: right; font-weight: 800; color: #0f172a;">~${hoursReclaimable} hrs/month</td>
                </tr>
              </table>

              <!-- Executive Action Callout -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f0fdf4; border-left: 4px solid #10b981; border-radius: 12px; margin-bottom: 32px; border-top: 1px solid #dcfce7; border-right: 1px solid #dcfce7; border-bottom: 1px solid #dcfce7;">
                <tr>
                  <td style="padding: 24px;">
                    <h3 style="margin: 0 0 8px 0; font-size: 15px; font-weight: 800; color: #065f46;">
                      Recommended Next Step:
                    </h3>
                    <p style="margin: 0 0 20px 0; font-size: 13px; color: #047857; line-height: 1.6;">
                      Schedule a 1-on-1 strategy review with our managing partners, <strong>Travis Wells &amp; Ebonee' Wells</strong>, to review this roadmap and implement targeted cost-avoidance solutions.
                    </p>
                    <a href="mailto:admin@mfscsolutions.com?subject=Strategic%20Review:%20Report%20${reportId}%20(${businessName})" style="display: inline-block; background-color: #090d16; color: #ffffff; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; padding: 14px 28px; border-radius: 9999px;">
                      Schedule Executive Review &rarr;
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
              
              <!-- MFSC Circular Logo -->
              <div style="margin-bottom: 18px;">
                <img 
                  src="${logo}" 
                  alt="Moving Forward Solutions Company" 
                  width="72" 
                  height="72" 
                  style="display: inline-block; border-radius: 50%; border: 3px solid #10b981; background-color: #ffffff; box-shadow: 0 6px 16px rgba(0,0,0,0.08);"
                />
              </div>

              <div style="font-size: 14px; font-weight: 800; color: #0f172a; margin-bottom: 4px; letter-spacing: -0.2px;">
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
 * 2. Client Assessment Results Email (Plain Text Version)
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
Our multi-pillar diagnostic engine has analyzed your organizational responses 
across our four core assessment pillars: People, Human Resources, Operations, and Scalability.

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
Discuss these operational findings directly with our executive leadership, 
Travis Wells & Ebonee' Wells, to design a tailored fractional workforce roadmap.

To schedule your strategy review, reply directly to this email or contact us:
• Email: admin@mfscsolutions.com
• Phone: (251) 286-4806
• Office: 358 Saint Louis St, Mobile, AL 36602

================================================================================
Moving Forward Solutions Company
358 Saint Louis St, Mobile, AL 36602 • (251) 286-4806 • admin@mfscsolutions.com
Confidential Diagnostic Document. All rights reserved.
================================================================================`;
}

/**
 * 3. Admin Executive Lead Notification Alert (HTML)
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
 * 4. Admin Executive Lead Notification Alert (Plain Text Version)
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
