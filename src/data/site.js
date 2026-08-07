// ============================================================
// WESTMOOR BARBER STYLE SHOP - SITE CONFIG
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
    display: 'Mon to Sat, 8:30 AM to 8:30 PM',
    short: 'Mon-Sat 8:30-8:30',
    long: 'Monday through Saturday, 8:30 AM to 8:30 PM',
    closed: 'Closed Sunday unless otherwise specified',
    // Structured hours used by the live "Open now" indicator.
    openMinutes: 8 * 60 + 30, // 8:30 AM
    closeMinutes: 20 * 60 + 30, // 8:30 PM
    days: [1, 2, 3, 4, 5, 6], // Mon to Sat (0 = Sunday)
  },
  walkIns: 'Walk-ins welcome',
  appointments: 'Call for appointments',
  nearbyCities: ['Sunnyvale', 'Los Altos', 'Mountain View'],
  nearbyLine: 'Serving Sunnyvale, Los Altos, Mountain View, and the surrounding area.',
}

// ------------------------------------------------------------
// PRICING - the whole menu is two prices. The senior cut is
// $10 less than the regular cut. Dollar amounts are
// PLACEHOLDERS until the owner confirms the real prices.
// ------------------------------------------------------------
export const pricing = {
  haircut: {
    name: 'Haircut',
    price: '30', // PLACEHOLDER - confirm with owner
    description:
      'Any cut, any style. Fade, taper, crop, classic, or longer on top. Scissors, clippers, and a clean finish around the neck and ears.',
    duration: '30 to 40 min',
    note: 'Walk in or call ahead',
  },
  senior: {
    name: 'Senior Cut',
    price: '20', // PLACEHOLDER - always $10 less than the regular cut
    description:
      'Same chair, same care, ten dollars less. For our senior customers, including plenty who have been coming since the beginning.',
    duration: 'About 30 min',
    note: 'Walk in any time',
  },
}

// Every style the shop cuts. One price covers all of them, which is
// the point this list is making.
export const styles = [
  'Fades',
  'Tapers',
  'Classic cuts',
  'Crops',
  'Lineups',
  'Longer styles',
  'Kids cuts',
  'Beard trims',
]

// ------------------------------------------------------------
// GALLERY - all photos are real shots of the shop.
// Add haircut photos here as they're taken; the grid adapts.
// ------------------------------------------------------------
export const gallery = [
  {
    src: '/images/interior-wide.jpg',
    alt: 'Inside Westmoor Barber Style Shop: vintage red barber chairs, black-and-white checkered floor, and warm wood-paneled walls',
    caption: 'The shop floor, same checkered tile since 1963',
    featured: true,
  },
  {
    src: '/images/interior-chairs.jpg',
    alt: 'Two classic red leather barber chairs on a checkered floor at Westmoor Barber Style Shop in Sunnyvale',
    caption: 'Classic chairs, kept in working order for decades',
  },
  {
    src: '/images/barber-pole.jpg',
    alt: 'The lit red, white, and blue barber pole outside Westmoor Barber Style Shop',
    caption: 'If the pole is on, we are open',
  },
  {
    src: '/images/storefront.jpg',
    alt: 'Westmoor Barber Style Shop storefront on Mary Ave in Sunnyvale with the neon OPEN sign and barber pole',
    caption: 'The storefront on Mary Ave',
  },
  {
    src: '/images/barbershop-sign.jpg',
    alt: 'The Barber Shop sign above the entrance at Westmoor Barber Style Shop in Sunnyvale',
    caption: 'Look for the sign off Mary Ave',
  },
  {
    src: '/images/owner-pole.jpg',
    alt: 'The barber standing in front of the barber pole outside Westmoor Barber Style Shop, giving a thumbs up',
    caption: 'Your barber, here six days a week',
  },
]

// ------------------------------------------------------------
// FAQ
// ------------------------------------------------------------
export const faqs = [
  {
    q: 'Do you take walk-ins?',
    a: 'Yes. Walk-ins are welcome whenever a chair is available. You can also call ahead to check the wait.',
  },
  {
    q: 'How do I make an appointment?',
    a: 'Call 408-739-2911. No apps, no online booking. Just call and we will set a time.',
  },
  {
    q: 'How much is a haircut?',
    a: 'One flat price for any cut: fades, tapers, classic cuts, whatever you are going for. Seniors get the same cut for $10 less. Call 408-739-2911 to confirm current pricing.',
  },
  {
    q: 'What are your hours?',
    a: 'Monday through Saturday, 8:30 AM to 8:30 PM. Closed Sunday unless otherwise specified.',
  },
  {
    q: 'Where are you located?',
    a: '12775 Mary Ave, Sunnyvale, CA, with easy parking right out front.',
  },
  {
    q: 'Do you cut students hair?',
    a: 'Absolutely. High school students and younger customers come in for fades, tapers, classic cuts, lineups, and everyday haircuts.',
  },
  {
    q: 'Do you do kids cuts?',
    a: 'Yes. Kids are welcome at the regular price, and parents can stay chairside the whole time.',
  },
  {
    q: 'Do you serve customers outside Sunnyvale?',
    a: 'Yes. Customers come from Sunnyvale, Los Altos, Mountain View, and surrounding local cities.',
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
  { label: 'Prices', href: '#prices' },
  { label: 'Shop', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Visit', href: '#location' },
  { label: 'FAQ', href: '#faq' },
]
