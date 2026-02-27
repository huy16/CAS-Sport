/**
 * CAS Sport — Google Apps Script Webhook
 * 
 * INSTRUCTIONS:
 * 1. Open Google Sheets → Create a new spreadsheet
 * 2. Name it "CAS Sport Tracking"
 * 3. Go to Extensions → Apps Script
 * 4. Paste this entire code in the editor
 * 5. Click "Deploy" → "New deployment"
 * 6. Type: "Web App" → Execute as: "Me" → Who has access: "Anyone"
 * 7. Click "Deploy" → Copy the Web App URL
 * 8. Paste the URL into src/services/sheetService.ts → SHEET_WEBHOOK_URL
 */

function doPost(e) {
    try {
        var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
        var data = JSON.parse(e.postData.contents);

        // Add headers if sheet is empty
        if (sheet.getLastRow() === 0) {
            sheet.appendRow([
                'Timestamp',
                'Employee Name',
                'Department',
                'Sport',
                'Tracking Type',
                'Duration (min)',
                'Distance (km)',
                'Calories',
                'Venue',
                'Status',
                'Notes'
            ]);
        }

        sheet.appendRow([
            new Date().toISOString(),
            data.name || '',
            data.department || '',
            data.sport || '',
            data.type || '',        // 'strava' | 'gps_checkin' | 'photo_upload'
            data.duration || '',
            data.distance || '',
            data.calories || '',
            data.venue || '',
            data.status || 'pending',
            data.notes || ''
        ]);

        return ContentService
            .createTextOutput(JSON.stringify({ result: 'success' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService
            .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

function doGet() {
    try {
        var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
        var data = sheet.getDataRange().getValues();
        var headers = data[0];
        var rows = data.slice(1).map(function (row) {
            var obj = {};
            headers.forEach(function (header, i) {
                obj[header] = row[i];
            });
            return obj;
        });

        return ContentService
            .createTextOutput(JSON.stringify({ result: 'success', data: rows }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService
            .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}
