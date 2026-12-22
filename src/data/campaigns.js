/**
 * Campaign data — shared by the Home page preview, the Campaigns
 * page, the campaign detail pages and the donation form.
 * The first three campaigns are featured on the Home page.
 */

const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const categories = ['Education', 'Healthcare', 'Community', 'Emergency']

export const campaigns = [
  {
    slug: 'education-initiatives',
    title: 'Education Initiatives',
    category: 'Education',
    location: 'Rajasthan & Bihar, India',
    image: unsplash('1542810634-71277d95dcbb', 1400),
    imageAlt: 'Children sitting together on the floor of a classroom',
    summary:
      'Books, uniforms, trained teachers and digital labs for 5,000 first-generation learners in rural schools.',
    raised: 38400,
    goal: 50000,
    donors: 1240,
    startedOn: '2026-06-01',
    endsOn: '2027-03-31',
    story: [
      'In many villages of Rajasthan and Bihar, a single teacher handles five classes at once and children share one textbook between four. Most of the students are the first in their families to ever attend school.',
      'This campaign equips 40 partner schools with trained teachers, complete book sets, uniforms and a small digital lab, so that every child gets a fair chance to read, write and dream bigger.',
    ],
    impact: [
      '$25 gives one child a full set of textbooks for the year',
      '$60 provides two uniforms and a school bag',
      '$150 trains a teacher in modern classroom methods',
      '$1,200 sets up a solar-powered digital lab',
    ],
    budget: [
      { label: 'Learning material', percent: 35 },
      { label: 'Teacher training & salaries', percent: 40 },
      { label: 'Digital labs', percent: 20 },
      { label: 'Monitoring', percent: 5 },
    ],
    updates: [
      {
        date: '2026-11-18',
        title: '12 digital labs now running',
        text: 'Solar panels and tablets were installed in 12 schools. Attendance in those schools rose by 18%.',
      },
      {
        date: '2026-09-05',
        title: '3,200 book sets delivered',
        text: 'Our volunteers delivered book sets to 21 schools before the new term started.',
      },
      {
        date: '2026-06-01',
        title: 'Campaign launched',
        text: 'We partnered with 40 government schools selected with local education officers.',
      },
    ],
    gallery: [
      '1497486751825-1233686d5d80',
      '1503454537195-1dcabb73ffb9',
      '1488521787991-ed7bbaae773c',
    ],
  },
  {
    slug: 'healthcare-programs',
    title: 'Healthcare Programs',
    category: 'Healthcare',
    location: 'Uttar Pradesh, India',
    image: unsplash('1593113598332-cd288d649433', 1400),
    imageAlt: 'Volunteers packing boxes of medical and food supplies',
    summary:
      'Mobile clinics, vaccination drives and nutrition kits reaching families with no hospital nearby.',
    raised: 27150,
    goal: 40000,
    donors: 860,
    startedOn: '2026-04-15',
    endsOn: '2027-02-28',
    story: [
      'For families in remote villages, the nearest hospital can be more than 40 km away. A simple fever or a missed vaccine can turn into a serious illness.',
      'Our mobile clinics bring doctors, medicines and vaccines right to the village every two weeks, along with nutrition kits for young mothers and children.',
    ],
    impact: [
      '$15 vaccinates one child against five diseases',
      '$40 provides a month of nutrition kits for a mother and baby',
      '$90 funds a full day of the mobile clinic',
      '$500 buys essential diagnostic equipment',
    ],
    budget: [
      { label: 'Medicines & vaccines', percent: 45 },
      { label: 'Mobile clinic operations', percent: 30 },
      { label: 'Nutrition kits', percent: 20 },
      { label: 'Monitoring', percent: 5 },
    ],
    updates: [
      {
        date: '2026-12-02',
        title: 'Winter health camp completed',
        text: '1,150 people were checked in a 3-day camp, and 86 were referred for further treatment.',
      },
      {
        date: '2026-08-20',
        title: 'Second clinic van on the road',
        text: 'A second van now covers 18 more villages in the Bahraich district.',
      },
    ],
    gallery: [
      '1531983412531-1f49a365ffed',
      '1516627145497-ae6968895b74',
      '1504159506876-f8338247a14a',
    ],
  },
  {
    slug: 'community-projects',
    title: 'Community Projects',
    category: 'Community',
    location: 'Odisha, India',
    image: unsplash('1497486751825-1233686d5d80', 1400),
    imageAlt: 'A group of smiling children standing together outside their homes',
    summary:
      'Clean drinking water, safe toilets and skill training that help whole villages become self-reliant.',
    raised: 19800,
    goal: 30000,
    donors: 615,
    startedOn: '2026-07-10',
    endsOn: '2027-05-31',
    story: [
      'When a village lacks clean water and safe toilets, children fall sick often and girls drop out of school. Families also struggle to earn a steady income.',
      'Together with village councils, we build water points and toilets, and train women and young people in tailoring, farming and repair skills.',
    ],
    impact: [
      '$30 provides a household water filter',
      '$120 trains one woman in tailoring for 3 months',
      '$450 builds a safe toilet block for a school',
      '$2,500 installs a village water point',
    ],
    budget: [
      { label: 'Water & sanitation', percent: 55 },
      { label: 'Skill training', percent: 30 },
      { label: 'Community meetings', percent: 10 },
      { label: 'Monitoring', percent: 5 },
    ],
    updates: [
      {
        date: '2026-10-28',
        title: '6 water points completed',
        text: 'Around 2,400 people now have clean drinking water within 200 metres of their homes.',
      },
    ],
    gallery: [
      '1509099836639-18ba1795216d',
      '1594708767771-a7502209ff51',
      '1489710437720-ebb67ec84dd2',
    ],
  },
  {
    slug: 'girls-scholarship-fund',
    title: 'Girls’ Scholarship Fund',
    category: 'Education',
    location: 'Across India',
    image: unsplash('1503454537195-1dcabb73ffb9', 1400),
    imageAlt: 'A smiling young girl with paint on her face',
    summary:
      'Full scholarships, mentoring and career guidance so 500 girls can finish school and go to college.',
    raised: 41200,
    goal: 60000,
    donors: 1480,
    startedOn: '2026-03-08',
    endsOn: '2027-03-08',
    story: [
      'Girls are often the first to leave school when money is tight at home. Many talented students give up their dreams after Class 8.',
      'Our scholarship covers fees, books and travel, and pairs every girl with a mentor who guides her through school, college entrance exams and career choices.',
    ],
    impact: [
      '$50 covers a month of school fees and travel',
      '$200 sponsors coaching for an entrance exam',
      '$600 funds a full year of scholarship',
    ],
    budget: [
      { label: 'Scholarships', percent: 70 },
      { label: 'Mentoring program', percent: 20 },
      { label: 'Career workshops', percent: 7 },
      { label: 'Monitoring', percent: 3 },
    ],
    updates: [
      {
        date: '2026-11-01',
        title: '128 scholars cleared Class 12',
        text: '96% of our Class 12 scholars passed this year, and 74 have joined college.',
      },
    ],
    gallery: [
      '1542810634-71277d95dcbb',
      '1488521787991-ed7bbaae773c',
      '1516627145497-ae6968895b74',
    ],
  },
  {
    slug: 'clean-water-for-villages',
    title: 'Clean Water for Villages',
    category: 'Community',
    location: 'Turkana, Kenya',
    image: unsplash('1489710437720-ebb67ec84dd2', 1400),
    imageAlt: 'A happy child running through a spray of water',
    summary:
      'Solar-powered borewells and water committees bringing safe water to 8 drought-hit villages.',
    raised: 52300,
    goal: 65000,
    donors: 1920,
    startedOn: '2026-02-01',
    endsOn: '2027-01-31',
    story: [
      'In the dry Turkana region, women and children walk up to 3 hours every day to collect water that is often unsafe to drink.',
      'Solar-powered borewells bring clean water to the centre of each village, and local water committees are trained to maintain them for years to come.',
    ],
    impact: [
      '$35 gives one family clean water for a year',
      '$300 trains a village water committee',
      '$8,000 drills a complete solar borewell',
    ],
    budget: [
      { label: 'Drilling & equipment', percent: 65 },
      { label: 'Solar pumps', percent: 20 },
      { label: 'Training & maintenance', percent: 10 },
      { label: 'Monitoring', percent: 5 },
    ],
    updates: [
      {
        date: '2026-12-10',
        title: 'Borewell #6 is flowing',
        text: 'Six of eight villages now have clean water. Two more borewells are planned for January.',
      },
    ],
    gallery: [
      '1509099836639-18ba1795216d',
      '1497486751825-1233686d5d80',
      '1504159506876-f8338247a14a',
    ],
  },
  {
    slug: 'early-childhood-nutrition',
    title: 'Early Childhood Nutrition',
    category: 'Healthcare',
    location: 'Jharkhand, India',
    image: unsplash('1516627145497-ae6968895b74', 1400),
    imageAlt: 'A little girl playing with a toy camera in a classroom',
    summary:
      'Daily nutritious meals and growth monitoring for 1,200 children under five in tribal communities.',
    raised: 14600,
    goal: 35000,
    donors: 430,
    startedOn: '2026-09-15',
    endsOn: '2027-06-30',
    story: [
      'The first five years decide how a child’s body and brain will grow. Yet in many tribal communities, one in three young children is underweight.',
      'We run community kitchens and train local health workers to track every child’s growth, so problems are caught and treated early.',
    ],
    impact: [
      '$20 feeds a child nutritious meals for a month',
      '$75 trains a community health worker',
      '$400 equips a community kitchen',
    ],
    budget: [
      { label: 'Meals', percent: 60 },
      { label: 'Health worker training', percent: 20 },
      { label: 'Kitchen equipment', percent: 15 },
      { label: 'Monitoring', percent: 5 },
    ],
    updates: [
      {
        date: '2026-12-01',
        title: 'First growth report shared',
        text: 'After 10 weeks, 41% of underweight children have reached a healthy weight.',
      },
    ],
    gallery: [
      '1503454537195-1dcabb73ffb9',
      '1531983412531-1f49a365ffed',
      '1594708767771-a7502209ff51',
    ],
  },
  {
    slug: 'cyclone-relief',
    title: 'Coastal Cyclone Relief',
    category: 'Emergency',
    location: 'Coastal Andhra Pradesh, India',
    image: unsplash('1531983412531-1f49a365ffed', 1400),
    imageAlt: 'A mother holding her young son close by the sea',
    summary:
      'Emergency food, shelter kits and safe drinking water for families who lost their homes in the cyclone.',
    raised: 23900,
    goal: 25000,
    donors: 1105,
    startedOn: '2026-11-20',
    endsOn: '2027-01-15',
    story: [
      'A severe cyclone hit the coast in November, damaging more than 6,000 homes and cutting off clean water and electricity for weeks.',
      'Our rapid response teams are distributing food, tarpaulin shelters, hygiene kits and water purification tablets, and will help families rebuild once the waters recede.',
    ],
    impact: [
      '$25 provides a family food kit for one week',
      '$45 gives a shelter kit with tarpaulin and blankets',
      '$10 supplies water purification tablets for a month',
    ],
    budget: [
      { label: 'Food kits', percent: 40 },
      { label: 'Shelter kits', percent: 35 },
      { label: 'Water & hygiene', percent: 20 },
      { label: 'Logistics', percent: 5 },
    ],
    updates: [
      {
        date: '2026-12-15',
        title: '2,100 families reached',
        text: 'Relief kits have reached 2,100 families across 14 villages so far.',
      },
      {
        date: '2026-11-21',
        title: 'Response team on the ground',
        text: 'Our team reached the affected area within 24 hours of the cyclone.',
      },
    ],
    gallery: [
      '1593113598332-cd288d649433',
      '1509099836639-18ba1795216d',
      '1488521787991-ed7bbaae773c',
    ],
  },
]

/** Full image URL for a gallery photo id */
export const galleryImage = (id) => unsplash(id, 700)
