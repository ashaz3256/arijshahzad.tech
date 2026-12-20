// All the text on the site lives here. Edit this file to change what the
// panels and the Quick view say; nothing in the 3D code needs to change.

export type RoomId = 'hallway' | 'workshop' | 'study' | 'office' | 'living'

/**
 * Something to show in an entry: a picture or diagram, a video file, or a
 * YouTube video. Put files in public/media/ and refer to them as
 * '/media/name.ext'.
 */
export type Media =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'video'; src: string; poster?: string; caption?: string }
  | { kind: 'youtube'; id: string; title: string; caption?: string }

export type Entry = {
  id: string
  room: RoomId
  title: string
  subtitle?: string // role, event or date
  summary: string // one line
  bullets: string[]
  tags: string[]
  links: { label: string; href: string }[]
  /** Optional pictures, diagrams and videos, shown in order. */
  media?: Media[]
}

export const SITE = {
  name: 'Arij Shahzad',
  tagline: 'Computer Science and Mathematics at Manchester. Co-founder of Lumara.',
  description:
    'Portfolio of Arij Shahzad: Computer Science and Mathematics student at the University of Manchester, hackathon builder and co-founder of Lumara.',
}

/** Headings used by the Quick view page, in the order they appear. */
export const SECTIONS: { room: RoomId; title: string }[] = [
  { room: 'hallway', title: 'About' },
  { room: 'workshop', title: 'Projects' },
  { room: 'study', title: 'AI, automation and markets' },
  { room: 'office', title: 'Work' },
  { room: 'living', title: 'Education and skills' },
]

export const ENTRIES: Entry[] = [
  // Hallway: intro
  {
    id: 'intro',
    room: 'hallway',
    title: 'Arij Shahzad',
    subtitle: 'Computer Science and Mathematics, University of Manchester',
    summary: 'Student, hackathon builder and co-founder of Lumara, a software agency.',
    bullets: [
      'BSc Computer Science and Mathematics at the University of Manchester, 2025 to 2029.',
      'Co-founder of Lumara, a software agency.',
      'Each room covers one part of my work: projects, AI and markets, jobs, and education.',
    ],
    tags: [],
    links: [],
  },
  {
    id: 'contact',
    room: 'hallway',
    title: 'Contact',
    summary: 'The quickest ways to reach me.',
    bullets: [],
    tags: [],
    links: [
      { label: 'Email', href: 'mailto:marijshahzad567@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arij-shahzad-b6bbb5283' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256' },
    ],
  },

  // Workshop: projects
  {
    id: 'moddiy',
    room: 'workshop',
    title: 'ModDIY',
    subtitle: '2nd place, Accelerate ME Hackathon, Manchester, Dec 2026',
    summary: 'AI assistant for car owners.',
    bullets: [
      'Buy: a trust check on used-car listings.',
      'Fix: fault diagnosis and repair help.',
      'Mod: modification planning.',
      'Built in a team of three. I did the pitch and the write-up.',
    ],
    tags: ['Anthropic API', 'Vercel AI SDK', 'Node.js'], // TODO: confirm with Arij (taken from the repo's package.json)
    links: [
      { label: 'Live site', href: 'https://moddiy.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256/ModDIY' },
    ],
    media: [
      {
        // served by the ModDIY site itself; the file is public/assets/moddiy-launch.mp4 in that repo
        kind: 'video',
        src: 'https://moddiy.vercel.app/assets/moddiy-launch.mp4',
        poster: 'https://moddiy.vercel.app/assets/moddiy-launch.jpg',
        caption: 'ModDIY launch video.',
      },
    ],
  },
  {
    id: 'haggle',
    room: 'workshop',
    title: 'Haggle',
    subtitle: 'PayPal AI Hackathon, Nov 2026', // TODO: confirm with Arij (was it submitted?)
    summary: 'Two AI agents negotiate a deal for a buyer and a seller.',
    bullets: [
      'Each person sets limits, and their agent negotiates inside them.',
      'Both people approve the deal before PayPal settles it.',
    ],
    tags: ['Next.js', 'TypeScript', 'PayPal Orders API', 'Prisma', 'AI agents'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/haggle' }],
    media: [
      {
        kind: 'image',
        src: 'https://raw.githubusercontent.com/ashaz3256/haggle/main/docs/screenshots/listing-brief.png',
        alt: 'Haggle screenshot: the form where you brief your agent.',
        caption: 'Briefing your agent.',
      },
      {
        kind: 'image',
        src: 'https://raw.githubusercontent.com/ashaz3256/haggle/main/docs/screenshots/deal-buyer-approved.png',
        alt: 'Haggle screenshot: a deal the agents agreed, approved by the buyer.',
        caption: 'Deal agreed and approved by the buyer.',
      },
      {
        kind: 'image',
        src: '/media/haggle-flow.svg',
        alt: 'Diagram: the buyer and the seller each set limits for their own agent. The two agents negotiate. Both people approve the deal, then PayPal settles it.',
        caption: 'How a deal gets made.',
      },
    ],
  },
  {
    id: 'rescue-scout',
    room: 'workshop',
    title: 'Rescue Scout',
    subtitle: 'Nebius x NVIDIA Global AI Hackathon, Oct 2026',
    summary: 'RC car that finds a target in a room it has never seen.',
    bullets: [
      'Searches the room using one camera and an NVIDIA Nemotron vision model.',
      'I led the navigation software. The model says where the target is in the image, and our code turns that into distance (within 3 cm up to 1.2 m), steering and stopping.',
      'Cut each decision from about 4 seconds to 1 second. The car found the target in 5 of 5 test runs.',
      'Built in a team of four.',
    ],
    tags: ['Python', 'Flask', 'OpenCV', 'ESP32', 'NVIDIA Nemotron'],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/rescue-scout' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256/Rescue-bot' },
    ],
  },
  {
    id: 'tilt',
    room: 'workshop',
    title: 'Tilt',
    subtitle: 'OxHack 26, University of Oxford, Oct 2026',
    summary: 'Party game where AI players judge whether you are lying.',
    bullets: [
      'I built the data science behind the game.',
      'That included a Bayesian model for each player.',
    ],
    tags: ['Data science', 'Bayesian modelling'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/Oxhack-Submission-Poker-face-coach' }],
  },
  {
    id: 'ibm-z',
    room: 'workshop',
    title: 'Debt early-warning model',
    subtitle: 'IBM Z Datathon 2026, Manchester hub, Oct 2026',
    summary: 'Model that predicts personal bankruptcy risk, built on IBM LinuxONE in 24 hours.',
    // bullets two and three are taken from the repo's README
    bullets: [
      'I led a team of four.',
      'An XGBoost model scores each week of a customer\'s bank transactions and predicts the chance they miss rent in the next six weeks.',
      'IBM Granite, running on the same LinuxONE, turns the score into a short action plan.',
    ],
    tags: ['Python', 'XGBoost', 'IBM LinuxONE', 'IBM Granite'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/ibmz-datathon-2026-' }],
  },
  {
    id: 'cars',
    room: 'workshop',
    title: 'Cars',
    // TODO: confirm with Arij. Written from the two car projects on GitHub;
    // add anything personal (what you drive, what you work on) here.
    summary: 'Cars are the thread through two of my projects.',
    bullets: [
      'ModDIY: an AI assistant for car owners, covering buying, fixing and modifying. 2nd place at the Accelerate ME Hackathon.',
      'Lumara Auto: a car triage app. Drivers describe a symptom and get a severity rating, likely causes and safe checks they can do themselves.',
    ],
    tags: [],
    links: [
      { label: 'ModDIY', href: 'https://moddiy.vercel.app' },
      { label: 'Lumara Auto on GitHub', href: 'https://github.com/ashaz3256/lumara-auto' },
    ],
  },

  // Study: AI and automation
  {
    id: 'claude-workflows',
    room: 'study',
    title: 'Claude Code agent workflows',
    subtitle: '2026',
    // TODO: confirm with Arij (wording of this entry)
    summary: 'Reusable delegation setup for Roblox game development.',
    bullets: ['One model plans the work and others build it.'],
    tags: ['Claude Code', 'Roblox'],
    links: [],
  },
  {
    id: 'briefing-bot',
    room: 'study',
    title: 'Pre-market Briefing Bot',
    subtitle: '2026',
    summary: 'Python bot that posts a market briefing to Telegram every weekday.',
    bullets: [
      'Pulls market data and summarises it with the Anthropic API.',
      'Posts the summary to Telegram.',
      'Runs on a GitHub Actions schedule.',
    ],
    tags: ['Python', 'Anthropic API', 'Telegram', 'GitHub Actions'],
    links: [], // TODO: confirm with Arij (link)
    media: [
      {
        kind: 'image',
        src: '/media/briefing-bot-flow.svg',
        alt: 'Diagram: a GitHub Actions schedule starts the bot every weekday. It pulls market data, the Anthropic API summarises it, and the summary is posted to Telegram.',
        caption: 'What runs every weekday.',
      },
    ],
  },

  {
    id: 'trading',
    room: 'study',
    title: 'Trading and markets',
    subtitle: 'Independent trader, NQ futures, 2025 to present',
    summary: 'I trade NQ (Nasdaq-100) futures on funded prop-firm accounts using a rules-based approach.',
    bullets: [
      'Trade within strict daily and total drawdown limits.',
      'Follow macro drivers: central bank decisions, CPI and NFP releases, and how they move interest rates, bond yields, currencies, crude oil and equity indices.',
      'Stress-tested position sizing with Monte Carlo simulation and Gambler\'s Ruin modelling to estimate the risk of breaching drawdown limits.',
      'Built a suite of Pine Script indicators for market structure and key levels.',
    ],
    tags: ['Pine Script', 'TradingView', 'Monte Carlo simulation', 'Python'],
    links: [],
  },

  // Office: work
  {
    id: 'lumara',
    room: 'office',
    title: 'Lumara',
    subtitle: 'Co-founder',
    summary: 'Software agency that takes client sites from first demo to live.',
    bullets: [
      'Clients include a UK handmade mattress brand, a luxury jewellery brand and a short-stay rental business.',
      'Built the Lumara Web Dev Academy course site, and mentor a work-experience student through it.',
    ],
    tags: ['JavaScript', 'PHP', 'HTML/CSS', 'Vercel', 'Git'],
    links: [], // TODO: confirm with Arij (link)
  },
  {
    id: 'sky',
    room: 'office',
    title: 'Sky',
    subtitle: 'Customer Service Advisor, since Jul 2024',
    summary: 'Customer support, now on the Rescue Support team.',
    bullets: [
      'General support from Jul 2024.',
      'Rescue Support from Aug 2026.',
      'Handles escalated cases where customers have called three or four times and their issue was not fixed at first contact.',
      'Investigates and resolves these cases, usually within the day and on average within two working days.',
    ],
    tags: ['Customer support'],
    links: [],
  },
  {
    id: 'future-flow',
    room: 'office',
    title: 'Future Flow Tuition',
    subtitle: 'Co-founder and tutor, since Sep 2025',
    summary: 'Maths and physics tuition for GCSE and A-level students.',
    bullets: ['Co-founded the business in Sep 2025.', 'Teaches GCSE and A-level maths and physics one to one, to students aged 14 to 18.'],
    tags: ['Teaching', 'Maths', 'Physics'],
    links: [],
  },

  // Living room: education and skills
  {
    id: 'education',
    room: 'living',
    title: 'Education',
    summary: 'University of Manchester, and A-levels at Dixons Sixth Form.',
    bullets: [
      'University of Manchester, 2025 to 2029: BSc Computer Science and Mathematics with Integrated Foundation Year.',
      'Foundation Year average 74% (First-class equivalent).',
      'Dixons Sixth Form, 2020 to 2022: A-levels in Mathematics, Chemistry and Physics.',
    ],
    tags: [],
    links: [],
  },
  {
    id: 'hackathons',
    room: 'living',
    title: 'Hackathons',
    subtitle: 'Oct to Dec 2026',
    summary: 'Five hackathons in three months.',
    // TODO: confirm with Arij (any results besides ModDIY's 2nd place)
    bullets: [
      'ModDIY: 2nd place, Accelerate ME Hackathon, Manchester, Dec 2026.',
      'Haggle: PayPal AI Hackathon, Nov 2026.',
      'Rescue Scout: Nebius x NVIDIA Global AI Hackathon, Oct 2026.',
      'Debt early-warning model: IBM Z Datathon, Oct 2026. Led a team of four.',
      'Tilt: OxHack 26, University of Oxford, Oct 2026.',
    ],
    tags: [],
    links: [],
  },
  {
    id: 'skills',
    room: 'living',
    title: 'Skills',
    summary: 'Languages and tools I work with.',
    bullets: [],
    tags: [
      'Python', 'JavaScript', 'PHP', 'HTML/CSS', 'Git', 'GitHub Actions',
      'Vercel', 'Flask', 'OpenCV', 'Anthropic API', 'Claude Code', 'Pine Script', 'TradingView',
    ],
    links: [],
  },
]

export const entryById = (id: string) => ENTRIES.find((e) => e.id === id)
