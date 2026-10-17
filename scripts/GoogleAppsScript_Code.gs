/**
 * ==============================================================================
 * MOVING FORWARD SOLUTIONS COMPANY (MFSC) - USER ASSESSMENTS TRACKER WEBHOOK
 * ==============================================================================
 * Target Google Sheet: https://docs.google.com/spreadsheets/d/1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg/edit
 * Sheet ID: 1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg
 * Apps Script Project ID: 1YVVx7JSPbRL7yUFAMRHFsR9uC48Fe74H6TeqpmEue41ihrG5L3XqZvq9
 *
 * HOW TO DEPLOY:
 * 1. Open Google Sheets -> Extensions -> Apps Script (or https://script.google.com/home/projects/1YVVx7JSPbRL7yUFAMRHFsR9uC48Fe74H6TeqpmEue41ihrG5L3XqZvq9/edit)
 * 2. Replace any code in "Code.gs" with this entire script.
 * 3. Click Save (Disk icon).
 * 4. Click the blue "Deploy" button (top-right) -> "New deployment".
 * 5. Click the gear icon next to "Select type" -> select "Web app".
 * 6. Set Description: "MFSC Assessment Webhook v1"
 * 7. Set "Execute as": "Me" (your email)
 * 8. Set "Who has access": "Anyone"  <-- CRITICAL for public web app leads
 * 9. Click "Deploy". Grant permissions if Google asks.
 * 10. Copy the "Web app URL" (starts with https://script.google.com/macros/s/.../exec)
 *     and paste it into .env as:
 *     VITE_ASSESSMENT_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
 * ==============================================================================
 */

var SPREADSHEET_ID = "1eKZi80fQV4Z1_SkOcXop2a7VNZxulevk2jIfGqCo2gg";
var SHEET_NAME = "Sheet1";

/**
 * HTTP POST Handler - Receives assessment leads from the website and appends to Sheet1
 */
function doPost(e) {
  try {
    var ss;
    try {
      ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (openErr) {
      ss = SpreadsheetApp.getActiveSpreadsheet();
    }

    if (!ss) {
      throw new Error("Could not locate Spreadsheet with ID: " + SPREADSHEET_ID);
    }

    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    // Parse incoming payload
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // Standardize Fields to match Row 7 Table Headers:
    // A: Submission Timestamp
    // B: User ID (Firebase UID)
    // C: Full Name
    // D: Email Address
    // E: Auth Provider
    // F: Assessment Title / Category
    // G: Score (%)
    // H: Completion Status
    // I: Feedback / Notes

    var timestamp = data.timestamp || Utilities.formatDate(new Date(), "America/Chicago", "yyyy-MM-dd HH:mm:ss");
    var uid = data.uid || ("anon_" + new Date().getTime());
    var fullName = data.fullName || "Anonymous Leader";
    var workEmail = data.workEmail || data.email || "N/A";
    var authProvider = data.authProvider || data.businessName || "Web Diagnostic";
    var title = data.title || data.assessmentTitle || "Workforce Strategy Diagnostic";
    var score = data.score || "N/A";
    var status = data.status || "Completed";
    var notes = data.notes || ("Company: " + (data.businessName || "N/A"));

    var rowValues = data.rawValues || [
      timestamp,
      uid,
      fullName,
      workEmail,
      authProvider,
      title,
      score,
      status,
      notes
    ];

    // Append to sheet
    sheet.appendRow(rowValues);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "success",
        message: "Assessment lead recorded successfully in Google Sheet",
        row: rowValues
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: "error",
        error: err.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * HTTP GET Handler - Test endpoint for verifying webhook status in browser
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: "active",
      message: "MFSC Assessment Google Sheet Webhook is active and listening.",
      spreadsheetId: SPREADSHEET_ID,
      sheetName: SHEET_NAME
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
