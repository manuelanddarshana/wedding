import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Timeline } from '@/components/Timeline'
import { InstallHint } from '@/components/InstallHint'
import { BerryCluster } from '@/components/Motifs'
import {
  schedule,
  venues,
  extraPlaces,
  events,
  appUpdates,
  appIntro,
  contacts,
  visaUrl,
  weddingYear,
  type ScheduleItem,
} from '@/data/wedding'

// Compact, installable guest app (PWA). The manifest and service worker
// live in /public; only this page links the manifest, so only /app offers
// "Install". Content comes from src/data/wedding.ts like the rest of the site.

const base = import.meta.env.BASE_URL // '/wedding/'

export const Route = createFileRoute('/app')({
  head: () => ({
    meta: [
      { title: 'D & M · Guest app' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { name: 'theme-color', content: '#fbf7ef' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-title', content: 'D & M' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
    ],
    links: [
      { rel: 'manifest', href: `${base}app.webmanifest` },
      { rel: 'apple-touch-icon', href: `${base}icons/apple-touch-icon.png` },
      { rel: 'icon', type: 'image/png', href: `${base}icons/icon-192.png` },
    ],
  }),
  component: GuestApp,
})

type Tab = 'home' | 'schedule' | 'places' | 'info'

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'schedule', label: 'Schedule', icon: <CalendarIcon /> },
  { id: 'places', label: 'Places', icon: <PinIcon /> },
  { id: 'info', label: 'Info', icon: <InfoIcon /> },
]

function GuestApp() {
  const [tab, setTab] = useState<Tab>('home')

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register(`${base}app-sw.js`, { scope: base })
        .catch(() => {})
    }
  }, [])

  const select = (t: Tab) => {
    setTab(t)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-30 border-b border-[var(--matcha-soft)] bg-[var(--cream)]/90 px-5 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur">
        <div className="mx-auto flex max-w-md items-baseline justify-between">
          <span className="font-display text-xl text-[var(--strawberry-deep)]">
            D <span className="text-[var(--matcha-deep)]">&amp;</span> M
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--matcha-deep)]">
            6–8 Feb · Guwahati
          </span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-md px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-6">
        {tab === 'home' && <HomeTab onNavigate={select} />}
        {tab === 'schedule' && <ScheduleTab />}
        {tab === 'places' && <PlacesTab />}
        {tab === 'info' && <InfoTab />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--matcha-soft)] bg-[var(--cream)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {tabs.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => select(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-1 py-2.5 text-[11px] font-medium tracking-wide transition-colors ${
                  tab === t.id
                    ? 'text-[var(--strawberry-deep)]'
                    : 'text-[var(--ink-soft)]'
                }`}
              >
                <span className="h-6 w-6">{t.icon}</span>
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

// --- Home ------------------------------------------------------------------

function HomeTab({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  return (
    <div className="space-y-6">
      <p className="text-[var(--ink-soft)]">{appIntro}</p>
      <InstallHint />
      <NextUp onNavigate={onNavigate} />

      <section>
        <h2 className="font-display text-2xl text-[var(--matcha-deep)]">
          Updates
        </h2>
        <ul className="mt-3 space-y-3">
          {appUpdates.map((u, i) => (
            <li
              key={i}
              className="rounded-2xl bg-white/60 p-4 shadow-sm ring-1 ring-[var(--matcha-soft)]"
            >
              <p className="text-xs uppercase tracking-wider text-[var(--strawberry-deep)]">
                {u.date}
              </p>
              <p className="mt-1 text-[var(--ink)]">{u.text}</p>
              {u.place && (
                <a
                  href={u.place.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--matcha-mist)] px-4 py-2 text-sm font-medium text-[var(--matcha-deep)]"
                >
                  <span className="h-4 w-4">
                    <PinIcon />
                  </span>
                  {u.place.name} ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const dayOf = (item: ScheduleItem) => parseInt(item.date, 10) // "14 Feb onward" -> 14

// Today's date in India, as days since epoch, plus the day-of-February.
function indiaToday() {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date())
    .split('-')
    .map(Number)
  return Date.UTC(y, m - 1, d) / 86_400_000
}
const febDay = (day: number) => Date.UTC(weddingYear, 1, day) / 86_400_000

function NextUp({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  // Computed after hydration: the page is prerendered at build time, so the
  // date-dependent card must not be part of the static HTML.
  const [today, setToday] = useState<number | null>(null)
  useEffect(() => setToday(indiaToday()), [])

  if (today === null) {
    return <div className="h-40 rounded-3xl bg-[var(--matcha-mist)]" />
  }

  const firstDay = dayOf(schedule[0])
  const lastDay = dayOf(schedule[schedule.length - 1])
  const weddingDay = febDay(8)

  let heading: string
  let items: ScheduleItem[] = []
  let label = ''

  if (today < febDay(firstDay)) {
    const days = weddingDay - today
    heading = days === 1 ? '1 day to go' : `${days} days to go`
    label = 'First up'
    items = schedule.filter((s) => dayOf(s) === firstDay)
  } else if (today > febDay(lastDay)) {
    heading = 'Thank you for celebrating with us!'
  } else {
    const todays = schedule.filter((s) => febDay(dayOf(s)) === today)
    if (todays.length) {
      heading = today === weddingDay ? 'Wedding day!' : 'Today'
      items = todays
    } else {
      const next = schedule.find((s) => febDay(dayOf(s)) > today)
      heading = 'Free day'
      if (next) {
        label = `Next up · ${next.date}`
        items = schedule.filter((s) => s.date === next.date)
      }
    }
  }

  return (
    <section className="relative overflow-hidden rounded-3xl bg-[var(--matcha-mist)] p-6">
      <BerryCluster className="pointer-events-none absolute -right-3 top-1 h-20 w-20 opacity-70" />
      <p className="font-display text-3xl text-[var(--strawberry-deep)]">
        {heading}
      </p>
      {label && (
        <p className="mt-4 text-xs uppercase tracking-wider text-[var(--matcha-deep)]">
          {label}
        </p>
      )}
      {items.length > 0 && (
        <ul className="mt-2 space-y-2">
          {items.map((s, i) => (
            <li key={i}>
              <span className="text-xs uppercase tracking-wider text-[var(--matcha-deep)]">
                {s.time}
              </span>
              <p className="font-medium text-[var(--ink)]">{s.title}</p>
              {s.place && (
                <p className="text-sm text-[var(--ink-soft)]">{s.place}</p>
              )}
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={() => onNavigate('schedule')}
        className="mt-5 text-sm font-medium text-[var(--matcha-deep)] underline underline-offset-2"
      >
        Full schedule →
      </button>
    </section>
  )
}

// --- Schedule --------------------------------------------------------------

function ScheduleTab() {
  return (
    <div>
      <TabTitle>Schedule</TabTitle>
      <div className="mt-8">
        <Timeline items={schedule} />
      </div>
    </div>
  )
}

// --- Places ----------------------------------------------------------------

function PlacesTab() {
  const places = [
    ...venues.map((v) => ({ ...v, linkLabel: 'Open in Google Maps ↗' })),
    ...extraPlaces.map((p) => ({
      ...p,
      linkLabel: p.linkLabel ?? 'Open in Google Maps ↗',
    })),
  ]
  return (
    <div>
      <TabTitle>Places</TabTitle>
      <ul className="mt-6 space-y-4">
        {places.map((p) => (
          <li key={p.name}>
            <a
              href={p.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl bg-[var(--matcha-mist)] p-5 active:scale-[0.99]"
            >
              <p className="font-display text-xl text-[var(--matcha-deep)]">
                {p.name}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">{p.address}</p>
              <p className="mt-2 text-sm font-medium text-[var(--strawberry-deep)]">
                {p.linkLabel}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// --- Info ------------------------------------------------------------------

function InfoTab() {
  return (
    <div className="space-y-10">
      <div>
        <TabTitle>Good to know</TabTitle>
        <div className="mt-4 space-y-3 text-[var(--ink-soft)]">
          <p>
            <strong className="text-[var(--ink)]">Weather:</strong> sunny and
            warm during the day, around 25–27°C, mild at night.
          </p>
          <p>
            <strong className="text-[var(--ink)]">Visa:</strong> foreigners
            need one; the e-Visa is quick to get online.{' '}
            <a
              href={visaUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--matcha-deep)] underline underline-offset-2"
            >
              e-Visa portal ↗
            </a>
          </p>
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl text-[var(--matcha-deep)]">
          Contacts
        </h2>
        {contacts.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-[var(--matcha-mist)] p-4 text-sm text-[var(--ink-soft)]">
            The drivers' contacts, e.g. for coordinating your airport pickup,
            will be added here closer to the wedding.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {contacts.map((c) => {
              const digits = c.phone.replace(/[^\d+]/g, '')
              return (
                <li
                  key={c.name}
                  className="flex items-center justify-between rounded-2xl bg-[var(--matcha-mist)] p-4"
                >
                  <div>
                    <p className="font-medium text-[var(--ink)]">{c.name}</p>
                    <p className="text-sm text-[var(--ink-soft)]">{c.role}</p>
                  </div>
                  <div className="flex gap-2 text-sm font-medium">
                    <a
                      href={`tel:${digits}`}
                      className="rounded-full border border-[var(--matcha)] px-3 py-1.5 text-[var(--matcha-deep)]"
                    >
                      Call
                    </a>
                    {c.whatsapp && (
                      <a
                        href={`https://wa.me/${digits.replace('+', '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[var(--matcha-deep)] px-3 py-1.5 text-[var(--cream)]"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div>
        <h2 className="font-display text-2xl text-[var(--matcha-deep)]">
          Dress code
        </h2>
        <ul className="mt-4 space-y-3">
          {events.map((e) => (
            <li key={e.title} className="border-l-2 border-[var(--strawberry-soft)] pl-4">
              <p className="text-xs uppercase tracking-wider text-[var(--strawberry-deep)]">
                {e.date} · {e.time}
              </p>
              <p className="font-medium text-[var(--ink)]">{e.title}</p>
              <p className="text-sm text-[var(--ink-soft)]">{e.dressCode}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl text-[var(--matcha-deep)]">
          More details
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-medium">
          <FullSiteLink to="/travel">Travel &amp; FAQ</FullSiteLink>
          <FullSiteLink to="/events">Dress code ideas</FullSiteLink>
          <FullSiteLink to="/culture">Culture</FullSiteLink>
          <FullSiteLink to="/">Full website</FullSiteLink>
        </div>
      </div>
    </div>
  )
}

function FullSiteLink({
  to,
  children,
}: {
  to: '/' | '/travel' | '/events' | '/culture'
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="rounded-2xl border border-[var(--matcha)] px-4 py-3 text-center text-[var(--matcha-deep)]"
    >
      {children}
    </Link>
  )
}

function TabTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-display text-3xl text-[var(--ink)]">{children}</h1>
  )
}

// --- Icons -----------------------------------------------------------------

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-full w-full',
  'aria-hidden': true,
}

function HomeIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
    </svg>
  )
}
function CalendarIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  )
}
function PinIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}
function InfoIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  )
}
