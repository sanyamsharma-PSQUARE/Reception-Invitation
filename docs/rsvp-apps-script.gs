// Google Apps Script for the reception RSVP. Paste into Extensions > Apps Script
// of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the web-app URL into
// RECEPTION.rsvpEndpoint in src/data/content.js.
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'Name', 'Attending', 'Accompanying guests', 'Dietary requirements', 'Message']);
    var clip = function (s, n) { return String(s || '').slice(0, n); };
    sheet.appendRow([new Date(), clip(d.name, 120), clip(d.attending, 20), Math.max(0, Math.min(10, Number(d.guests) || 0)), clip(d.dietary, 300), clip(d.message, 1000)]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
