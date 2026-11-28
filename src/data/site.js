// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — edit this file to change personal details.
// ─────────────────────────────────────────────────────────────

export const site = {
  firstName: 'Sahan',
  lastName: 'Sadaruwan',
  initials: 'SS',
  role: 'Graphic Artist',
  location: 'Sri Lanka',
  timezone: 'Asia/Colombo',
  available: true, // shows the green "Available for work" pill

  // Words that rotate in the hero
  roles: ['Logo Designer', 'Web Designer', 'Motion Artist', 'Video Editor'],

  intro:
    'I build brands people remember: logos with intent, websites with rhythm, and motion that makes a still idea move.',

  about:
    'I am Sahan, a graphic designer becoming a graphic artist. I live between the grid and the gut feeling: I sketch until a mark feels inevitable, then refine it until nothing can be removed. From identity systems to web layouts and edited films, every piece I make has to earn its place on the screen.',

  // TODO: replace with Sahan's real contact details
  email: 'hello@example.com',
  phone: '', // e.g. '+94 77 123 4567' (leave empty to hide)

  // Leave a url empty ('') to hide that link
  socials: [
    { name: 'Behance', url: 'https://www.behance.net/' },
    { name: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { name: 'YouTube', url: '' },
    { name: 'Dribbble', url: '' },
  ],

  // Showreel: a YouTube / Vimeo link or a file in /public (e.g. '/showreel.mp4').
  // Leave empty to show the animated placeholder.
  showreel: '',

  stats: [
    { value: 4, suffix: '+', label: 'Years designing' },
    { value: 80, suffix: '+', label: 'Projects delivered' },
    { value: 40, suffix: '+', label: 'Happy clients' },
    { value: 12, suffix: '', label: 'Tools mastered' },
  ],
}

export const services = [
  {
    title: 'Logo & Brand Identity',
    text: 'Marks, wordmarks and full identity systems: type, colour, guidelines and every touchpoint in between.',
    tags: ['Logo', 'Brand guide', 'Stationery'],
  },
  {
    title: 'Web Design',
    text: 'Interfaces with a point of view. Landing pages, portfolios and product sites designed to convert and delight.',
    tags: ['UI', 'Landing pages', 'Figma'],
  },
  {
    title: 'Motion Graphics',
    text: 'Logo animations, kinetic type and social motion built in After Effects to give brands a heartbeat.',
    tags: ['Logo reveals', 'Kinetic type', 'Reels'],
  },
  {
    title: 'Video Editing',
    text: 'Commercials, music videos, reels and YouTube edits, cut to rhythm and colour graded to mood.',
    tags: ['Editing', 'Colour grading', 'Sound sync'],
  },
  {
    title: 'Print & Social',
    text: 'Posters, flyers, packaging and social campaigns that stop the scroll and survive the print shop.',
    tags: ['Posters', 'Packaging', 'Social kits'],
  },
]

// Software tiles. `code` is the 2-letter tile label, `color` its accent.
export const tools = [
  { code: 'Ps', name: 'Photoshop', color: '#31A8FF', bg: '#001E36' },
  { code: 'Ai', name: 'Illustrator', color: '#FF9A00', bg: '#330000' },
  { code: 'Ae', name: 'After Effects', color: '#9999FF', bg: '#00005B' },
  { code: 'Pr', name: 'Premiere Pro', color: '#9999FF', bg: '#00005B' },
  { code: 'Id', name: 'InDesign', color: '#FF3366', bg: '#49021F' },
  { code: 'Lr', name: 'Lightroom', color: '#31A8FF', bg: '#001E36' },
  { code: 'Fg', name: 'Figma', color: '#A259FF', bg: '#1E1E1E' },
  { code: 'Dv', name: 'DaVinci Resolve', color: '#E7B347', bg: '#1B1B1B' },
]

export const process = [
  { title: 'Discover', text: 'Listen first. Brief, audience, competitors and the one feeling the work must leave behind.' },
  { title: 'Sketch', text: 'Dozens of rough directions on paper before a single pixel. Quantity first, then taste.' },
  { title: 'Craft', text: 'The chosen idea is refined in the right tool: vectors, layouts, timelines, grades.' },
  { title: 'Deliver', text: 'Final files, guidelines and source, organised so the work keeps living after hand-off.' },
]
