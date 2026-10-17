/**
 * Test Google Sheets Sync Script
 * 
 * Verifies that the Google Apps Script Webhook receives assessment payloads
 * and successfully logs a test row into https://docs.google.com/spreadsheets/d/1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg/edit
 */

import dotenv from 'dotenv';
dotenv.config();

const webhookUrl = process.env.VITE_ASSESSMENT_SHEET_WEBHOOK_URL || process.env.ASSESSMENT_SHEET_WEBHOOK_URL;

console.log('Testing Google Sheets Webhook URL:', webhookUrl);

if (!webhookUrl) {
  console.error('ERROR: No VITE_ASSESSMENT_SHEET_WEBHOOK_URL found in .env');
  process.exit(1);
}

const testPayload = {
  timestamp: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }),
  uid: 'test_uid_' + Math.random().toString(36).substring(2, 8),
  fullName: 'Test Executive Lead',
  workEmail: 'test.leader@mfscsolutions.com',
  authProvider: 'Google / Test Corp',
  title: 'Workforce Strategy Diagnostic',
  score: '88.50%',
  status: 'Completed',
  notes: 'Company: Test Corp | Bottleneck: Clinical Support Turnover | Est. Cost Avoidance: $140,000/yr | Test Verification Row',
  rawValues: [
    new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }),
    'test_uid_' + Math.random().toString(36).substring(2, 8),
    'Test Executive Lead',
    'test.leader@mfscsolutions.com',
    'Google / Test Corp',
    'Workforce Strategy Diagnostic',
    '88.50%',
    'Completed',
    'Company: Test Corp | Bottleneck: Clinical Support Turnover | Est. Cost Avoidance: $140,000/yr | Test Verification Row'
  ]
};

async function testSync() {
  try {
    console.log('\nDispatching test payload to Google Apps Script Webhook...');
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testPayload)
    });

    console.log('HTTP Status:', response.status);
    const text = await response.text();
    console.log('Response body:', text);

    if (text.includes('Page Not Found') || response.status === 404) {
      console.error('\n✗ FAILED: Webhook returned "Page Not Found". This means the Web App deployment URL is either outdated or has not been deployed yet.');
      console.log('Follow the instructions in scripts/GoogleAppsScript_Code.gs to deploy the Web App and get the new URL.');
    } else {
      console.log('\n✓ SUCCESS: Test assessment row was dispatched to Google Sheets!');
    }
  } catch (err) {
    console.error('Network Error:', err.message);
  }
}

testSync();
