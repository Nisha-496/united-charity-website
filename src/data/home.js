/**
 * Static content for the Home page sections.
 * Keeping copy here makes the components easier to read and update.
 */

const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

/* ---------------- Hero ---------------- */
export const hero = {
  badge: 'Registered non-profit · Since 1997',
  title: 'Dedicated to Change',
  intro:
    'For over 25 years, United has stood beside children and families who need it most — opening classrooms, running health camps and rebuilding communities, one life at a time.',
  card: {
    heading: ['Empowering Lives,', 'Inspiring Hope,', 'Creating Change'],
    quote:
      'Every child deserves a safe place to learn, grow and dream — no matter where they are born.',
    image: unsplash('1504159506876-f8338247a14a'),
    imageAlt: 'A young boy looking over a wall with a hopeful expression',
    cta: { label: 'Learn More', href: '/about' },
  },
  results: {
    title: 'Achieve Tangible Results',
    stats: [
      { value: '$50,000', label: 'Raised this month' },
      { value: '2,790', label: 'Lives impacted' },
      { value: '500', label: 'Volunteers trained' },
    ],
    goal: { label: 'Monthly goal', percent: 72 },
  },
}
