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

/* ---------------- Mission strip ---------------- */
export const missionPillars = [
  {
    icon: 'HeartHandshake',
    label: 'Our Mission',
    title: 'Empowering lives, inspiring hope, creating change.',
    text: 'We work directly with local communities so every rupee reaches the children and families who need it.',
  },
  {
    icon: 'GraduationCap',
    label: 'Building Futures',
    title: 'Nurturing potential, fostering growth, making a difference.',
    text: '320+ schools supported with teachers, books, digital labs and daily mid-day meals.',
  },
  {
    icon: 'Users',
    label: 'Transforming Communities',
    title: 'Bridging gaps, uplifting lives, driving impact.',
    text: 'Clean water, sanitation and skill training that help whole villages become self-reliant.',
  },
  {
    icon: 'Sun',
    label: 'A Brighter Tomorrow',
    title: 'Spreading kindness, fuelling dreams, shaping a better world.',
    text: 'Scholarships and mentoring that turn first-generation learners into tomorrow’s leaders.',
  },
]

/* ---------------- Timeline & History ---------------- */
export const timeline = {
  eyebrow: {
    before: 'Making a lasting impact',
    highlight: 'since 1997',
    after: 'with every effort.',
  },
  title: 'Timeline & History',
  marquee: 'Let’s Make Change Together.',
  image: unsplash('1488521787991-ed7bbaae773c', 600),
  imageAlt: 'A group of smiling children waving at the camera',
  avatar: unsplash('1594708767771-a7502209ff51', 120),
  chip: '12,000+ warm meals served to children this year',
  card: 'Over 25 years of turning compassion into real, measurable action.',
  milestones: [
    {
      year: '1997',
      title: 'Charity Established with a Vision for Change',
      text: 'Five volunteers opened a single evening classroom for 40 children in a Delhi community centre.',
      stat: '40 children enrolled',
    },
    {
      year: '2005',
      title: 'Expanding Reach and Impact Throughout Time',
      text: 'Our first mobile health clinic hit the road and programs expanded to 6 states across India.',
      stat: '6 states reached',
    },
    {
      year: '2014',
      title: 'Innovative Programs Launched',
      text: 'Digital learning labs, girls’ scholarship funds and clean water projects brought new kinds of help.',
      stat: '120 digital labs',
    },
    {
      year: '2024',
      title: 'Embracing Global Collaboration',
      text: 'Partnerships with global health and education bodies took our work to 14 countries.',
      stat: '14 countries today',
    },
  ],
  cta: { label: 'Join the Movement, and Change the Life', href: '/contact#volunteer' },
}

/* ---------------- Impact & partners ---------------- */
export const impact = {
  stats: [
    { value: 4, prefix: '$', suffix: 'M+', label: 'Total Donations Raised' },
    { value: 10, suffix: 'K', label: 'People Helped' },
    { value: 137, suffix: '*', label: 'Projects Completed' },
    { value: 312, suffix: '+', label: 'Active Volunteers' },
  ],
  footnote: '*Includes 42 projects completed jointly with local partners.',
  title: 'Boosting Every Child’s Future Opportunities',
  paragraphs: [
    'A child who finishes school earns more, stays healthier and raises a healthier family. That is why 70% of everything we raise goes straight into education — teachers’ salaries, learning material, scholarships and safe school buildings.',
    'The rest funds nutrition, preventive healthcare and community programs that remove the everyday barriers keeping children out of the classroom. Every project is audited yearly and reported publicly.',
  ],
  highlights: [
    '92% of funds go directly to programs',
    '80G tax-exempt donations',
    'Audited annually',
  ],
  cta: { label: 'Join the Movement', href: '/contact#volunteer' },
  partnersLabel: 'Supporters and Strategic Mission Partners',
  partners: [
    'HopeBridge',
    'CareWorks',
    'EduFirst',
    'GreenRoots',
    'MediAid',
    'BrightPath',
  ],
}

/* ---------------- Campaigns intro ---------------- */
export const campaignsIntro = {
  title: 'Our Campaigns',
  text: 'Choose a cause close to your heart. Every campaign is run by local teams and shares progress updates with donors every month.',
  cta: { label: 'View All Campaigns', href: '/campaigns' },
}

/* ---------------- Testimonials ---------------- */
export const testimonials = [
  {
    quote:
      'I was the first girl in my village to finish Class 12. The United scholarship paid my fees and a mentor helped me prepare for nursing college. Today I work at the same health camp that once treated my mother.',
    name: 'Priya Sharma',
    role: 'Scholarship recipient, now a nurse',
  },
  {
    quote:
      'Before the water project our children walked two hours every day to fetch water. Now they spend that time in school. Attendance in our village school has almost doubled.',
    name: 'Ramesh Yadav',
    role: 'Village council member, Rajasthan',
  },
  {
    quote:
      'I have volunteered with many organisations, but United is the most transparent. Every month I can see exactly what my team’s fundraising paid for — down to the last notebook.',
    name: 'Ananya Iyer',
    role: 'Volunteer & monthly donor',
  },
  {
    quote:
      'The mobile clinic visits our area every two weeks. My son got his vaccinations on time and the nutrition kits helped him gain healthy weight within months.',
    name: 'Fatima Begum',
    role: 'Parent, Healthcare Program',
  },
]
