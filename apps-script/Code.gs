/**
 * Infervue quote form: receives requests from infervue.com and emails them.
 *
 * Deploy: Extensions/Deploy → New deployment → type "Web app",
 *   Execute as: Me · Who has access: Anyone.
 * Requests land as unread messages in the inbox of the Google account that
 * deploys the script (Gmail API advanced service required).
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

    deliver_(subject, body, email);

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

/**
 * Puts the request straight into the inbox of the account running the script,
 * as an unread message, instead of sending an email. (Gmail files mail you send
 * to yourself, or to your own alias, under Sent only.) Needs the Gmail API
 * advanced service: Services → + → Gmail API. Falls back to sending if that fails.
 */
function deliver_(subject, body, replyTo) {
  const b64 = s => Utilities.base64Encode(s, Utilities.Charset.UTF_8);
  try {
    const raw = [
      'From: Infervue website <' + RECIPIENT + '>',
      'To: ' + RECIPIENT,
      'Reply-To: ' + replyTo,
      'Subject: =?UTF-8?B?' + b64(subject) + '?=',
      'Date: ' + new Date().toUTCString(),
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      b64(body)
    ].join('\r\n');
    Gmail.Users.Messages.insert(
      { raw: Utilities.base64EncodeWebSafe(raw, Utilities.Charset.UTF_8), labelIds: ['INBOX', 'UNREAD'] },
      'me'
    );
  } catch (err) {
    console.error('Inbox insert failed, sending instead: ' + err);
    MailApp.sendEmail({ to: RECIPIENT, replyTo: replyTo, name: 'Infervue website', subject: subject, body: body });
  }
}

/** Run once from the editor after adding the Gmail API service, to grant access. */
function authorize() {
  Gmail.Users.getProfile('me');
  MailApp.getRemainingDailyQuota();
  if (SHEET_ID) SpreadsheetApp.openById(SHEET_ID).getName();
}

function doGet() {
  return json_({ ok: true, service: 'infervue-quote-form' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
