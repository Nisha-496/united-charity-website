/**
 * Static content for the About Us page.
 */

const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

/* ---------------- Our story ---------------- */
export const story = {
  eyebrow: 'Our Story',
  title: 'From one evening classroom to 14 countries',
  paragraphs: [
    'United began in 1997 when five friends started teaching 40 children in a small Delhi community centre after their own working day ended. There were no desks, only a borrowed blackboard and a promise to show up every evening.',
    'Word spread quickly. Parents asked for help with health check-ups, villages asked for clean water, and young volunteers asked how they could join. What started as an evening class slowly grew into a registered non-profit with programs in education, healthcare and community development.',
    'Today more than 300 volunteers and 120 staff members work with local partners across 14 countries. Our approach has not changed: listen to the community first, build together, and stay until the change can sustain itself.',
  ],
  images: [
    {
      src: unsplash('1509099836639-18ba1795216d'),
      alt: 'A large group of smiling children',
    },
    {
      src: unsplash('1531983412531-1f49a365ffed', 600),
      alt: 'A mother holding her young son by the sea',
    },
    {
      src: unsplash('1594708767771-a7502209ff51', 600),
      alt: 'Two young boys playing outside a historic building',
    },
  ],
  facts: [
    { value: 1997, label: 'Founded in Delhi' },
    { value: 14, label: 'Countries' },
    { value: 120, suffix: '+', label: 'Full-time staff' },
    { value: 320, suffix: '+', label: 'Partner schools' },
  ],
}

/* ---------------- Mission, vision & values ---------------- */
export const purpose = {
  mission: {
    title: 'Our Mission',
    text: 'To give every child access to quality education, basic healthcare and a safe community, by working hand in hand with the families and local leaders who know their needs best.',
  },
  vision: {
    title: 'Our Vision',
    text: 'A world where no child’s future is decided by where they were born — where every child can learn, stay healthy and dream without limits.',
  },
  values: [
    {
      icon: 'Users',
      title: 'Community First',
      text: 'Every project starts with listening. Local people help plan, run and own the work.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Transparency',
      text: 'Audited accounts, public reports and monthly donor updates — no hidden costs.',
    },
    {
      icon: 'Sprout',
      title: 'Lasting Change',
      text: 'We train local teams so programs keep running long after we step back.',
    },
    {
      icon: 'HeartHandshake',
      title: 'Dignity & Respect',
      text: 'We tell stories with consent and treat every person as a partner, not a case.',
    },
  ],
}

/* ---------------- Leadership team ---------------- */
export const team = [
  {
    name: 'Meera Kapoor',
    role: 'Founder & Chairperson',
    bio: 'Former school teacher who started United’s first evening class in 1997.',
  },
  {
    name: 'Arjun Nair',
    role: 'Chief Executive Officer',
    bio: '18 years in development programs across South Asia and East Africa.',
  },
  {
    name: 'Dr. Sana Qureshi',
    role: 'Director, Healthcare',
    bio: 'Paediatrician leading our mobile clinics and nutrition programs.',
  },
  {
    name: 'Rohan Das',
    role: 'Director, Education',
    bio: 'Built our digital learning labs and teacher training curriculum.',
  },
  {
    name: 'Kavya Menon',
    role: 'Head of Partnerships',
    bio: 'Works with schools, hospitals and companies to grow our reach.',
  },
  {
    name: 'Vikram Singh',
    role: 'Head of Finance',
    bio: 'Chartered accountant who keeps every rupee accountable and audited.',
  },
]

/* ---------------- Achievements & reports ---------------- */
export const achievements = {
  awards: [
    {
      year: '2024',
      title: 'National NGO Excellence Award',
      by: 'For impact in rural education',
    },
    {
      year: '2022',
      title: 'Transparency Gold Seal',
      by: 'Top 1% for financial disclosure',
    },
    {
      year: '2019',
      title: 'Best Community Health Initiative',
      by: 'For our mobile clinic network',
    },
    {
      year: '2015',
      title: 'Youth Volunteer Program of the Year',
      by: 'For our volunteer academy',
    },
  ],
  funds: [
    { label: 'Education programs', percent: 58 },
    { label: 'Healthcare & nutrition', percent: 22 },
    { label: 'Community development', percent: 12 },
    { label: 'Fundraising', percent: 5 },
    { label: 'Administration', percent: 3 },
  ],
  reports: [
    { year: '2025–26', size: '4.2 MB' },
    { year: '2024–25', size: '3.8 MB' },
    { year: '2023–24', size: '3.5 MB' },
  ],
}

/* ---------------- Call to action ---------------- */
export const aboutCta = {
  title: 'Be part of the next chapter',
  text: 'Whether you give, volunteer or partner with us, you help a child write a better story.',
}
