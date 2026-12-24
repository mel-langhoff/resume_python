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

// This is a public form identifier, not a secret API key.
const formId = (import.meta.env.VITE_FORMSPREE_ID || '').trim()
export const contactEndpoint = /^[a-zA-Z0-9]+$/.test(formId)
  ? 'https://formspree.io/f/' + formId
  : ''

export function validateContact(data) {
  const keys = ['name', 'email', 'reason', 'subject', 'message']
  if (keys.some(key => !String(data.get(key) || '').trim())) {
    return 'Please complete all five fields.'
  }
  if (!contactReasons.includes(data.get('reason'))) {
    return 'Please select a reason for contacting me.'
  }
  return ''
}

export async function submitContact(data, signal) {
  if (!contactEndpoint) {
    throw new Error('Online sending is not configured yet. Please email Mel directly.')
  }
  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: data,
    signal,
  })

  // Never claim success if the service could not accept the submission.
  const result = await response.json().catch(() => null)
  if (!response.ok || !result || result.ok === false || result.errors?.length) {
    const message = response.status === 429
      ? 'Too many messages have been sent. Please try again later.'
      : 'Your message was not accepted. Please check the details and try again, or email Mel directly.'
    throw new Error(message)
  }
  return result
}
