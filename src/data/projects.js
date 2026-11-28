// ─────────────────────────────────────────────────────────────
//  PROJECTS: add, remove or edit projects here.
//
//  How to add a project:
//   1. Put the images in  public/projects/<slug>/  (jpg, png or webp)
//   2. Copy one of the objects below and fill it in.
//   3. Set `cover` to '/projects/<slug>/cover.jpg' and list extra
//      images in `gallery`. Project order on the site = order here.
//
//  Fields
//   slug        unique id, lowercase-with-dashes
//   title       project name
//   category    one of the filter names in `categories` below
//   year        e.g. '2026'
//   client      client or 'Personal'
//   tools       software used (codes from site.js tools, e.g. 'Ps')
//   summary     one line, shown on cards
//   description longer text, shown when the project is opened
//   cover       image path, or null to use the generated artwork
//   gallery     array of image paths (optional)
//   video       YouTube / Vimeo link or '/projects/<slug>/film.mp4' (optional)
//   link        live website / Behance link (optional)
//   featured    true = shown in the big horizontal "Selected Work" strip
//   palette     colours for the generated artwork when cover is null
//   art         generated artwork style: 'orbit' | 'grid' | 'wave' | 'mono' | 'stripes' | 'bloom'
//
//  NOTE: the projects below are SAMPLE placeholders. Replace them
//  with Sahan's real work before sharing the site.
// ─────────────────────────────────────────────────────────────

export const categories = ['All', 'Branding', 'Web Design', 'Motion', 'Video', 'Print']

export const projects = [
  {
    slug: 'lumen-coffee',
    title: 'Lumen Coffee',
    category: 'Branding',
    year: '2026',
    client: 'Lumen Coffee House',
    tools: ['Ai', 'Ps'],
    summary: 'Identity for a slow-roast coffee house',
    description:
      'A warm, sun-dial inspired mark for a specialty café. The system covers the logo, a custom colour palette, cup sleeves, menus and signage, all built around the idea of light moving through a day.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: true,
    palette: ['#2B1A12', '#F2B33D', '#F7EBDD'],
    art: 'orbit',
  },
  {
    slug: 'nova-finance',
    title: 'Nova Finance',
    category: 'Web Design',
    year: '2026',
    client: 'Nova (concept)',
    tools: ['Fg', 'Ps'],
    summary: 'Landing page for a modern fintech app',
    description:
      'A clean, high-contrast landing page for a budgeting app. Bold numerals, a modular grid and micro-interactions guide the visitor from first glance to sign-up.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: true,
    palette: ['#0A0F2C', '#5B7CFF', '#E8ECFF'],
    art: 'grid',
  },
  {
    slug: 'echo-festival',
    title: 'Echo Festival',
    category: 'Motion',
    year: '2025',
    client: 'Echo Music Festival',
    tools: ['Ae', 'Ai'],
    summary: 'Kinetic poster series and promo motion',
    description:
      'Sound-reactive typography for a music festival. Posters were designed in Illustrator and brought to life in After Effects for social reels and stage screens.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: true,
    palette: ['#120014', '#FF3D7F', '#FFD8E6'],
    art: 'wave',
  },
  {
    slug: 'ceylon-leaf',
    title: 'Ceylon Leaf',
    category: 'Print',
    year: '2025',
    client: 'Ceylon Leaf Tea',
    tools: ['Ai', 'Id', 'Ps'],
    summary: 'Packaging for a premium tea range',
    description:
      'Packaging for a range of single-estate teas. Each flavour gets its own botanical pattern while a shared monogram ties the collection together on shelf.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: true,
    palette: ['#0F2A1D', '#C9E265', '#F1F5E4'],
    art: 'bloom',
  },
  {
    slug: 'pulse-run',
    title: 'Pulse Run',
    category: 'Video',
    year: '2025',
    client: 'Pulse Sportswear',
    tools: ['Pr', 'Ae', 'Dv'],
    summary: '30-second sneaker commercial edit',
    description:
      'A fast-cut commercial edited to the beat, with speed ramps, graphic overlays from After Effects and a punchy colour grade in DaVinci Resolve.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: true,
    palette: ['#111111', '#FF5A1F', '#FFE9DF'],
    art: 'stripes',
  },
  {
    slug: 'monogram-studies',
    title: 'Monogram Studies',
    category: 'Branding',
    year: '2024',
    client: 'Personal',
    tools: ['Ai'],
    summary: 'A personal series of letterform marks',
    description:
      'An ongoing exploration of letterforms: one monogram a day, built on strict geometry and then broken just enough to feel human.',
    cover: null,
    gallery: [],
    video: '',
    link: '',
    featured: false,
    palette: ['#0B0B0C', '#D7FF3A', '#EDEBE6'],
    art: 'mono',
  },
]
