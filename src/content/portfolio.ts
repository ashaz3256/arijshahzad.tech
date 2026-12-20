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

/** A piece of longer detail: a paragraph, a list, or both, with an optional heading. */
export type Section = { heading?: string; text?: string; points?: string[] }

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
  /** Optional longer detail under headings such as "How it works" or "My part". */
  sections?: Section[]
}

export const SITE = {
  name: 'Arij Shahzad',
  tagline: 'Computer Science and Mathematics student at Manchester. I build and ship AI projects.',
  description:
    'Arij Shahzad: Computer Science and Mathematics student at the University of Manchester who builds AI agents, vision and prediction projects. Five hackathons in 2026, co-founder of Lumara. CV, projects and contact details.',
  /** Two sentences for someone hiring, shown at the top of the Quick view and in the welcome card. */
  pitch:
    'I am a Computer Science and Mathematics student who builds with AI: agents, vision models and prediction models, shipped in hackathons and in client work. I co-founded a software agency and have worked in customer-facing technical support at Sky since 2024.',
  // TODO: confirm with Arij. One line on the roles you want and when you are
  // free, for example "Looking for a summer 2027 internship in ...". It is
  // shown under the pitch once it is filled in.
  lookingFor: '',
  /** Shown once per visit when the house loads. */
  welcome:
    'This is my portfolio as a small house. Tap the floor to walk, and tap an object to read about it. Short on time? Everything is also on one page.',
}

/** The facts a hiring team should see first. Each one jumps to its entry. */
export const HIGHLIGHTS: { value: string; label: string; entry: string }[] = [
  { value: '2nd place', label: 'Accelerate ME Hackathon, with ModDIY', entry: 'moddiy' },
  { value: '5 hackathons', label: 'in three months, October to December 2026', entry: 'hackathons' },
  { value: '4 s to 1 s', label: 'per decision on a search robot whose navigation I led', entry: 'rescue-scout' },
  { value: 'Team lead', label: 'of four at the IBM Z Datathon', entry: 'ibm-z' },
  { value: 'Co-founder', label: 'of Lumara, a software agency with live client sites', entry: 'lumara' },
  { value: '74%', label: 'Foundation Year average, a First-class equivalent', entry: 'education' },
]

/** Headings used by the Quick view page, in the order they appear. */
export const SECTIONS: { room: RoomId; title: string }[] = [
  { room: 'hallway', title: 'About' },
  { room: 'workshop', title: 'Projects' },
  { room: 'study', title: 'AI, automation and markets' },
  { room: 'office', title: 'Work' },
  { room: 'living', title: 'Education and skills' },
]

const EMAIL = 'mailto:marijshahzad567@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/arij-shahzad-b6bbb5283'
const GITHUB = 'https://github.com/ashaz3256'

export const ENTRIES: Entry[] = [
  // Hallway: intro
  {
    id: 'intro',
    room: 'hallway',
    title: 'Arij Shahzad',
    subtitle: 'Computer Science and Mathematics, University of Manchester',
    summary:
      'Student who builds with AI: agents, vision models and prediction models, shipped in hackathons and in client work.',
    bullets: [
      'BSc Computer Science and Mathematics at the University of Manchester, 2025 to 2029. Foundation Year average 74%, a First-class equivalent.',
      'Five hackathons between October and December 2026, including 2nd place at Accelerate ME with ModDIY.',
      'Co-founder of Lumara, a software agency with live client sites.',
      'At Sky since July 2024, now on the team that handles escalated technical cases.',
    ],
    sections: [
      {
        heading: 'Where to look',
        points: [
          'Workshop: the hackathon projects, with what I built and the results.',
          'Study: AI automation and trading.',
          'Office: the agency, Sky and tutoring.',
          'Living room: education, hackathon list and skills.',
        ],
      },
    ],
    tags: [],
    links: [
      { label: 'Download CV', href: '/cv.pdf' },
      { label: 'Email me', href: EMAIL },
    ],
  },
  {
    id: 'contact',
    room: 'hallway',
    title: 'Contact',
    summary: 'Email is the quickest way to reach me.',
    bullets: ['Based in Manchester and Bradford, UK.'],
    tags: [],
    links: [
      { label: 'Email', href: EMAIL },
      { label: 'LinkedIn', href: LINKEDIN },
      { label: 'GitHub', href: GITHUB },
      { label: 'CV (PDF)', href: '/cv.pdf' },
    ],
  },

  // Workshop: projects
  {
    id: 'moddiy',
    room: 'workshop',
    title: 'ModDIY',
    subtitle: '2nd place, Accelerate ME Hackathon, Manchester, Dec 2026',
    summary: 'AI assistant for car owners, built in six hours by a team of three.',
    bullets: [
      'Buy: a trust check on used-car listings.',
      'Fix: fault diagnosis and repair help.',
      'Mod: modification planning.',
      'I pitched it to the judges and wrote the submission.',
    ],
    // the sections below are taken from the repo's README
    sections: [
      {
        heading: 'Where the idea came from',
        points: ['My own car modding. See the Cars entry.'],
      },
      {
        heading: 'What the live site does',
        points: [
          'Build studio: choose modifications on a 3D model of the car.',
          'Product finder: give it a car and a modification, and it finds UK listings, checks the cost and opens fitting instructions for that exact product.',
        ],
      },
      {
        heading: 'How it is built',
        points: [
          'A Node.js server deployed on Vercel. Every push to the main branch goes live.',
          'Unit, route and browser tests run from saved examples, so testing makes no paid AI calls.',
          'The demo works with no accounts or keys set, which kept it safe to show on the day.',
        ],
      },
    ],
    tags: ['Anthropic API', 'Vercel AI SDK', 'Node.js'],
    links: [
      { label: 'Live site', href: 'https://moddiy.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256/ModDIY' },
    ],
    media: [
      {
        kind: 'video',
        src: '/media/moddiy-launch.mp4',
        poster: '/media/moddiy-launch.jpg',
        caption: 'ModDIY launch video.',
      },
    ],
  },
  {
    id: 'haggle',
    room: 'workshop',
    title: 'Haggle',
    subtitle: 'Submitted to the PayPal AI Hackathon, Nov 2026',
    summary: 'Two AI agents negotiate a deal for a buyer and a seller, and no money moves until both people approve.',
    bullets: [
      'Each person sets private limits, and their agent negotiates inside them.',
      'The server checks every move, so an agent cannot talk itself into a bad deal.',
      'Both people approve the deal before PayPal settles it.',
    ],
    // the sections below are taken from the repo's README
    sections: [
      {
        heading: 'How it works',
        points: [
          'The buyer sets a maximum budget and a deadline. The seller sets a floor price and an earliest delivery date.',
          'Neither agent ever sees the other side\'s limits.',
          'The agents negotiate price, timeline and what is delivered, and you watch it happen live.',
        ],
      },
      {
        heading: 'Guardrails',
        points: [
          'Each move is checked on the server against that person\'s limits. A move outside them is rejected, logged, and the agent has to try again.',
          'Two rejected moves and the agent is made to walk away.',
          'The payment step refuses to create a PayPal order unless the deal is agreed and both people have approved it.',
        ],
      },
      {
        heading: 'What works',
        points: [
          'The full PayPal sandbox flow, tested end to end on 11 Nov 2026: both approvals, order created, buyer pays, payment captured.',
          'A dashboard of every negotiation: asking price, budget, agreed price, number of rounds and blocked moves.',
          'For physical items, both agents are given live UK retail prices and quote them while negotiating.',
        ],
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PayPal Orders API', 'Prisma', 'AI agents'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/haggle' }],
    media: [
      {
        kind: 'image',
        src: '/media/haggle-listing-brief.png',
        alt: 'Haggle screenshot: the form where you brief your agent.',
        caption: 'Briefing your agent.',
      },
      {
        kind: 'image',
        src: '/media/haggle-deal-buyer-approved.png',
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
    summary: 'RC car that finds a target in a room it has never seen, with no map. I led the navigation software.',
    bullets: [
      'Searches the room using one camera and an NVIDIA Nemotron vision model.',
      'Cut each decision from about 4 seconds to 1 second.',
      'The car found the target in 5 of 5 test runs.',
      'Built in a team of four.',
    ],
    // "The problem", "How it works" and the benchmark and cost figures are taken from the repo's README
    sections: [
      {
        heading: 'The problem',
        points: [
          'Firefighters often have to search unsafe rooms before they know what is inside.',
          'Robots that go in first exist, but they are expensive and need a person to drive them. Rescue Scout is a cheap first look that drives itself.',
        ],
      },
      {
        heading: 'How it works',
        points: [
          'There is no map. The car keeps a written log of what it saw and did, and a planning model reads the log to choose where to search next.',
          'It stops, thinks, then makes one short move, so it never drives blind.',
          'When the target is out of view, the car stays still and pans its camera before it moves.',
        ],
      },
      {
        heading: 'My part',
        points: [
          'I led the navigation software.',
          'The model says where the target is in the image. Our code turns that into distance (within 3 cm up to 1.2 m), steers towards it and stops the car.',
          'Shorter prompts, smaller images and switching off the model\'s reasoning step took each decision from about 4 seconds to 1.',
          'Safety code stops the car within 45 cm of an obstacle, or if the control link drops.',
        ],
      },
      {
        heading: 'Results',
        points: [
          'Found the target in 5 of 5 test runs.',
          'We tested four vision models on the same photos and picked the most accurate one.',
          'The prototype cost about £470 in parts, and each search costs 1p to 2p in AI calls.',
        ],
      },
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
    summary: 'Party game where AI players judge whether you are lying. I built the data science behind it.',
    bullets: [
      'Mafia on a video call with five AI players. You never type, you just talk.',
      'A model learns how each player gives themselves away, and the AI players reason about it with Bayes\' rule.',
      'Built in a team of two.',
    ],
    // the sections below are taken from the repo's README
    sections: [
      {
        heading: 'How it works',
        points: [
          'While you answer, the game reads your face, your voice, your words and your pulse, all from the webcam and microphone.',
          'A short warm-up sets your own baseline, and each later answer is scored against it.',
        ],
      },
      {
        heading: 'My part',
        points: [
          'The data science, the AI players\' reasoning and their voices.',
          'A Bayesian model for each player. It starts from published research on how people behave when lying, then shifts towards how that player actually behaves.',
          'Each AI player holds a probability that you are the mafia and updates it as evidence comes in.',
        ],
      },
      {
        heading: 'Results, reported as they are',
        points: [
          'On 172 people the face model had never seen, it beat chance by a modest margin (AUC 0.568, p = 0.005). We reported it as modest.',
          'In simulated games with clear tells, the mafia was voted out 94% of the time with the detector and 9% without.',
          'An early version made the AI players frame innocent people with no tells. I fixed it: 21% with the detector, the same as without.',
          'A placebo test caught the detector learning a player\'s role instead of their tells. I fixed the leak and added a test that fails if it comes back.',
        ],
      },
    ],
    tags: ['Python', 'Data science', 'Bayesian modelling'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/Oxhack-Submission-Poker-face-coach' }],
  },
  {
    id: 'ibm-z',
    room: 'workshop',
    title: 'Debt early-warning model',
    subtitle: 'IBM Z Datathon 2026, Manchester hub, Oct 2026',
    summary: 'Model that spots people heading into problem debt weeks before they miss rent. I led a team of four, and we built it in 24 hours.',
    bullets: [
      'An XGBoost model scores each week of a customer\'s bank transactions and predicts the chance they miss rent in the next six weeks.',
      'IBM Granite turns the score into a short action plan.',
      'Everything runs on one IBM LinuxONE machine, so customer data never leaves the bank.',
    ],
    // the sections below are taken from the repo's README
    sections: [
      {
        heading: 'The problem',
        points: [
          'Help with problem debt usually arrives after rent has already been missed.',
          'The warning signs show up in bank transactions weeks earlier: a drop in income, more overdraft use, payday loans, bounced bills.',
        ],
      },
      {
        heading: 'How it works',
        points: [
          'The score becomes a plain level: Steady, Stretched, Under pressure or At risk. An alert fires after two weeks at Under pressure or above.',
          'The app shows the main reasons behind a score and re-scores "what if" changes, such as cutting non-essential spending.',
          'The language model writes the action plan: priority bills first, no suggestion to borrow more, and pointers to free help.',
          'Every reply is checked for banned phrases such as "new loan". If one appears, a safe template is used and the app says so.',
        ],
      },
      {
        heading: 'Results',
        points: [
          'Tested on 1,000 synthetic customers the model had never seen.',
          'ROC AUC of 0.95.',
          '98.6% of the people who went on to miss rent were warned first, a median of 11 weeks ahead.',
          '37% of alerts were false alarms. That is the trade-off for catching nearly everyone early, so a support team would review alerts before contacting anyone.',
        ],
      },
      {
        heading: 'The hard part',
        points: [
          'LinuxONE stores numbers in the opposite byte order to a laptop. To run the language model on it, we had to build the model runner for that machine and convert the model.',
        ],
      },
    ],
    tags: ['Python', 'XGBoost', 'IBM LinuxONE', 'IBM Granite'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/ibmz-datathon-2026-' }],
  },
  {
    id: 'cars',
    room: 'workshop',
    title: 'Cars',
    subtitle: 'Interest',
    summary: 'I love learning how cars work, on both the mechanical and the electrical side.',
    bullets: [
      'I spend time with mechanics and auto electricians to learn from them.',
      'I do a lot of modding, which is where the idea for ModDIY came from.',
      'Lumara Auto: a car triage app I built. Drivers describe a symptom and get a severity rating, likely causes and safe checks they can do themselves.',
    ],
    // taken from the lumara-auto repo's README
    sections: [
      {
        heading: 'Lumara Auto in more detail',
        points: [
          'Safety rules run before any AI. An oil pressure warning, overheating or brake failure is marked "stop driving" straight away.',
          'The AI answers from 12 written fault guides, and its answer has to fit a fixed format before the driver sees it.',
          'The driver can download a PDF summary to hand to a mechanic.',
          'Unit and browser tests run automatically on every change.',
        ],
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Vercel AI SDK', 'Prisma', 'PostgreSQL'],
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
    summary: 'A reusable delegation system for my Roblox games.',
    // TODO: confirm with Arij. A hiring team would want specifics here: which
    // games, what the Skills do, and what the system has shipped unattended.
    bullets: [
      'One model plans the work and others build it.',
      'A scheduled task keeps development moving unattended.',
      'Wrote custom Claude Skills for repeat jobs.',
    ],
    tags: ['Claude Code', 'Claude Skills', 'Roblox'],
    links: [],
  },
  {
    id: 'briefing-bot',
    room: 'study',
    title: 'Pre-market Briefing Bot',
    subtitle: '2026',
    summary: 'Python bot that posts a market briefing to Telegram every weekday, with no manual steps.',
    bullets: [
      'Pulls market data and summarises it with the Anthropic API.',
      'Posts the summary to Telegram.',
      'Runs on a GitHub Actions schedule.',
      'I built it for my own trading. See Trading and markets.',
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
    ],
    sections: [
      {
        heading: 'The maths',
        points: [
          'Stress-tested position sizing with Monte Carlo simulation and Gambler\'s Ruin modelling, to estimate the risk of breaching a drawdown limit.',
        ],
      },
      {
        heading: 'Tools I built for it',
        points: [
          'A suite of Pine Script indicators for market structure and key levels.',
          'The Pre-market Briefing Bot.',
          // TODO: confirm with Arij. Taken from the README of the private trading-journal repo.
          'A trading journal web app: it logs trades and journal entries, and shows profit and loss, win rate and profit factor.',
        ],
      },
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
    summary: 'Software agency. I scope, build and deploy client sites, from first demo to live.',
    bullets: [
      'Clients include a UK handmade mattress brand, a luxury jewellery brand and a short-stay rental business.',
      'Built the Lumara Web Dev Academy course site, and mentor a work-experience student through it.',
    ],
    sections: [
      {
        heading: 'What the work involves',
        points: [
          'Working out with the client what they need, then building it and putting it live.',
          'Sites are built with JavaScript, PHP and Shopify, hosted on Vercel and managed in Git.',
        ],
      },
    ],
    tags: ['JavaScript', 'PHP', 'HTML/CSS', 'Shopify', 'Vercel', 'Git'],
    links: [{ label: 'lumara.consulting', href: 'https://lumara.consulting' }],
  },
  {
    id: 'sky',
    room: 'office',
    title: 'Sky',
    subtitle: 'Technical Support Specialist, since Jul 2024',
    summary: 'Customer-facing technical support, now on the Rescue Support team that takes escalated cases.',
    bullets: [
      'Rescue Support, from Aug 2026: escalated cases where customers have called three or four times and their issue was not fixed at first contact.',
      'I investigate and resolve these with the team\'s extra permissions, usually within the day and on average within two working days.',
      'General support, Jul 2024 to Aug 2026: Sky Glass, Stream, Broadband and Talk, part-time alongside study.',
    ],
    tags: ['Customer support', 'Technical troubleshooting'],
    links: [],
  },
  {
    id: 'future-flow',
    room: 'office',
    title: 'Future Flow Tuition',
    subtitle: 'Co-founder and tutor, since Sep 2025',
    summary: 'Maths and physics tuition for GCSE and A-level students.',
    bullets: [
      'Co-founded the business in Sep 2025.',
      'Teach GCSE and A-level maths and physics one to one, to students aged 14 to 18.',
      'The job is explaining technical ideas to people at different levels.',
    ],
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
      'University of Manchester, 2025 to 2029 (expected): BSc Computer Science and Mathematics with Integrated Foundation Year.',
      'Foundation Year, 2025 to 2026: 74% overall average, a First-class equivalent, with a 91% coursework average.',
      'First-year modules: Probability, Mathematical Foundations and Analysis, Introduction to Programming, and the First Year Team Project.',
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
      'ModDIY: 2nd place, Accelerate ME Hackathon, Manchester, Dec 2026. Built in six hours.',
      'Haggle: PayPal AI Hackathon, Nov 2026. Two AI agents negotiate, and PayPal settles.',
      'Rescue Scout: Nebius x NVIDIA Global AI Hackathon, Oct 2026. Led the navigation software.',
      'Debt early-warning model: IBM Z Datathon, Oct 2026. Led a team of four.',
      'Tilt: OxHack 26, University of Oxford, Oct 2026. Built the data science.',
    ],
    tags: [],
    links: [],
  },
  {
    id: 'skills',
    room: 'living',
    title: 'Skills',
    summary: 'What I work with, and where on this site I used it.',
    bullets: [],
    sections: [
      {
        heading: 'Languages',
        points: [
          'Python: Rescue Scout, Tilt, the debt early-warning model, the Briefing Bot.',
          'JavaScript and TypeScript: Haggle, Lumara Auto, client sites.',
          'PHP, HTML and CSS: client sites at Lumara.',
          'Pine Script: trading indicators.',
        ],
      },
      {
        heading: 'AI',
        points: [
          'Anthropic API: ModDIY, the Briefing Bot.',
          'Claude Code: agents, Skills and scheduled tasks.',
          'Prompt design and vision models: Rescue Scout.',
          'AI agents with guardrails: Haggle.',
        ],
      },
      {
        heading: 'Data and modelling',
        points: [
          'XGBoost: the debt early-warning model.',
          'Bayesian modelling: Tilt.',
          'Monte Carlo simulation: trading.',
          'OpenCV: Rescue Scout.',
        ],
      },
      {
        heading: 'Tools',
        points: ['Git, GitHub Actions, Vercel, Flask, Next.js, Shopify, TradingView.'],
      },
    ],
    tags: [
      'Python', 'JavaScript', 'TypeScript', 'PHP', 'HTML/CSS', 'Git', 'GitHub Actions',
      'Vercel', 'Flask', 'OpenCV', 'Anthropic API', 'Claude Code', 'Pine Script', 'TradingView',
    ],
    links: [],
  },
]

export const entryById = (id: string) => ENTRIES.find((e) => e.id === id)
