/**
 * Main site navigation.
 *
 * - Items with only `href` render as a direct link to a page.
 * - Items with `children` render as a small dropdown.
 * - Items with `mega` render as a full-width mega menu on desktop.
 *
 * Section links (e.g. "/#mission") point to sections on the Home page.
 */
export const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Mega Menu',
    mega: {
      columns: [
        {
          title: 'Who We Are',
          links: [
            {
              label: 'Our Mission',
              href: '/#mission',
              desc: 'Why we exist and what drives us',
            },
            {
              label: 'Our Vision',
              href: '/about#vision',
              desc: 'A world where every child can thrive',
            },
            {
              label: 'Our History',
              href: '/#timeline',
              desc: 'From one classroom in 1997 to 14 countries',
            },
            {
              label: 'Our Team',
              href: '/about#team',
              desc: 'The people behind every project',
            },
          ],
        },
        {
          title: 'Our Programs',
          links: [
            {
              label: 'Education Initiatives',
              href: '/campaigns?category=education',
              desc: 'Schools, scholarships and learning kits',
            },
            {
              label: 'Healthcare Programs',
              href: '/campaigns?category=healthcare',
              desc: 'Mobile clinics, vaccines and nutrition',
            },
            {
              label: 'Community Projects',
              href: '/campaigns?category=community',
              desc: 'Clean water, shelter and livelihoods',
            },
            {
              label: 'Emergency Relief',
              href: '/campaigns?category=emergency',
              desc: 'Rapid response when disaster strikes',
            },
          ],
        },
        {
          title: 'Our Impact',
          links: [
            {
              label: 'Impact in Numbers',
              href: '/#impact',
              desc: '$4M+ raised, 10K+ people helped',
            },
            {
              label: 'Success Stories',
              href: '/#stories',
              desc: 'Real lives, real change',
            },
            {
              label: 'Our Partners',
              href: '/#partners',
              desc: 'Organisations who stand with us',
            },
            {
              label: 'Annual Reports',
              href: '/about#reports',
              desc: 'Full transparency on every rupee',
            },
          ],
        },
      ],
      featured: {
        eyebrow: 'Featured campaign',
        title: 'Back to School 2026',
        text: 'Help us give 5,000 children the books, uniforms and supplies they need.',
        href: '/campaigns/education-initiatives',
        image:
          'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=600&q=70',
      },
    },
  },
  { label: 'About', href: '/about' },
  {
    label: 'Blog',
    children: [
      { label: 'Latest Articles', href: '/blog' },
      { label: 'Education', href: '/blog?category=education' },
      { label: 'Healthcare', href: '/blog?category=healthcare' },
      { label: 'Community Stories', href: '/blog?category=community' },
      { label: 'Volunteer Diaries', href: '/blog?category=volunteers' },
    ],
  },
  { label: 'Campaign', href: '/campaigns' },
  { label: 'Contact', href: '/contact' },
  {
    label: 'Pages',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Campaigns', href: '/campaigns' },
      { label: 'Campaign Details', href: '/campaigns/girls-scholarship-fund' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Become a Volunteer', href: '/contact#volunteer' },
      { label: 'FAQ', href: '/contact#faq' },
      { label: 'Donate', href: '#donate' },
    ],
  },
]
