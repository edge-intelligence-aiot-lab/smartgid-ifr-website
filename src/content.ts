// Smart G-ID content layer. The original Deep End component structure and visual system remain intact.
export type Tone = 'green' | 'tea' | 'forest' | 'clay' | 'sand' | 'mint';
export interface MediaItem { src: string | null; tone: Tone; alt: string; video?: string | null }
export interface Link { label: string; href: string }
export interface SessionRow { date: string; name: string; temp: string; fill: number; action?: string; count?: number | string }
export interface SessionTab { id: string; label: string; rows: SessionRow[] }
export interface Person { name: string; quote: string; media: MediaItem }

export const site: { name: string; wordmark: [string, string]; place: string; cta: Link; nav: Link[]; socials: string[] } = {
  name: 'Smart G-ID', wordmark: ['Smart', 'G-ID'], place: 'Goat Profiling & Trading System',
  cta: { label: 'Explore the platform', href: '#platform' },
  nav: [
    { label: 'The Project', href: '#sessions' },
    { label: 'The Platform', href: '#platform' },
    { label: 'For Farmers & Buyers', href: '#club' },
    { label: 'Research Team', href: '#fifty' },
    { label: 'Get in touch', href: '#contact' },
  ],
  socials: ['MSU-IIT', 'OVCRE-DR', 'Agriculture & ICT'],
};

export const hero = {
  lines: ['A better way', 'to trade goats.'],
  scribble: 'Know the animal. Know the seller.',
  media: { src: 'img/hero.svg', video: null, tone: 'forest' as Tone, alt: 'Goats in a Philippine smallholder farm landscape' },
  next: { label: 'Research focus', when: 'Digital goat profiles & trading' },
};

export const manifesto = {
  text: 'Smart G-ID is an internally funded research project of MSU-IIT, supported by *OVCRE-DR*. It explores a more transparent way to connect goat raisers and buyers through *individual goat records*, useful animal information, and a *digital marketplace* for direct transactions.',
  pileTitle: ['Better.', 'Clearer.', 'Trading.'],
  photos: [
    { src: 'img/pile-1.svg', tone: 'tea' as Tone, alt: 'Goat standing in a farm enclosure' },
    { src: 'img/pile-2.svg', tone: 'forest' as Tone, alt: 'Close-up portrait of a goat' },
    { src: 'img/pile-3.svg', tone: 'clay' as Tone, alt: 'Farmer checking a goat in a small farm' },
    { src: 'img/pile-4.svg', tone: 'green' as Tone, alt: 'Goats gathered in a pasture' },
    { src: 'img/pile-5.svg', tone: 'sand' as Tone, alt: 'Goat profile notes and farm records' },
    { src: 'img/pile-6.svg', tone: 'mint' as Tone, alt: 'Goat looking toward the camera' },
  ],
};

export const mosaic = {
  lines: [
    ['Every', { src: 'img/pill-1.svg', tone: 'tea' as Tone, alt: 'Goat with distinctive coat markings' }, 'goat'],
    ['has', { src: 'img/pill-2.svg', tone: 'clay' as Tone, alt: 'Goat standing in profile' }, 'a', 'record.'],
    ['Every', 'listing', { src: 'img/pill-3.svg', tone: 'forest' as Tone, alt: 'Farmer viewing goat records on a device' }],
    [{ src: 'img/pill-4.svg', tone: 'green' as Tone, alt: 'Two goats on a farm' }, 'a', 'connection.'],
  ],
  caption: 'From individual goat profiles to buyer discovery, Smart G-ID focuses on clearer animal information and more direct farmer-to-buyer engagement.',
};

export const sessions = {
  title: 'The Platform', scribble: 'built around real needs',
  tabs: [
    { id: 'profiles', label: 'Goat profiles', rows: [
      { date: '01', name: 'Individual goat records', temp: 'IDENTITY', fill: .92, action: 'Explore' },
      { date: '02', name: 'Breed, age & weight details', temp: 'DETAILS', fill: .78, action: 'Explore' },
      { date: '03', name: 'Photos & animal information', temp: 'VISUALS', fill: .84, action: 'Explore' },
      { date: '04', name: 'Record updates & history', temp: 'HISTORY', fill: .7, action: 'Explore' },
    ]},
    { id: 'log', label: 'Marketplace', rows: [
      { date: '01', name: 'Browse available goats', temp: 'DISCOVER', fill: .9, count: 'BUYER' },
      { date: '02', name: 'Filter by breed, age or size', temp: 'SEARCH', fill: .78, count: 'BUYER' },
      { date: '03', name: 'View seller and goat details', temp: 'REVIEW', fill: .84, count: 'BUYER' },
      { date: '04', name: 'Connect about a listing', temp: 'INQUIRE', fill: .72, count: 'BOTH' },
    ]},
    { id: 'events', label: 'Farmer tools', rows: [
      { date: '01', name: 'Maintain a reusable goat record', temp: 'MANAGE', fill: .9, action: 'Explore' },
      { date: '02', name: 'Create and manage listings', temp: 'LIST', fill: .8, action: 'Explore' },
      { date: '03', name: 'Receive buyer update requests', temp: 'RESPOND', fill: .68, action: 'Explore' },
    ]},
  ],
  more: { label: 'See how the platform connects people', href: '#platform' },
};

export const regulars = {
  title: 'Made for the people', scribble: 'farmers to buyers',
  intro: 'The platform is shaped around the everyday needs of goat raisers and people looking to buy. Clear records help reduce repeated work; useful listings help buyers make more informed decisions.',
  people: [
    { name: 'Register', quote: 'Give every goat an individual record, so animals with similar appearances are easier to distinguish.', media: { src: 'img/reg-margaret.svg', tone: 'tea' as Tone, alt: 'Goat being individually recorded' } },
    { name: 'Maintain', quote: 'Keep existing goat details available instead of rewriting the same information every time an animal is offered for sale.', media: { src: 'img/reg-tomasz.svg', tone: 'green' as Tone, alt: 'Farmer reviewing farm records' } },
    { name: 'Discover', quote: 'Browse goat listings and narrow the search using details such as breed, age, and size.', media: { src: 'img/reg-priya.svg', tone: 'clay' as Tone, alt: 'Goat in a farm setting' } },
    { name: 'Request', quote: 'Ask a farmer for updated information or photos when a listing needs a fresh look.', media: { src: 'img/reg-joe.svg', tone: 'sand' as Tone, alt: 'Close-up goat portrait' } },
    { name: 'Update', quote: 'Keep goat records current after handling, weighing, or other changes to the animal details.', media: { src: 'img/reg-ines.svg', tone: 'mint' as Tone, alt: 'Goat being checked by a farmer' } },
    { name: 'Review', quote: 'Check available goat information and changes before making a buying decision.', media: { src: 'img/reg-kwame.svg', tone: 'tea' as Tone, alt: 'Goat profile view' } },
    { name: 'Connect', quote: 'Support more direct communication between goat raisers and interested buyers.', media: { src: 'img/reg-elsie.svg', tone: 'green' as Tone, alt: 'Goat and farmer in pasture' } },
  ],
};

export const club = {
  headline: ['A clearer path', 'from farm to buyer.'],
  aside: {
    media: { src: 'img/club-huts.svg', tone: 'tea' as Tone, alt: 'Goat herd in a rural farm setting' },
    text: 'Smart G-ID is focused on its software platform: organizing goat information, presenting listings, and supporting communication around buying and selling. The physical chute deployment is not part of the current implementation focus.',
  },
  lists: [
    { label: 'For goat raisers', items: ['Register goats individually', 'Reuse saved goat details', 'Update animal information', 'Manage marketplace listings', 'Respond to buyer requests'] },
    { label: 'For buyers', items: ['Browse available goats', 'Filter by breed, age & size', 'Review goat details and photos', 'Request updated information', 'Confirm the animal agreed upon'] },
    { label: 'The shared goal', items: ['Clearer animal information', 'More informed decisions', 'Direct farmer-buyer engagement'] },
  ],
};

export const fifty = {
  title: 'The Research Team',
  intro: 'Smart G-ID is an internally funded research initiative of Mindanao State University–Iligan Institute of Technology. Meet the project leader and student mentees driving the work, with the wider research team acknowledged below.',
  featured: [
    {
      name: 'Ernesto E. Empig',
      role: 'Project Leader',
      initials: 'EE',
      image: '/img/team/project-leader.webp',
      note: 'Mindanao State University–Iligan Institute of Technology',
    },
    {
      name: 'Andrew Earl L. Andres',
      role: 'Student Mentee',
      initials: 'AA',
      image: '/img/team/mentee-andrew.webp',
    },
    {
      name: 'John Benedict D. Bernal',
      role: 'Student Mentee',
      initials: 'JB',
      image: '/img/team/mentee-john.webp',
    },
    {
      name: 'Princess April E. Castillo',
      role: 'Student Mentee',
      initials: 'PC',
      image: '/img/team/mentee-princess.webp',
    },
  ],
  credits: [
    'Paul Rodolf P. Castor',
    'Juffil B. Papolonias',
    'Leah A. Alindayo',
    'Excel Van O. Jondonero',
    'Phoebe Ruth Alithea B. Sudaria',
    'Jomari Francis B. Villanueva',
    'Stefany Mae V. Caparida',
    'Jerry B. Halibas',
    'Venus R. Parmisana',
    'Allan P. Bicada',
  ],
};

export const contact = {
  quote: ['“Better records', 'build better', 'connections.”'],
  quoteBy: 'Smart G-ID · Goat Profiling & Trading System',
  email: 'ernesto.empig@g.msuiit.edu.ph',
  blocks: [
    { label: 'Research project', lines: ['Mindanao State University–', 'Iligan Institute of Technology', 'Iligan City, Philippines'] },
    { label: 'Project support', lines: ['Internally Funded Research', 'Office of the Vice Chancellor', 'for Research & Extension – DR'] },
  ],
  marquee: 'Smart G-ID · Goat profiles · Digital marketplace · Direct farmer-to-buyer connections · ',
  legal: '© 2026 Smart G-ID · MSU-IIT Internally Funded Research Project',
};
