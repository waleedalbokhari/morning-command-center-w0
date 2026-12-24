'use client'

import { useState } from 'react'

export function CopyPrompt({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false)

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="prompt-box">
      <p>{prompt}</p>
      <button className="copy-button" type="button" onClick={copyPrompt}>
        <span aria-hidden="true">{copied ? '✓' : '↗'}</span>
        {copied ? 'Copied' : 'Copy example prompt'}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? 'Example prompt copied to clipboard.' : ''}</span>
    </div>
  )
}
