/**
 * Infervue quote form: receives requests from infervue.com and emails them.
 *
 * Deploy: Extensions/Deploy → New deployment → type "Web app",
 *   Execute as: Me · Who has access: Anyone.
 * Mail is sent from the Google account that deploys the script.
 */

const RECIPIENT = 'hello@infervue.com';   // where quote requests go
const SHEET_ID = '';                       // optional: a Google Sheet ID to log every request
const MAX_PER_HOUR = 30;                   // simple flood guard for the whole form

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Bots fill hidden fields; people don't. Pretend success so bots learn nothing.
    if (p.website) return json_({ ok: true });

    const clip = (v, n) => String(v || '').trim().slice(0, n);
    const lang = p.lang === 'es' ? 'es' : 'en';
    const segment = clip(p.segment, 60);
    const name = clip(p.name, 120);
    const email = clip(p.email, 200);
    const location = clip(p.location, 160);
    const size = clip(p.size, 80);
    const message = clip(p.message, 4000);

    if (!name || !location || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ ok: false, error: 'invalid' });
    }

    const cache = CacheService.getScriptCache();
    const count = Number(cache.get('count') || 0);
    if (count >= MAX_PER_HOUR) return json_({ ok: false, error: 'busy' });
    cache.put('count', String(count + 1), 3600);

    const subject = 'Infervue quote request · ' + segment + ' · ' + location;
    const body = [
      'New request from infervue.com' + (lang === 'es' ? ' (Spanish page)' : ''),
      '',
      'Type: ' + segment,
      'Name: ' + name,
      'Email: ' + email,
      'Location: ' + location,
      'System size: ' + (size || '-'),
      '',
      message || '(no message)',
      '',
      'Reply to this email to answer ' + name + ' directly.'
    ].join('\n');

    MailApp.sendEmail({ to: RECIPIENT, replyTo: email, name: 'Infervue website', subject: subject, body: body });

    if (SHEET_ID) {
      SpreadsheetApp.openById(SHEET_ID).getSheets()[0]
        .appendRow([new Date(), lang, segment, name, email, location, size, message]);
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function doGet() {
  return json_({ ok: true, service: 'infervue-quote-form' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
