/**
 * Esther & Joseph (#EJ27) wedding: RSVP + QR check-in
 * ------------------------------------------------
 * Paste this whole file into Extensions > Apps Script (replace everything),
 * set STAFF_PIN below, then Deploy > Manage deployments > Edit > New version.
 *
 *  - doPost  : receives the RSVP from the website and adds a row to the "RSVPs" sheet
 *  - doGet   : opened when someone scans a guest's QR code. Shows VALID / ALREADY CHECKED IN / NOT FOUND
 *              and lets your door staff tap "Check in" (needs the STAFF_PIN).
 */
var SHEET_NAME = 'RSVPs';
var STAFF_PIN = 'CHANGE-ME-1234';   // <-- choose a PIN and share it only with your door team
var HEADERS = ['Timestamp', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Pass code', 'Checked in', 'Checked in at'];
var COL = { code: 7, checked: 8, at: 9 };

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < HEADERS.length) {
    // older sheet from a previous version: add the new headers
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  }
  return sh;
}

/** Stop spreadsheet formulas: strip leading = + - @ and control characters from free text. */
function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim();
  v = v.replace(/^[=+\-@\t\r]+/, '');
  return v.slice(0, max || 200);
}
function cleanPhone_(v) {
  v = String(v == null ? '' : v).replace(/[^\d+]/g, '').slice(0, 20);   // keep digits and a leading +
  return v.charAt(0) === '+' ? '+' + v.slice(1).replace(/\+/g, '') : v.replace(/\+/g, '');
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true });                       // honeypot
    var name = clean_(d.name, 80), phone = cleanPhone_(d.phone);
    if (name.length < 2 || phone.length < 7) return json_({ ok: false, error: 'invalid' });
    var attending = /^joy/i.test(d.attending) ? 'Joyfully accept' : 'Regretfully decline';
    var guests = attending === 'Joyfully accept' ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0;
    var code = String(d.code || '').toUpperCase();
    if (!/^[A-Z]{2}-[A-HJ-NP-Z2-9]{8}$/.test(code)) code = '';
    if (attending !== 'Joyfully accept') code = '';

    var sh = getSheet_();
    var row = sh.getLastRow() + 1;
    // format as plain text first so leading zeros (0803...) and +234 are kept and nothing is treated as a formula
    sh.getRange(row, 1, 1, HEADERS.length).setNumberFormat('@');
    sh.getRange(row, 1, 1, HEADERS.length).setValues([[
      Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss'),
      name, phone, attending, String(guests), clean_(d.message, 400), code, '', ''
    ]]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Find a guest by pass code. Returns null if not found. */
function lookup_(code) {
  code = String(code || '').toUpperCase().trim();
  if (!/^[A-Z]{2}-[A-HJ-NP-Z2-9]{8}$/.test(code)) return null;
  var sh = getSheet_(), n = sh.getLastRow();
  if (n < 2) return null;
  var vals = sh.getRange(2, 1, n - 1, HEADERS.length).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (String(vals[i][COL.code - 1]).toUpperCase() === code) {
      return { row: i + 2, name: vals[i][1], guests: vals[i][4], attending: vals[i][3],
               checkedIn: String(vals[i][COL.checked - 1]).toLowerCase() === 'yes', at: String(vals[i][COL.at - 1]) };
    }
  }
  return null;
}

/** Called from the check-in page by door staff. */
function checkIn(code, pin) {
  if (String(pin) !== String(STAFF_PIN)) return { ok: false, error: 'Wrong PIN' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var g = lookup_(code);
    if (!g) return { ok: false, error: 'Code not found' };
    if (g.checkedIn) return { ok: false, error: 'Already checked in at ' + g.at, already: true };
    var sh = getSheet_(), at = Utilities.formatDate(new Date(), 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss');
    sh.getRange(g.row, COL.checked, 1, 2).setNumberFormat('@').setValues([['Yes', at]]);
    return { ok: true, name: g.name, guests: g.guests, at: at };
  } finally { lock.releaseLock(); }
}

function esc_(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

function doGet(e) {
  var code = e && e.parameter && e.parameter.v;
  if (!code) return json_({ ok: true, service: 'wedding-rsvp' });
  var g = lookup_(code);
  if (e.parameter.format === 'json') return json_(g ? { ok: true, valid: g.attending === 'Joyfully accept', name: g.name, guests: g.guests, checkedIn: g.checkedIn, at: g.at } : { ok: false, valid: false });

  var status, colour, detail = '';
  if (!g || g.attending !== 'Joyfully accept') { status = 'NOT FOUND'; colour = '#A3261B'; detail = 'This code is not on the guest list.'; }
  else if (g.checkedIn) { status = 'ALREADY CHECKED IN'; colour = '#B7791F'; detail = esc_(g.name) + ' · ' + esc_(g.guests) + ' guest(s)<br>Checked in at ' + esc_(g.at); }
  else { status = 'VALID INVITATION'; colour = '#5B3F7C'; detail = '<b style="font-size:24px">' + esc_(g.name) + '</b><br>Admits ' + esc_(g.guests) + ' guest(s)'; }
  var canCheck = g && g.attending === 'Joyfully accept' && !g.checkedIn;
  var html =
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{font-family:Georgia,serif;margin:0;background:#1B1840;color:#FFFBFD;text-align:center;padding:24px}' +
    '.card{max-width:420px;margin:30px auto;background:#FFFBFD;color:#1B1840;border-radius:12px;padding:28px;border:2px solid #C79A4B}' +
    '.s{display:inline-block;color:#fff;background:' + colour + ';padding:10px 18px;border-radius:999px;font:700 14px Arial;letter-spacing:.1em}' +
    'input,button{font-size:18px;padding:12px;border-radius:8px;border:1px solid #999;width:100%;box-sizing:border-box;margin-top:12px}' +
    'button{background:#5B3F7C;color:#fff;border:0;font-weight:700}</style></head><body><div class="card">' +
    '<p style="letter-spacing:.2em;font:12px Arial">ESTHER &amp; JOSEPH · 17 APR 2027</p>' +
    '<p><span class="s">' + status + '</span></p><p style="font-size:18px;line-height:1.5">' + detail + '</p>' +
    '<p style="font:13px Arial;color:#6B5A48">Code: ' + esc_(code) + '</p>' +
    (canCheck ? '<input id="pin" type="password" inputmode="numeric" placeholder="Staff PIN"><button id="b">Check in</button><p id="r" style="font:15px Arial"></p>' +
      '<script>document.getElementById("b").onclick=function(){var r=document.getElementById("r");r.textContent="Checking...";' +
      'google.script.run.withSuccessHandler(function(x){r.style.color=x.ok?"#5B3F7C":"#A3261B";r.textContent=x.ok?"Checked in: "+x.name:x.error;if(x.ok)document.getElementById("b").style.display="none"})' +
      '.checkIn(' + JSON.stringify(String(code)) + ',document.getElementById("pin").value)}</script>' : '') +
    '</div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('Wedding check-in').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
