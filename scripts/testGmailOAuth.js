/**
 * Test Gmail API / OAuth2 Dispatch using official HTTPS REST API
 */

import dotenv from 'dotenv';
import { sendGmailMessage } from './dispatchGmailMessage.js';

dotenv.config();

const { EMAIL_USER, CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN } = process.env;

console.log('--- TESTING GMAIL OAUTH2 & REST API DISPATCH ---');
console.log('EMAIL_USER:', EMAIL_USER);
console.log('CLIENT_ID:', CLIENT_ID ? CLIENT_ID.slice(0, 25) + '...' : 'MISSING');
console.log('CLIENT_SECRET:', CLIENT_SECRET ? CLIENT_SECRET.slice(0, 10) + '...' : 'MISSING');
console.log('REFRESH_TOKEN:', REFRESH_TOKEN ? REFRESH_TOKEN.slice(0, 15) + '...' : 'MISSING');

async function run() {
  try {
    console.log('\n[1. Testing Live Email Dispatch to ' + EMAIL_USER + '...]');
    
    const result = await sendGmailMessage({
      to: EMAIL_USER,
      subject: 'MFSC Live Verification: Gmail API OAuth2 Connected!',
      text: 'Congratulations! Your Google Cloud OAuth2 email dispatch service is now fully operational and verified.',
      html: `
        <div style="font-family: sans-serif; max-width: 500px; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
          <h2 style="color: #0f172a; margin-top: 0;">Moving Forward Solutions Co.</h2>
          <div style="padding: 12px 16px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; color: #065f46; font-weight: bold; margin: 16px 0;">
            ✓ Gmail API & OAuth2 Verification Passed
          </div>
          <p style="color: #475569; font-size: 14px; line-height: 1.6;">
            Your automated assessment score delivery and notification pipeline via Gmail API is now live and working seamlessly.
          </p>
          <hr style="border: none; border-top: 1px solid #f1f5f9; margin: 20px 0;" />
          <p style="color: #94a3b8; font-size: 11px;">
            Sent from MFSC Production Engine • Mobile, AL
          </p>
        </div>
      `
    });

    console.log('>>> SUCCESS! Live message delivered via Gmail API. ID:', result.id);
  } catch (err) {
    console.error('\n>>> RESULT:', err.message);
  }
}

run();
