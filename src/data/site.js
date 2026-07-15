// ============================================================
// WESTMOOR BARBER STYLE SHOP — SITE CONFIG
// Edit everything about the business in this one file.
// Prices marked PLACEHOLDER should be replaced with real prices.
// ============================================================

export const business = {
  name: 'Westmoor Barber Style Shop',
  shortName: 'Westmoor Barber',
  tagline: "Sunnyvale's neighborhood barbershop since 1963.",
  established: 1963,
  phoneDisplay: '408-739-2911',
  phoneHref: 'tel:4087392911',
  email: 'tskarset@aol.com',
  emailHref: 'mailto:tskarset@aol.com',
  address: {
    street: '12775 Mary Ave',
    city: 'Sunnyvale',
    state: 'CA',
    full: '12775 Mary Ave, Sunnyvale, CA',
  },
  // Replace with the exact Google Maps share link for the shop if desired.
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Westmoor+Barber+Style+Shop+12775+Mary+Ave+Sunnyvale+CA',
  // Replace with the official Google Maps embed URL (Share > Embed a map) if desired.
  mapEmbedUrl:
    'https://www.google.com/maps?q=12775+Mary+Ave,+Sunnyvale,+CA&output=embed',
  hours: {
    display: 'Mon–Sat, 8:30 AM–8:30 PM',
    long: 'Monday through Saturday, 8:30 AM to 8:30 PM',
    closed: 'Closed Sunday unless otherwise specified',
    // Structured hours used by the live "Open now" indicator.
    openMinutes: 8 * 60 + 30, // 8:30 AM
    closeMinutes: 20 * 60 + 30, // 8:30 PM
    days: [1, 2, 3, 4, 5, 6], // Mon–Sat (0 = Sunday)
  },
  walkIns: 'Walk-ins welcome',
  appointments: 'Call for appointments',
  nearbyCities: ['Sunnyvale', 'Los Altos', 'Mountain View'],
  nearbyLine: 'Serving Sunnyvale, Los Altos, Mountain View, and the surrounding area.',
}

// ------------------------------------------------------------
// PRICING — the whole menu is two prices. The senior cut is
// $10 less than the regular cut. Dollar amounts are
// PLACEHOLDERS until the owner confirms the real prices.
// ------------------------------------------------------------
export const pricing = {
  haircut: {
    name: 'Haircut',
    price: '$30', // PLACEHOLDER — confirm with owner
    description:
      'Any cut, any style — fade, taper, crop, classic, or longer on top. Scissors, clippers, and a clean finish around the neck and ears.',
    duration: '~30–40 min',
    note: 'Walk in or call ahead',
  },
  senior: {
    name: 'Senior Cut',
    price: '$20', // PLACEHOLDER — always $10 less than the regular cut
    description:
      'Same chair, same care, ten dollars less. For our senior customers — including plenty who have been coming since the beginning.',
    duration: '~30 min',
    note: 'Walk in any time',
  },
}

// Styles shown in the interactive "whatever you're going for" picker.
export const styles = [
  {
    name: 'Fade',
    blurb: 'Low, mid, or high — blended smooth with a crisp finish. The most-asked-for cut in the shop right now.',
  },
  {
    name: 'Taper',
    blurb: 'Clean around the ears and neckline, length kept up top. Sharp without going all the way down to skin.',
  },
  {
    name: 'Classic',
    blurb: 'Side part, crew cut, businessman’s trim — the cuts this shop has been getting right since 1963.',
  },
  {
    name: 'Crop',
    blurb: 'Textured on top, tight on the sides. Modern, low-maintenance, and grows out clean.',
  },
  {
    name: 'Longer styles',
    blurb: 'Keeping it long? We shape it, take the weight out, and clean up the edges without taking too much.',
  },
  {
    name: 'Lineup',
    blurb: 'Hairline, temples, and edges squared away. The finishing detail that makes the whole cut look intentional.',
  },
]

// ------------------------------------------------------------
// GALLERY — all photos are real shots of the shop.
// Add haircut photos here as they're taken; the grid adapts.
// ------------------------------------------------------------
export const gallery = [
  {
    src: '/images/interior-wide.jpg',
    alt: 'Inside Westmoor Barber Style Shop — vintage red barber chairs, black-and-white checkered floor, and warm wood-paneled walls',
    caption: 'The shop floor — same checkered tile, same standards',
    category: 'Shop',
    featured: true,
  },
  {
    src: '/images/interior-chairs.jpg',
    alt: 'Two classic red leather barber chairs on a checkered floor at Westmoor Barber Style Shop in Sunnyvale',
    caption: 'Classic chairs, kept in working order for decades',
    category: 'Shop',
  },
  {
    src: '/images/barber-pole.jpg',
    alt: 'The lit red, white, and blue barber pole outside Westmoor Barber Style Shop',
    caption: 'The pole’s on — come on in',
    category: 'Out Front',
  },
  {
    src: '/images/storefront.jpg',
    alt: 'Westmoor Barber Style Shop storefront on Mary Ave in Sunnyvale with the neon OPEN sign and barber pole',
    caption: 'Our storefront on Mary Ave',
    category: 'Out Front',
  },
  {
    src: '/images/barbershop-sign.jpg',
    alt: 'The Barber Shop sign above the entrance at Westmoor Barber Style Shop in Sunnyvale',
    caption: 'Look for the sign off Mary Ave',
    category: 'Out Front',
  },
  {
    src: '/images/owner-pole.jpg',
    alt: 'The barber standing in front of the barber pole outside Westmoor Barber Style Shop, giving a thumbs up',
    caption: 'Your barber — here six days a week',
    category: 'The Barber',
  },
]

// ------------------------------------------------------------
// REVIEWS — PLACEHOLDER copy written to match real customer
// themes. Replace with real Google/Yelp reviews when available.
// ------------------------------------------------------------
export const reviews = [
  {
    name: 'Dave M.',
    detail: 'Longtime regular',
    text: 'I’ve been coming here for years. Reliable, friendly, and always a clean cut. It’s the kind of shop you stick with.',
  },
  {
    name: 'Priya S.',
    detail: 'Sunnyvale parent',
    text: 'Great spot for my son’s haircut. Easy walk-in, good service, and the cut looked sharp for school photos.',
  },
  {
    name: 'Marcus T.',
    detail: 'High school student',
    text: 'Got a mid fade before homecoming and it came out clean. Fast, no attitude, and the lineup was perfect.',
  },
  {
    name: 'James L.',
    detail: 'Works nearby in Mountain View',
    text: 'Classic barbershop feel with modern fades. I stop in on my way home — in and out with exactly the cut I asked for.',
  },
  {
    name: 'R. Alvarez',
    detail: 'Walk-in customer',
    text: 'Walked in on a Saturday without calling and was in the chair fast. Honest place, fair price, good cut.',
  },
]

// ------------------------------------------------------------
// FAQ
// ------------------------------------------------------------
export const faqs = [
  {
    q: 'Do you take walk-ins?',
    a: 'Yes — walk-ins are welcome whenever a chair is available. You can also call ahead to check the wait.',
  },
  {
    q: 'How do I make an appointment?',
    a: 'Call 408-739-2911. No apps, no online booking — just call and we’ll set a time.',
  },
  {
    q: 'How much is a haircut?',
    a: 'One flat price for any cut — fades, tapers, classic cuts, whatever you’re going for. Seniors get the same cut for $10 less. Call 408-739-2911 to confirm current pricing.',
  },
  {
    q: 'What are your hours?',
    a: 'Monday through Saturday, 8:30 AM to 8:30 PM. Closed Sunday unless otherwise specified.',
  },
  {
    q: 'Where are you located?',
    a: '12775 Mary Ave, Sunnyvale, CA — easy parking right out front.',
  },
  {
    q: 'Do you cut students’ hair?',
    a: 'Absolutely. High school students and younger customers come in for fades, tapers, classic cuts, lineups, and everyday haircuts.',
  },
  {
    q: 'Do you do kids’ cuts?',
    a: 'Yes. Kids are welcome at the regular price, and parents can stay chairside the whole time.',
  },
  {
    q: 'Do you serve customers outside Sunnyvale?',
    a: 'Yes — customers come from Sunnyvale, Los Altos, Mountain View, and surrounding local cities.',
  },
  {
    q: 'Do I need to book online?',
    a: 'No. Call 408-739-2911 for an appointment, or just walk in when a chair is open.',
  },
]

// ------------------------------------------------------------
// NAVIGATION
// ------------------------------------------------------------
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Prices', href: '#prices' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
]
