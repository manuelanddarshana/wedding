import { Link } from '@tanstack/react-router'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[var(--matcha-soft)] px-6 py-10 text-center sm:px-10">
      <p className="font-display text-xl italic text-[var(--strawberry-deep)]">
        Dr. Darshana &amp; Dr. Manuel
      </p>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">
        6–8 February · Guwahati, Assam, India
      </p>
      <Link
        to="/app"
        className="mt-4 inline-block text-sm font-medium text-[var(--matcha-deep)] underline underline-offset-2 hover:text-[var(--strawberry-deep)]"
      >
        Guest app for your phone
      </Link>
    </footer>
  )
}
