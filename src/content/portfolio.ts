// All the text on the site lives here. Edit this file to change what the
// panels and the Quick view say; nothing in the 3D code needs to change.

export type RoomId = 'hallway' | 'workshop' | 'study' | 'office' | 'living'

/**
 * Something to show in an entry: a picture or diagram, a video file, or a
 * YouTube video. Put files in public/media/ and refer to them as
 * '/media/name.ext'.
 */
export type Media =
  /** whole: show the full picture at its own shape instead of the cropped 16:10 frame. */
  | { kind: 'image'; src: string; alt: string; caption?: string; whole?: boolean }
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
  tagline: 'Computer Science and Maths at Manchester. I build things with AI.',
  description:
    'Arij Shahzad: Computer Science and Mathematics student at the University of Manchester who builds AI agents, vision and prediction projects. Five hackathons in 2026, co-founder of Lumara. CV, projects and contact details.',
  /** Two sentences for someone hiring, shown at the top of the Quick view and in the welcome card. */
  pitch:
    'I\'m a Computer Science and Maths student at Manchester. I build things with AI, mostly at hackathons and for clients through Lumara, the agency I co-founded. I\'ve also worked in technical support at Sky since 2024.',
  /** What I am after. Shown under the pitch. Taken from what Arij said in chat. */
  lookingFor: 'I\'m looking for internships and placements in applied AI, and growing my own startups alongside.',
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
    summary: 'I build things with AI, mostly at hackathons and for clients.',
    bullets: [
      'I did five hackathons between October and December 2026. We came 2nd at Accelerate ME with ModDIY.',
      'I co-founded Lumara, a software agency. We build websites for clients and put them live.',
      'I\'ve worked at Sky since July 2024, now on the team that takes the escalated technical cases.',
      'I\'m in my first year of Computer Science and Mathematics at Manchester.',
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
      { label: 'Read my CV', href: '/cv' },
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
      { label: 'CV', href: '/cv' },
    ],
  },

  // Workshop: projects
  {
    id: 'moddiy',
    room: 'workshop',
    title: 'ModDIY',
    subtitle: '2nd place, Accelerate ME Hackathon, Manchester, Dec 2026',
    // Arij's own wording, from his LinkedIn post about the hackathon
    summary:
      'You see mods on your own car in 3D before you buy anything. It then finds the parts from UK sellers and shows you how to fit them yourself.',
    bullets: [],
    sections: [
      {
        text: 'About 60 of us had one day to build something people want. Three of us made ModDIY and came 2nd. I pitched it to the judges and wrote the submission.',
      },
      {
        text: 'The idea came from my own car modding. It\'s a first demo, and we\'re working on taking it further. If you\'re into cars, fit mods or run a garage, tell me what you\'d want from it.',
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
    // Arij's own wording, from his LinkedIn post; "How it stays safe" is from the repo's README
    summary: 'Would you let an AI negotiate for you? Your AI haggles with the seller\'s AI, live, while you watch.',
    bullets: [],
    sections: [
      {
        text: 'You set the most you\'ll pay and it can\'t go over. Nothing gets paid until both people approve. Then PayPal does the rest.',
      },
      {
        text: 'Two AIs talking to each other sounds a bit mad, and honestly it was. But it was a really unique thing to build, and we learned a lot about the PayPal sandbox along the way. Three of us built it.',
      },
      {
        heading: 'How it stays safe',
        points: [
          'Neither AI ever sees the other side\'s limits.',
          'The server checks every offer against your limits. If an AI goes outside them the offer is thrown out and it has to try again. Twice, and it has to walk away.',
          'PayPal is never asked for money unless the deal is agreed and both people have approved it.',
        ],
      },
      {
        heading: 'What works',
        points: [
          'The whole PayPal sandbox flow, start to finish: both approve, the order is made, the buyer pays, the payment goes through.',
          'A dashboard of every negotiation, with the asking price, the budget, what was agreed and how many offers got blocked.',
          'For physical items, both AIs get live UK shop prices and use them in the haggling.',
        ],
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PayPal Orders API', 'Prisma', 'AI agents'],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/haggle-ai-agents-negotiate-you-approve-paypal-settles' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256/haggle' },
    ],
    media: [
      { kind: 'youtube', id: 'z1aH3oEOnHM', title: 'Haggle demo video', caption: 'The demo we submitted.' },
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
    // Arij's own wording, from his LinkedIn post, plus the figures on his CV
    summary:
      'A cheap scout robot you send into a building before firefighters go in, to find people and report where they are.',
    bullets: [
      'A toy RC car with one FPV camera and a £5 ultrasonic sensor. There\'s no LiDAR and no map.',
      'I led the navigation software.',
      'It found the casualty in 5 of 5 final test runs.',
    ],
    sections: [
      {
        text: 'Five of us built it. We found the hackathon late, so the hardware, firmware, AI pipeline and live testing all came together in under 10 days.',
      },
      {
        heading: 'How it works',
        points: [
          'NVIDIA Nemotron 3.5 Super VL reads the camera and picks each move.',
          'Nemotron Lightning plans the search: survey the room, turn around, head for open doors.',
          'A ground-plane calibration turns the single camera into a distance sensor, accurate to about 3 cm within 1.2 m.',
        ],
      },
      {
        heading: 'My part',
        points: [
          'The navigation: the model says where the target is in the picture, and our code works out how far away it is, steers and stops the car.',
          'I got each decision down from about 4 seconds to 1 by using shorter prompts and smaller images.',
          'Safety code stops the car within 45 cm of an obstacle, or if the control link drops.',
        ],
      },
      {
        heading: 'Results',
        points: [
          '100% find rate (5/5) in our final in-room test runs.',
          'Found the casualty even when it started facing the wrong way.',
          'Left the room through an open door and spotted the target in the hallway.',
          'There\'s still room to improve, especially when the search goes beyond the starting room.',
        ],
      },
      {
        heading: 'What we learned',
        text: 'Nemotron read the live camera feed really well. The hard part of physical AI was rarely the model. It was the steering trim, the cheap ESC and the Bluetooth link.',
      },
      {
        heading: 'What\'s next',
        text: 'Making it faster and more efficient, handling rougher terrain, and moving the system onto a drone, which can get through a building far more easily than a car.',
      },
    ],
    tags: ['Python', 'Flask', 'OpenCV', 'ESP32', 'NVIDIA Nemotron'],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/rescue-scout' },
      { label: 'GitHub', href: 'https://github.com/ashaz3256/Rescue-bot' },
    ],
    media: [
      { kind: 'youtube', id: 'nEB8PAOwE6M', title: 'Rescue Scout demo video', caption: 'The demo we submitted.' },
      {
        kind: 'image',
        src: '/media/rescue-scout-hallway.jpg',
        alt: 'The RC car on a carpet with wires showing, next to its camera view of a toy fox down a hallway, and its log reading: target 140 cm ahead, creep forward.',
        caption: 'Run 2: the car, and what its camera saw when it found the target in the hallway.',
      },
      {
        kind: 'image',
        src: '/media/rescue-scout-run1.jpg',
        alt: 'A toy fox beside a tape measure, the car\'s camera view, and its log ending: target 41 cm, found, stop.',
        caption: 'Run 1: found at 41 cm in 9 decisions, checked with a tape measure.',
      },
      {
        kind: 'image',
        src: '/media/rescue-scout-system.jpg',
        alt: 'Diagram: the toy RC car sends live video to a laptop, which sends frames to two Nemotron models and gets back what to do.',
        caption: 'How the parts connect.',
      },
    ],
  },
  {
    id: 'tilt',
    room: 'workshop',
    title: 'Tilt',
    subtitle: 'OxHack 26, University of Oxford, Oct 2026',
    // Arij's own wording, from his two LinkedIn posts about OxHack
    summary:
      'Mafia on a video call against five AI players, with a live lie detector that reads your face, voice and words.',
    bullets: [
      'Two of us built it in 25 hours at OxHack.',
      'The AI players only trust the lie detector once it has proven itself on you.',
      'The part I\'m proudest of is the data behind it.',
    ],
    sections: [
      {
        text: 'We were going for Hudson River Trading\'s "Best Use of Data for Predictions and Decision Making" prize, and Major League Hacking\'s "Best Use of ElevenLabs".',
      },
      {
        heading: 'Trained on real people',
        text: 'Our face model was trained on a published deception dataset and tested only on people it had never seen (172 of them): AUC 0.568 (95% CI 0.525 to 0.608). Modest, and we report it as modest. The dataset also had three undocumented problems we had to fix first: mislabelled columns, sideways faces, and face tracking failing on 59% of frames.',
      },
      {
        heading: 'Placebo test',
        text: 'We simulated players with zero tells. Our first AI players still voted out innocent people 42% of the time, against 11% for a version that ignored the lie detector. They were finding signal in noise.',
      },
      {
        heading: 'A hidden leak',
        text: 'The same test showed the detector was learning the player\'s role mid-game instead of their tells. It now only learns once a game ends, and a test fails if the leak ever returns.',
      },
      {
        heading: 'A Bayesian town',
        text: 'Each AI player holds a probability that each person is the mafia, trusts the lie detector only as far as it has proven itself on you, and votes to maximise the chance the mafia is eliminated.',
      },
      {
        heading: 'Result',
        text: 'Against a player with no tells, 21% vs 21%, so no more framing innocents. With clear tells, the mafia is caught 94% of the time vs 9% without the detector.',
      },
      {
        heading: 'The biggest lesson',
        text: 'The most valuable test is the one designed to prove you wrong.',
      },
      {
        heading: 'The voices',
        text: 'A game like this lives or dies on whether the AI players feel real. We designed a unique voice for each character in ElevenLabs. It follows delivery cues, so the narrator whispers when night falls, players get sarcastic when they don\'t buy your answer, and someone gasps when a body is found.',
      },
    ],
    tags: ['Python', 'Data science', 'Bayesian modelling'],
    links: [{ label: 'GitHub', href: 'https://github.com/ashaz3256/Oxhack-Submission-Poker-face-coach' }],
    media: [
      { kind: 'youtube', id: 'GdtUvbLRCNg', title: 'Tilt demo video', caption: 'Our OxHack submission video.' },
      {
        kind: 'image',
        src: '/media/tilt-oxhack.jpg',
        alt: 'Two of us standing either side of the OxHack 26 sponsors banner.',
        caption: 'My teammate and me at OxHack 26.',
        whole: true,
      },
    ],
  },
  {
    id: 'ibm-z',
    room: 'workshop',
    title: 'Debt early-warning model',
    subtitle: 'IBM Z Datathon 2026, Manchester hub, Oct 2026',
    // Arij's own wording, from his LinkedIn post about the datathon
    summary: '24 hours, 4 people, 1 mainframe. An early-warning system for problem debt, built at the IBM Z Datathon. I led the team.',
    bullets: [],
    sections: [
      {
        text: 'The theme was "Real-Time AI for Critical Decisions". We chose a problem that quietly affects a lot of people: problem debt that ends in eviction.',
      },
      {
        text: 'The warning signs (a falling balance, payday loans, bounced bills) often show up in bank data weeks before someone misses rent, but help usually only comes once they\'re already behind.',
      },
      {
        heading: 'What we built',
        points: [
          'An XGBoost model scores each customer\'s risk every week and explains why they\'ve been flagged.',
          '"What-if" scenarios show which changes would bring the risk down.',
          'IBM Granite, an LLM running locally, writes a supportive action plan, with safety rules so it never pushes more borrowing and always points to free help.',
        ],
      },
      {
        heading: 'Results',
        text: 'On 1,000 customers the model had never seen, it warned 98.6% of people before they missed rent, with a median of 11 weeks\' notice. The customers were synthetic. 37% of alerts were false alarms, which is the price of catching nearly everyone early.',
      },
      {
        heading: 'Why a mainframe',
        text: 'Everything runs on IBM LinuxONE, so sensitive financial data never leaves the machine. Getting the LLM to run on it was the hard part, because the machine stores numbers the opposite way round to a laptop.',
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
    summary: 'The setup I use to build my Roblox games, Blight Depths and a Mafia game, with Claude Code.',
    // Taken from Arij's own Skill files (roblox-ui, delegate-to-helper-models,
    // tiktok-roblox-promo-clip).
    bullets: [
      'Claude writes and fixes the code. Planning, diff reviews, log summaries and boilerplate go to free models through a router command that falls back automatically when one is down.',
      'A scheduled task keeps development moving when I\'m not at the keyboard.',
      'I wrote custom Claude Skills for the jobs I repeat, so each one is done the same way every time.',
    ],
    sections: [
      {
        heading: 'Splitting the work between models',
        points: [
          'Claude handles code, hard bugs and architecture. Cheaper models get everything else, which saves Claude usage.',
          'Each job has its own route: a plan comes back as files to change, steps and risks in under 200 words, and a review lists only bugs and edge cases.',
          'The helper models only see the files or diff they need, never the whole repo. Their answers are treated as suggestions and checked before anything is acted on.',
          'Client code, .env files and keys never go to outside models. Those jobs run on a local model through Ollama, or Claude does them itself.',
        ],
      },
      {
        heading: 'The Skills',
        points: [
          'Roblox UI: rules for HUDs, menus, shops and popups that work on a phone first, since most Roblox players are on mobile. It comes with a shared theme module, so no colour or size is hard-coded, and a checklist run before anything ships.',
          'Promo clips: turns my gameplay footage into vertical 12 to 20 second clips for TikTok, Shorts and Reels, with the hook in the first seconds. It writes the caption and only says "play now" if the game is out.',
          'Helper models: the delegation rules above, packaged so every session follows them.',
        ],
      },
    ],
    tags: ['Claude Code', 'Claude Skills', 'Roblox', 'Luau', 'Ollama'],
    links: [],
  },
  {
    id: 'trading-tools',
    room: 'study',
    title: 'Trading journal and briefing bot',
    subtitle: '2025 to 2026',
    summary: 'Two tools I built for my own trading: a web app that tracks every trade, and a bot that briefs me before the market opens.',
    // Journal details are from the README of Arij's trading-journal repo
    bullets: [
      'The journal logs my trades and shows profit and loss, win rate and profit factor.',
      'It imports my full trade history from MetaTrader, so I don\'t type trades in by hand.',
      'The bot posts a market briefing to Telegram every weekday, summarised by the Anthropic API.',
      'Both run with no manual steps: the journal is live on Vercel and the bot runs on a GitHub Actions schedule.',
    ],
    sections: [
      {
        heading: 'The trading journal',
        points: [
          'A full-stack Next.js and TypeScript app with a PostgreSQL database through Prisma.',
          'Each trade keeps its entry and exit, stop loss, take profit, fees and notes.',
          'Journal entries are tagged by mood and market conditions, with the lesson learned, and link to the trades they are about.',
          'TradingView charts are built in. One click captures a screenshot of the chart and attaches it to a trade or an entry.',
          'Imports MetaTrader 4 and 5 statements, as HTML or CSV.',
          'Accounts with sign-up, login and password reset. Passwords are hashed with bcrypt.',
        ],
      },
      {
        heading: 'The briefing bot',
        points: [
          'A Python script that pulls market data each weekday morning.',
          'The Anthropic API turns it into a short briefing, which the bot posts to Telegram.',
          'A GitHub Actions schedule starts it, so it runs whether or not my laptop is on.',
        ],
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Python', 'Anthropic API', 'Telegram', 'GitHub Actions'],
    links: [{ label: 'Live journal (sign-up needed)', href: 'https://trading-journal-one-xi.vercel.app' }],
    media: [
      {
        kind: 'image',
        src: '/media/briefing-bot-flow.svg',
        alt: 'Diagram: a GitHub Actions schedule starts the bot every weekday. It pulls market data, the Anthropic API summarises it, and the summary is posted to Telegram.',
        caption: 'What the briefing bot does every weekday.',
      },
    ],
  },

  {
    id: 'trading',
    room: 'study',
    title: 'Trading and markets',
    // FTMO and Topstep details are as Arij lists them on LinkedIn
    subtitle: 'Funded trader with FTMO and Topstep, 2025 to present',
    summary: 'I trade on funded prop-firm accounts with FTMO and Topstep, using a rules-based approach.',
    bullets: [
      'Topstep, since May 2025: NQ (Nasdaq-100) futures on funded accounts.',
      'FTMO, since September 2025: passed the 100k challenge. I trade equity indices and major currency pairs on a funded account.',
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
          'A trading journal web app and a pre-market briefing bot. See Trading journal and briefing bot.',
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
      'University of Manchester, 2025 to 2029 (expected): BSc Computer Science and Mathematics.',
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
          'Python: Rescue Scout, Tilt, the debt early-warning model, the briefing bot.',
          'JavaScript and TypeScript: Haggle, Lumara Auto, the trading journal, client sites.',
          'PHP, HTML and CSS: client sites at Lumara.',
          'Pine Script: trading indicators.',
        ],
      },
      {
        heading: 'AI',
        points: [
          'Anthropic API: ModDIY, the briefing bot.',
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
        points: ['Git, GitHub Actions, Vercel, Flask, Next.js, Prisma, PostgreSQL, Shopify, TradingView.'],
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
