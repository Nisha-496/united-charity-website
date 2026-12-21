/**
 * Main site navigation.
 * Items with `children` render as a dropdown; items with `mega`
 * render as a full-width mega menu on desktop.
 */
export const navLinks = [
  {
    label: 'Mega Menu',
    mega: {
      columns: [
        {
          title: 'Our Work',
          links: [
            { label: 'Education Initiatives', href: '/campaigns' },
            { label: 'Healthcare Programs', href: '/campaigns' },
            { label: 'Community Projects', href: '/campaigns' },
            { label: 'Clean Water Access', href: '/campaigns' },
          ],
        },
        {
          title: 'Get Involved',
          links: [
            { label: 'Become a Volunteer', href: '/contact' },
            { label: 'Fundraise for Us', href: '/contact' },
            { label: 'Corporate Partnerships', href: '/contact' },
            { label: 'Monthly Giving', href: '/contact' },
          ],
        },
        {
          title: 'Organisation',
          links: [
            { label: 'Our Story', href: '/about' },
            { label: 'Leadership Team', href: '/about' },
            { label: 'Annual Reports', href: '/about' },
            { label: 'Careers', href: '/contact' },
          ],
        },
      ],
      featured: {
        eyebrow: 'Featured campaign',
        title: 'Back to School 2026',
        text: 'Help us give 5,000 children the books, uniforms and supplies they need.',
        href: '/campaigns',
        image:
          'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=600&q=70',
      },
    },
  },
  { label: 'About', href: '/about' },
  {
    label: 'Blog',
    children: [
      { label: 'Latest Stories', href: '/blog' },
      { label: 'Field Updates', href: '/blog' },
      { label: 'Press & Media', href: '/blog' },
    ],
  },
  { label: 'Campaign', href: '/campaigns' },
  { label: 'Contact', href: '/contact' },
  {
    label: 'Pages',
    children: [
      { label: 'Campaign Details', href: '/campaigns/education-initiatives' },
      { label: 'Volunteer', href: '/contact' },
      { label: 'FAQ', href: '/contact' },
    ],
  },
]
