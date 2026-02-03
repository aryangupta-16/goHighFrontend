interface MailtoOptions {
  to: string
  subject?: string
  body?: string
  cc?: string
  bcc?: string
}

export function buildMailtoLink({ to, subject, body, cc, bcc }: MailtoOptions): string {
  const params = new URLSearchParams()

  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  if (cc) params.set('cc', cc)
  if (bcc) params.set('bcc', bcc)

  const query = params.toString()
  return `mailto:${to}${query ? `?${query}` : ''}`
}
