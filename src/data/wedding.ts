export type ScheduleItem = {
  date: string
  time: string
  title: string
  place?: string
  note?: string
  optional?: boolean
}

export const postWeddingSchedule: ScheduleItem[] = [
  {
    date: '9 Feb',
    time: 'All day',
    title: 'Back to Guwahati, calming down from the party',
  },
  {
    date: '10 Feb',
    time: 'All day',
    title: 'Pobitora Sanctuary — rhinos and elephants',
    note: 'With a stopover at Panikhaiti. Voluntary, see Travel & FAQ for details.',
    optional: true,
  },
  {
    date: '11 Feb',
    time: 'Day & evening',
    title: 'Amchong tea estate and sunset Brahmaputra cruise',
    note: 'Tea estate visit during the day, river cruise in the late afternoon/evening, with the option of dinner together.',
    optional: true,
  },
  {
    date: '12 Feb',
    time: 'Day',
    title: 'Brahmaputra Heritage Center and riverfront walk',
    note: 'Late lunch at Michinga for local, tribal and northeastern food.',
    optional: true,
  },
  {
    date: '13 Feb',
    time: 'Break day',
    title: 'Souvenir and clothes shopping, or head back to Germany',
    optional: true,
  },
  {
    date: '14 Feb onward',
    time: 'Trip',
    title: 'Onward to Goa, then home',
    optional: true,
  },
]

export const schedule: ScheduleItem[] = [
  {
    date: '5 Feb',
    time: 'Daytime',
    title: 'Outfit Shopping (voluntary)',
    note: 'A group trip into Guwahati to shop for wedding outfits together — entirely optional, join if you like.',
  },
  {
    date: '6 Feb',
    time: 'Afternoon',
    title: 'Henna (Mehndi)',
    place: 'Kalita home, Shyamalaya',
  },
  {
    date: '6 Feb',
    time: 'Evening',
    title: 'Welcome Dinner',
    place: 'Kalita home, Shyamalaya',
  },
  {
    date: '7 Feb',
    time: 'During the day',
    title: 'Haldi and Games',
    place: 'Kalita home, Shyamalaya',
  },
  {
    date: '7 Feb',
    time: 'Afternoon',
    title: 'Transfer to the wedding location',
    place: 'Aroohan Serenity Resort',
  },
  {
    date: '8 Feb',
    time: 'Daytime',
    title: 'Wedding Day — Traditional Assamese Wedding',
    place: 'Aroohan Serenity Resort',
  },
  {
    date: '8 Feb',
    time: 'Evening',
    title: 'Cocktail Party & Sangeet',
    place: 'Aroohan Serenity Resort',
    note: 'Dance and music performances',
  },
  ...postWeddingSchedule,
]

export const venues = [
  {
    name: 'Kalita home, Shyamalaya',
    address: 'House No. 22, Ananda Nagar, Jyotinagar, Bamunimaidan, Guwahati',
    mapsUrl: 'https://maps.app.goo.gl/aBkzisu1DzFcJG5e8',
  },
  {
    name: 'Aroohan Serenity Resort',
    address: 'Chandrapur Bagicha Rd, Guwahati, Assam 781150, India',
    mapsUrl: 'https://maps.app.goo.gl/boMMumyTTv4yY1Vv9',
  },
]

export const rsvpUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfZe09EqcYo2B3aK-bhw4C2NMH2nNF5VzBnIXlBaMUpn8w2gQ/viewform?usp=header'

export const visaUrl = 'https://indianvisaonline.gov.in/evisa/tvoa.html'

export type EventInfo = {
  title: string
  date: string
  time: string
  place: string
  dressCode: string
  dressCodeDetails: string
  pinterestUrl: string
}

// Shown at the top of the Events & Dress Code page, above the general
// notes and the per-event breakdown.
export const shoppingTripDetails =
  "We'll organize a voluntary group trip into Guwahati on 5 February to shop for outfits together. Clothes in India can be very affordable — some pieces from as little as 10–20€ — and it's also a good opportunity to pick up something fancier to take home. Entirely optional, of course."

// General notes shown at the top of the Events & Dress Code page, above
// the per-event breakdown.
export const dressCodeNotes = [
  'Indian ethnic (formal) wear is welcome but never required; please feel free to come as you are.',
  'No colours are strictly enforced for the dress codes, but please avoid darker colours during the day events; they are welcome for the evening events.',
]

export const events: EventInfo[] = [
  {
    title: 'Henna (Mehndi)',
    date: '6 Feb',
    time: 'Afternoon',
    place: 'Kalita home, Shyamalaya',
    dressCode: 'Indian Casual',
    dressCodeDetails:
      'Think bright, festive, and comfortable. This is a relaxed daytime event where henna is applied, so avoid anything precious or tight-fitting on the hands/arms. Flowy dresses, jumpsuits, or Indian-inspired kurtas work well. Flat sandals recommended as seating is often on the floor or low stools.',
    pinterestUrl: 'https://www.pinterest.de/sciencebyteswithliza/mehendihenna/',
  },
  {
    title: 'Welcome Dinner',
    date: '6 Feb',
    time: 'Evening',
    place: 'Kalita home, Shyamalaya',
    dressCode: 'Smart Casual',
    dressCodeDetails:
      'An easy first-night mixer. Think "nice dinner out": maxi dresses or button-down with trousers, no tie required. This is a good event to ease into Indian-inspired fabrics (printed maxis, a nice kurta set, salwar kameez sets, sharara sets) without needing full traditional wear.',
    pinterestUrl: 'https://www.pinterest.de/sciencebyteswithliza/welcome-dinner/',
  },
  {
    title: 'Haldi and Games',
    date: '7 Feb',
    time: 'During the day',
    place: 'Kalita home, Shyamalaya',
    dressCode: 'Yellow & Bright Colors',
    dressCodeDetails:
      'Haldi (turmeric) is the color of the day, so lean into yellow — mustard, sunflower, marigold — along with other bright, festive shades like orange, coral, or fuchsia. Cotton or other washable fabrics over silk. Flat, comfortable shoes, since seating is often on the floor.',
    pinterestUrl: 'https://www.pinterest.de/sciencebyteswithliza/haldi/',
  },
  {
    title: 'Traditional Assamese Wedding',
    date: '8 Feb',
    time: 'Daytime',
    place: 'Aroohan Serenity Resort',
    dressCode: 'Formal Traditional / Indian Formal Attire Encouraged',
    dressCodeDetails:
      "This is the main ceremony — more formal and culturally rooted. Guests are welcome (and encouraged) to wear Indian formalwear if they'd like to participate in the spirit: sarees, salwar suits, or kurta-pajamas, or even the traditional Assamese mekhela sador, can often be rented or bought locally — or a modest, elegant Western outfit works too (below-knee or maxi length). Avoid complete white (traditionally associated with mourning in Hindu tradition). Comfortable shoes are a requirement as the ceremonies can run long.",
    pinterestUrl: 'https://www.pinterest.de/sciencebyteswithliza/wedding-day/',
  },
  {
    title: 'Cocktail Party & Sangeet',
    date: '8 Feb',
    time: 'Evening',
    place: 'Aroohan Serenity Resort',
    dressCode: 'Indian Glam / Black Tie Optional',
    dressCodeDetails:
      'The big celebratory finale, you need to dress to dance. Think sparkle, sequins, jewel tones, or a fun Indian fusion look (a sharara set, a sequined gown, a statement Indo-western outfit). Suits or bold cocktail dresses are equally welcome. This is the event to go all out.',
    pinterestUrl: 'https://www.pinterest.de/sciencebyteswithliza/sangeet-and-cocktail/',
  },
]

export const pobitoraSafariDetails =
  "For anyone who'd like to see Assamese wildlife — including elephants and rhinos — we'll organize a voluntary full-day trip to Pobitora National Park on 10 February, with a stopover at Panikhaiti on the way. The safari itself is ₹6,300 per person (currently around 55€), plus a bit extra for transport."

export const pobitoraSafariUrl =
  'https://www.pobitorawildlifesanctuary.in/online-pobitora-safari-booking.php'

export const guwahatiProgramme = [
  { day: '9 February', text: 'Back in Guwahati, calming down from the party.' },
  {
    day: '10 February',
    text: 'Pobitora Sanctuary to see rhinos and elephants (see above), with a stopover at Panikhaiti.',
  },
  {
    day: '11 February',
    text: 'Daytime visit to the Amchong tea estate, and a sunset river cruise on the Brahmaputra in the late afternoon/evening, with the option of dinner together.',
  },
  {
    day: '12 February',
    text: 'Day visit to the Brahmaputra Heritage Center, a walk along the riverfront, and a late lunch at Michinga for local, tribal and northeastern food.',
  },
  {
    day: '13 February',
    text: 'Break day: souvenir and clothes shopping, or head back to Germany.',
  },
]

export const airbnbUrl = 'https://www.airbnb.de/rooms/1363082125120794484'

export const goaDetails =
  'Not planned in detail yet. We will probably settle on a shared beach/area together depending on how many people join.'

export const goaPinterestUrl = 'https://www.pinterest.de/sciencebyteswithliza/goa/'

export type CultureSection = {
  title: string
  // Full body copy, one entry per paragraph. Omit (leave undefined) for
  // sections not written yet — those fall back to `teaser` + a "to be
  // filled in" placeholder on the page.
  paragraphs?: string[]
  teaser: string
}

export const cultureSections: CultureSection[] = [
  {
    title: 'Assam',
    teaser:
      "Where Assam sits within India, the Northeast's cultural diversity, and the landscape shaping it.",
    paragraphs: [
      "Assam is home to more than 30 million people. It's connected to the rest of India only via the \"Chicken's Neck,\" a narrow 22 km strip of land. Since this corridor is the sole land link between the Northeast and mainland India, Assam, and Guwahati in particular, has become a natural hub and gateway for the whole region.",
      "Culturally, Assam differs quite a bit from mainland India. The language, Assamese, even uses a distinct script. This diversity defines the Northeast as a whole, with dozens of distinct languages and ethnic groups, many belonging to the Tibeto-Burman family rather than the Indo-Aryan languages of the Indian mainland, and each with their own customs, dress, and cuisine.",
      "The landscape is dominated by the valley of the Brahmaputra, one of the largest rivers in the world. Assam is bordered by hills and mountains on all sides: Arunachal Pradesh to the north, Meghalaya to the south, and Nagaland to the east. Assam is squeezed tightly between the Bay of Bengal and the Himalayas, and this in-between position keeps its climate fairly temperate year-round.",
    ],
  },
  {
    title: 'Guwahati',
    teaser: 'The city hosting the wedding.',
    paragraphs: [
      'Guwahati is the capital of Assam, with more than 1 million inhabitants, and one of the fastest-growing cities in India. This shows in the constant construction — bridges, flyovers, and other infrastructure projects — underway throughout the city, including the new airport that recently opened. Traffic is usually decent though, thanks to the flyovers.',
    ],
  },
  {
    title: 'Food',
    teaser: 'Assamese culinary tradition, distinct from North and South Indian cuisine.',
    paragraphs: [
      'Assamese food differs noticeably from typical North Indian cuisine. It features a wide variety of vegetables, fermented dishes, and fish, and is generally less heavily spiced than the North Indian dishes known in the West. Assam tea, meanwhile, is strong and traditionally served with milk, sugar, and spices.',
      "Given how diverse the Northeast is, the food changes a lot from state to state too. Naga cuisine, for example, is known for its use of pork, bamboo shoot, and very hot chillies, and can be found in Guwahati. After the wedding, we'll also get to try local, tribal and northeastern food in Guwahati.",
    ],
  },
  {
    title: 'The Assamese Wedding',
    teaser: 'The rituals and traditions behind the ceremony itself.',
  },
]

// ---------------------------------------------------------------------------
// Guest app (/app): compact, installable version of the site for phones.
// ---------------------------------------------------------------------------

// Year of the wedding; schedule `date` strings ("6 Feb") don't carry one.
// Used by the guest app to work out "today" / "next up" (in India time).
export const weddingYear = 2027

// Short explainer at the top of the guest app's Home tab.
export const appIntro =
  "This app shows each day's schedule, with locations and meeting times. For the day trips after the wedding, we'll post here when and where to meet, with the location. You'll also find the drivers' contacts here, e.g. for coordinating your airport pickup."

// Short news items shown on the guest app's Home tab, newest first. Add an
// entry here (and push) to announce a change — guests see it the next time
// they open the app. For anything urgent, also post in the WhatsApp group.
// Optional `place` adds a map button, e.g. for a meeting point:
//   { date: '10 Feb', text: 'Pobitora: meet at 7:00 at the resort gate.',
//     place: { name: 'Resort gate', mapsUrl: 'https://maps.app.goo.gl/…' } }
export type AppUpdate = {
  date: string
  text: string
  place?: { name: string; mapsUrl: string }
}

export const appUpdates: AppUpdate[] = [
  {
    date: '20 Dec',
    text: 'Welcome to the guest app, which collects the schedule, places and practical information. We will post any changes here.',
  },
]

// Places listed in the guest app, in addition to `venues`.
export type Place = {
  name: string
  address: string
  mapsUrl: string
  linkLabel?: string // defaults to "Open in Google Maps ↗"
}

export const extraPlaces: Place[] = [
  {
    name: 'Guwahati Airport (GAU)',
    address: 'Lokpriya Gopinath Bordoloi International Airport, Borjhar',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Lokpriya+Gopinath+Bordoloi+International+Airport',
  },
]

// Contact people (e.g. drivers) shown in the guest app's Info tab; a
// "coming soon" note is shown while empty. Phone numbers
// in international format, e.g. '+49 151 2345678'; `whatsapp` adds a chat link.
export type Contact = { name: string; role: string; phone: string; whatsapp?: boolean }

export const contacts: Contact[] = []

// Weather / packing advice, shown on the Travel & FAQ page and in the
// guest app's FAQ.
export const weatherNote =
  'Days in Guwahati in February are usually pleasant, around 20–25°C, but mornings and evenings can get quite cool, sometimes down to about 10°C, and it is cooler out in the open and by the river. Please pack some warmer clothes as a backup: a sweater or light jacket, and a shawl or wrap for the evening events.'
