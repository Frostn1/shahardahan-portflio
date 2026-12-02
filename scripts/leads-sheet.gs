// Google Apps Script, bound to the private "Leads" Google Sheet.
// Deploy as web app: execute as Me, access Anyone. Every call needs the secret.
// Run setup() once: it creates the secret and the notification address, and
// prints the secret to the execution log (it goes into Cloudflare only).
function setup() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SECRET")) props.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  if (!props.getProperty("NOTIFY_EMAIL")) props.setProperty("NOTIFY_EMAIL", Session.getEffectiveUser().getEmail());
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].setRightToLeft(true).setFrozenRows(1);
  MailApp.getRemainingDailyQuota();
  Logger.log("LEADS_WEBHOOK_SECRET = " + props.getProperty("SECRET"));
}

function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty("SECRET");
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return reply(false); }
  if (!secret || body.secret !== secret || !body.row) return reply(false);

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var keys = Object.keys(body.row);
    if (sheet.getLastRow() === 0) sheet.appendRow(["תאריך"].concat(keys));
    sheet.appendRow([new Date()].concat(keys.map(function (k) { return safe(body.row[k]); })));
    SpreadsheetApp.flush();
  } catch (err) {
    return reply(false);
  } finally {
    lock.releaseLock();
  }
  // A failed email must not report the saved lead as lost.
  try {
    var to = props.getProperty("NOTIFY_EMAIL");
    if (to) MailApp.sendEmail(to, "ליד חדש מהאתר: " + String(body.row["שם מלא"]).replace(/[\r\n]/g, " "),
      keys.map(function (k) { return k + ": " + body.row[k]; }).join("\n"));
  } catch (err) {}
  return reply(true);
}
// Always plain text: no formulas, no "5-7" turning into a date, no lost "+" in phones.
function safe(v) { v = String(v); return v ? "'" + v : ""; }
function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
