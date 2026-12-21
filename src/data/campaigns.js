/**
 * Campaign data — shared by the Home page preview and the
 * Campaigns page.
 */

const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const campaigns = [
  {
    slug: 'education-initiatives',
    title: 'Education Initiatives',
    category: 'Education',
    image: unsplash('1542810634-71277d95dcbb'),
    imageAlt: 'Children sitting together on the floor of a classroom',
    summary:
      'Books, uniforms, trained teachers and digital labs for 5,000 first-generation learners in rural schools.',
    raised: 38400,
    goal: 50000,
    donors: 1240,
  },
  {
    slug: 'healthcare-programs',
    title: 'Healthcare Programs',
    category: 'Healthcare',
    image: unsplash('1593113598332-cd288d649433'),
    imageAlt: 'Volunteers packing boxes of medical and food supplies',
    summary:
      'Mobile clinics, vaccination drives and nutrition kits reaching families with no hospital nearby.',
    raised: 27150,
    goal: 40000,
    donors: 860,
  },
  {
    slug: 'community-projects',
    title: 'Community Projects',
    category: 'Community',
    image: unsplash('1497486751825-1233686d5d80'),
    imageAlt: 'A group of smiling children standing together outside their homes',
    summary:
      'Clean drinking water, safe toilets and skill training that help whole villages become self-reliant.',
    raised: 19800,
    goal: 30000,
    donors: 615,
  },
]
