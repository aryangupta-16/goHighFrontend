export type ShareResult = 'shared' | 'copied' | 'failed'

interface SharePayload {
  title: string
  url: string
  text?: string
}

export async function shareOrCopy({ title, url, text }: SharePayload): Promise<ShareResult> {
  if (typeof navigator === 'undefined') {
    return 'failed'
  }

  try {
    if (navigator.share) {
      await navigator.share({ title, url, text })
      return 'shared'
    }
  } catch {
    // ignore and fallback to clipboard
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
      return 'copied'
    }
  } catch {
    // ignore
  }

  return 'failed'
}
