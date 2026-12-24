export const contactEmail = 'mel@mel-langhoff.com'

export const contactReasons = [
  'Employment Opportunity',
  'Technical Project',
  'Art Commission',
  'Creative Collaboration',
  'Website Feedback',
  'Just Saying Hello',
  'Other',
]

export function buildContactDraft(fields) {
  const name = String(fields.name ?? '').trim().replace(/[\r\n]+/g, ' ')
  const email = String(fields.email ?? '').trim().replace(/[\r\n]+/g, ' ')
  const reason = String(fields.reason ?? '').trim()
  const subject = String(fields.subject ?? '').trim().replace(/[\r\n]+/g, ' ')
  const message = String(fields.message ?? '').trim().replace(/\r?\n/g, '\r\n')
  const body = ['Name: ' + name, 'Email: ' + email, 'Regarding: ' + reason, '', message].join('\r\n')
  const mailto = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  const text = ['To: ' + contactEmail, 'Subject: ' + subject, '', body].join('\r\n')
  return { mailto, subject, body, text }
}
