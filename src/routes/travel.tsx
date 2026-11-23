import { createFileRoute } from '@tanstack/react-router'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'
import { LeafSprig } from '@/components/Motifs'
import { Section } from '@/components/Section'
import { PinterestBoard } from '@/components/PinterestBoard'
import {
  rsvpUrl,
  visaUrl,
  pobitoraSafariDetails,
  pobitoraSafariUrl,
  guwahatiProgramme,
  airbnbUrl,
  goaDetails,
  goaPinterestUrl,
} from '@/data/wedding'

export const Route = createFileRoute('/travel')({
  component: Travel,
})

function Travel() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="pointer-events-none absolute -right-8 bottom-16 h-64 w-36 rotate-12 opacity-60 sm:h-80"
        aria-hidden
      >
        <LeafSprig className="h-full w-full" />
      </div>

      <SiteNav />

      <main className="relative z-10 mx-auto max-w-2xl px-6 pb-24 pt-6 sm:px-10">
        <p className="rise rise-1 text-xs uppercase tracking-[0.35em] text-[var(--strawberry-deep)]">
          Beyond the wedding
        </p>
        <h1 className="font-display rise rise-2 mt-4 text-4xl text-[var(--ink)] sm:text-5xl">
          Travel &amp; FAQ
        </h1>
        <p className="rise rise-3 mt-4 text-[var(--ink-soft)]">
          Getting to Guwahati and staying on afterwards
        </p>

        <Section title="RSVP">
          <p>
            We need to confirm venues and food, so please send a definitive
            confirmation of your attendance at the wedding and the programme
            afterwards by mid-September. It takes about a minute.
          </p>
          <a
            href={rsvpUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-[var(--strawberry-deep)] px-7 py-3 text-sm font-medium tracking-wide text-[var(--cream)] transition-transform hover:-translate-y-0.5"
          >
            Fill out the RSVP form
          </a>
        </Section>

        <Section title="Weather">
          <p>
            Sunny and warm during the day in Guwahati, around 25–27°C, and
            mild at night (also see dresscode recommendations).
          </p>
        </Section>

        <Section title="Visa">
          <p>
            Foreigners need a visa. With a German passport, this can be
            applied for online as an e-Visa and is granted on arrival. The
            official website is a bit painful to navigate (especially uploading the photo and payment processing), but it's doable. Watch out for
            scam sites and third-party providers, they are not necessary.
          </p>
          <a
            href={visaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full border border-[var(--strawberry-deep)] px-6 py-2.5 text-sm font-medium text-[var(--strawberry-deep)] transition-colors hover:bg-[var(--strawberry-mist)]"
          >
            Apply for the e-Visa
          </a>
        </Section>

        <Section title="Getting there">
          <p>
            Guwahati has many daily flights from major hubs. Delhi is
            generally the shortest route, but others via major hubs like
            Bangalore, Mumbai, or Hyderabad can be cheaper. The best approach
            is booking a round trip to your hub of choice (via Air India or
            Lufthansa, usually cheaper as a round trip) and booking the leg
            to Guwahati separately depending on your stopover.
          </p>
          <p>
            From Frankfurt, we usually pay around 600€ for the Delhi flight and 150€
            for the Guwahati leg. Booking 2–3 months ahead is usually enough,
            though it depends a little on the situation in the Middle East.
          </p>
        </Section>

        <Section title="Accommodation">
          <p>
            We will book accommodation for everyone who needs it for the night
            of 6–7 February in{' '}
            <a
              href={airbnbUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--matcha-deep)] underline underline-offset-2 hover:text-[var(--strawberry-deep)]"
            >
              these apartments ↗
            </a>{' '}
            (cost covered by us). They are a 2 minute walk from the Kalita
            home, where the events on the first two days take place. This part
            of the city is a bit quieter, but the city center is easy to reach
            with a 15 minute Uber ride (around 1–2€).
          </p>
          <p>
            <strong className="text-[var(--ink)]">7–9 Feb (Sun–Tue), 2 nights:</strong>{' '}
            within Aroohan Serenity Resort or close by.
          </p>
          <p>
            Guwahati is a big city, so there are plenty of other
            accommodations you can book yourself. For the programme after the
            wedding (9–13 February), it's no longer necessary to stay close by,
            so feel free to find something elsewhere according to your plans.
          </p>
          <p>
            If you'd like us to book these apartments for further days before
            or after the wedding, please fill out the RSVP form above. The cost
            should be a bit cheaper than listed on Airbnb; we expect roughly
            10–20€ per person per night, depending on how we fill the
            apartments.
          </p>
        </Section>

        <Section title="After the wedding">
          <p>
            <strong className="text-[var(--ink)]">10 February — Pobitora Wildlife Safari:</strong>{' '}
            {pobitoraSafariDetails}
          </p>
          <a
            href={pobitoraSafariUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-medium text-[var(--matcha-deep)] underline underline-offset-2 hover:text-[var(--strawberry-deep)]"
          >
            More information on the Pobitora Safari ↗
          </a>
          <p className="pt-4">
            <strong className="text-[var(--ink)]">9–13 February — Guwahati:</strong>
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {guwahatiProgramme.map((item) => (
              <li key={item.day}>
                <strong className="text-[var(--ink)]">{item.day}:</strong>{' '}
                {item.text}
              </li>
            ))}
          </ul>
          <p className="pt-4">
            <strong className="text-[var(--ink)]">14 February onward — Goa:</strong>{' '}
            {goaDetails}
          </p>
          <PinterestBoard url={goaPinterestUrl} />
          <a
            href={goaPinterestUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-medium text-[var(--matcha-deep)] underline underline-offset-2 hover:text-[var(--strawberry-deep)]"
          >
            Open Goa board on Pinterest ↗
          </a>
        </Section>
      </main>

      <SiteFooter />
    </div>
  )
}
