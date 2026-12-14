import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/i18n/language-context'

const COPIED_RESET_MS = 1600

async function writeClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  area.remove()
}

export function CopyButton({ value }: { value: string }) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    []
  )

  const handleCopy = async () => {
    try {
      await writeClipboard(value)
    } catch {
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS)
  }

  const action = copied ? t.about.legalCopied : t.about.legalCopy

  return (
    <button
      type="button"
      className={`copy-button${copied ? ' copy-button--copied' : ''}`}
      onClick={handleCopy}
      aria-label={`${action}: ${value}`}
      title={action}
    >
      <i className={`pi ${copied ? 'pi-check' : 'pi-copy'}`} aria-hidden="true" />
    </button>
  )
}
