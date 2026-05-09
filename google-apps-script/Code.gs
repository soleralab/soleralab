const SHEET_NAME = 'Leads';
const BUSINESS_EMAIL = 'info.soleralab@gmail.com';

function doPost(e) {
  try {
    const data = getPayload_(e);
    const sheet = getOrCreateSheet_();

    const receivedAt = new Date();
    sheet.appendRow([
      receivedAt,
      data.name || '',
      data.email || '',
      data.date || '',
      data.guests || '',
      data.location || '',
      data.dietary_requirements || '',
      data.message || '',
      'NEW',
      ''
    ]);

    if (data.email) {
      MailApp.sendEmail({
        to: data.email,
        subject: 'Solera enquiry received',
        htmlBody: buildClientReply_(data),
        name: 'Solera',
        replyTo: BUSINESS_EMAIL
      });
    }

    MailApp.sendEmail({
      to: BUSINESS_EMAIL,
      subject: `New Solera enquiry: ${data.name || 'New lead'}`,
      htmlBody: buildInternalSummary_(data, receivedAt),
      name: 'Solera'
    });

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error) });
  }
}

function doGet() {
  return jsonResponse_({ ok: true, message: 'Solera lead endpoint is running.' });
}

function getPayload_(e) {
  const raw = e && e.postData && e.postData.contents;

  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      // Fall back to standard form submissions.
    }
  }

  return (e && e.parameter) || {};
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Date received',
      'Name',
      'Email',
      'Event date',
      'Guests',
      'Location',
      'Dietary requirements',
      'Message',
      'Status',
      'Next follow-up'
    ]);
  }

  return sheet;
}

function buildClientReply_(data) {
  const name = data.name || 'there';
  return `
    <p>Hello ${escapeHtml_(name)},</p>
    <p>Thank you for your enquiry.</p>
    <p>We have received your details and will review the date, guest count, and event notes before replying with the most suitable direction for your booking.</p>
    <p>Best,<br>Solera</p>
  `;
}

function buildInternalSummary_(data, receivedAt) {
  return `
    <p><strong>New Solera enquiry received</strong></p>
    <p><strong>Date received:</strong> ${escapeHtml_(receivedAt.toString())}</p>
    <p><strong>Name:</strong> ${escapeHtml_(data.name || '')}</p>
    <p><strong>Email:</strong> ${escapeHtml_(data.email || '')}</p>
    <p><strong>Event date:</strong> ${escapeHtml_(data.date || '')}</p>
    <p><strong>Guests:</strong> ${escapeHtml_(data.guests || '')}</p>
    <p><strong>Location:</strong> ${escapeHtml_(data.location || '')}</p>
    <p><strong>Dietary requirements:</strong> ${escapeHtml_(data.dietary_requirements || '')}</p>
    <p><strong>Message:</strong><br>${escapeHtml_(data.message || '').replace(/\n/g, '<br>')}</p>
  `;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
