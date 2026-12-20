import { useEffect, useState } from 'react'

// Chrome/Edge on Android fire this event when the page is installable.
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type Mode = 'hidden' | 'prompt' | 'ios' | 'android' | 'desktop'

const DISMISS_KEY = 'dm-install-hint-dismissed'

// Small "add this app to your home screen" card. Hidden when already
// running as an installed app, or once dismissed.
export function InstallHint() {
  const [mode, setMode] = useState<Mode>('hidden')
  const [promptEvent, setPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    if (standalone || localStorage.getItem(DISMISS_KEY)) return

    const ua = navigator.userAgent
    const ios =
      /iphone|ipad|ipod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    setMode(ios ? 'ios' : /android/i.test(ua) ? 'android' : 'desktop')

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setPromptEvent(e as BeforeInstallPromptEvent)
      setMode('prompt')
    }
    const onInstalled = () => setMode('hidden')
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (mode === 'hidden') return null

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1')
    setMode('hidden')
  }

  const install = async () => {
    if (!promptEvent) return
    await promptEvent.prompt()
    const { outcome } = await promptEvent.userChoice
    if (outcome === 'accepted') setMode('hidden')
    setPromptEvent(null)
  }

  return (
    <div className="relative rounded-2xl border border-[var(--strawberry-soft)] bg-[var(--strawberry-mist)] p-5 pr-10">
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute right-3 top-3 h-7 w-7 rounded-full text-lg leading-none text-[var(--ink-soft)] hover:bg-[var(--strawberry-soft)]"
      >
        ×
      </button>
      <p className="font-display text-lg text-[var(--strawberry-deep)]">
        Keep this on your phone
      </p>
      {mode === 'prompt' && (
        <>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Install it like an app; it also works without internet.
          </p>
          <button
            type="button"
            onClick={install}
            className="mt-3 rounded-full bg-[var(--strawberry-deep)] px-5 py-2 text-sm font-medium text-[var(--cream)]"
          >
            Install app
          </button>
        </>
      )}
      {mode === 'ios' && (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          In Safari, tap the <strong>Share</strong> button{' '}
          <ShareIcon /> and then <strong>Add to Home Screen</strong>.
        </p>
      )}
      {mode === 'android' && (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          Open your browser menu <strong>⋮</strong> and choose{' '}
          <strong>Install app</strong> or <strong>Add to Home screen</strong>.
        </p>
      )}
      {mode === 'desktop' && (
        <p className="mt-1 text-sm text-[var(--ink-soft)]">
          Open this page on your phone to add it to your home screen.
        </p>
      )}
    </div>
  )
}

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline h-4 w-4 -translate-y-0.5 text-[var(--strawberry-deep)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Share"
    >
      <path d="M12 3v12M8 7l4-4 4 4" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  )
}
