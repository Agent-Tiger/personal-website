/* ── All site content lives here ─────────────────────── */

export const LINKS = {
  email: 'mailto:hamzausman@utexas.edu',
  linkedin: 'https://linkedin.com/in/hamza~usman/',
  github: 'https://github.com/Agent-Tiger',
  x: 'https://x.com/hamzzausman',
  instagram: 'https://instagram.com/just_hamzau',
  cv: '/Hamza_Usman_Resume.pdf',
}

export const quote = '"There is nothing impossible to him who will try" (Alexander the Great)'

export const whoami = [
  'sophomore at ut austin studying business + code.',
  'born in pakistan, moved to texas at 9.',
  'i research startups, pitch stocks, build tools with ai, and write about it.',
]

export const status = "building ut's angel network + writing about ai in finance"

/* captions under the animated art panels between sections */
export const plates = {
  work: 'follow the money',
  projects: 'build, break, rebuild',
  pitches: 'every price tells a story',
}

export const education = {
  degree: 'b.b.a. — canfield business honors',
  school: 'the university of texas at austin',
  detail: 'certificate: programming & computation · 2025–2029',
}

export const current = [
  { role: 'incoming team lead', place: "texan, ut's angel network", date: '2026–now' },
  { role: 'talent + recruiting', place: 'whop', date: '2026–now' },
  { role: 'applied ai buyout research', place: 'tpg × texas venture group', date: '2026–now' },
  { role: 'ai compute research', place: 'coatue × texas venture group', date: '2026–now' },
  { role: 'tmt equity research analyst', place: 'consortium research group', date: '2026–now' },
  { role: 'associate', place: 'texas venture group', date: '2026–now' },
  { role: 'senior analyst', place: 'texas capital collective', date: '2025–now' },
  { role: 'general analyst', place: 'university securities investment team', date: '2025–now' },
]

export const previous = [
  { role: 'hedge fund research intern', place: 'atom investors lp', date: 'aug–dec 2026' },
  { role: 'ib summer analyst', place: 'logan growth advisors', date: '2026' },
  { role: 'tech ib intern', place: 'concordia capital', date: '2025–2026' },
  { role: 'co-founder', place: 'circle of champions', date: '2024–2025' },
  { role: 'co-founder', place: 'klein business academy', date: '2023–2025' },
  { role: 'founder', place: 'organic roots', date: '2024' },
  { role: 'expeditor', place: 'mia bella trattoria', date: '2024' },
  { role: 'private tutor', place: 'ap sat tutorial', date: '2020–2023' },
]

export const projects = [
  {
    name: 'autopitch',
    kind: 'ai / research',
    year: '2026',
    blurb: 'an autoresearch loop for equity research: it writes a stock pitch, then tries to break it.',
    details: [
      'screens 735 us stocks to pick what is worth pitching',
      'agents read filings and calls, argue long and short, and build a model',
      'code recomputes the numbers; a second model fact-checks every claim',
      'a red team attacks the thesis; only improved revisions survive',
      'anyone can run it on their own computer with their own claude',
    ],
    stack: ['python', 'claude code', 'next.js', 'supabase'],
    status: 'shipped',
    href: 'https://autopitch-one.vercel.app',
    cta: 'read the write-up',
  },
  {
    name: 'king of the hill',
    kind: 'game',
    year: '2024',
    blurb: '2d arcade game with bots and online multiplayer.',
    details: [
      'easy, medium and hard modes with bot enemies',
      'photon multiplayer; shipped on web and android',
    ],
    stack: ['unity', 'c#', 'photon', 'webgl'],
    status: 'shipped',
    href: 'https://agent-tiger.github.io/king-of-the-hill/',
    cta: 'play in browser',
  },
  {
    name: 'impossiball',
    kind: 'game',
    year: '2023',
    blurb: 'rolling-ball runner. my first game.',
    details: [
      'slope-style rolling-ball runner built in unity',
      'shipped on web and android (150+ downloads across both games)',
    ],
    stack: ['unity', 'c#', 'webgl'],
    status: 'shipped',
    href: 'https://agent-tiger.github.io/ImpossiBall/',
    cta: 'play in browser',
  },
  {
    name: 'spacex sotp',
    kind: 'equity research',
    year: '2026',
    blurb: 'sum-of-the-parts valuation of spacex at $1.2t ev.',
    details: [],
    stack: ['valuation', 'excel'],
    status: 'research',
  },
  {
    name: 'baba',
    kind: 'venture',
    year: '2026',
    blurb: 'seed deck + valuation model.',
    details: [],
    stack: ['pitch deck', 'modeling'],
    status: 'research',
  },
]

/* posts on x, newest first */
const post = (id) => `https://x.com/HamzzaUsman/status/${id}`

export const writing = [
  { title: 'the same year, counted eight times', date: 'dec 2026', kind: 'venture', blurb: "i went through eight reports to see why you can't trust the count of new vc funds.", href: post('2136201243051631060') },
  { title: 'llm look-ahead bias', date: 'dec 2026', kind: 'ai / finance', blurb: 'why a model that already knows what happened looks better at picking stocks than it is.', href: post('2135776130384719933') },
  { title: 'how rogo is leading ai on wall street', date: 'dec 2026', kind: 'ai / finance', blurb: 'a deep dive on one of the startups selling ai to banks.', href: post('2135387518644178948') },
  { title: 'where the money in ai for finance went, layer by layer', date: 'dec 2026', kind: 'ai / finance', blurb: 'over half of it has gone to two companies. here is where i think the value is.', href: post('2135199258202493020') },
]

export const pitches = [
  { ticker: 'PL', name: 'planet labs', side: 'short', date: 'jul 2026', venue: 'consortium', target: '$18.55', thesis: 'real growth, but ~22x forward revenue already assumes years of flawless execution.' },
  { ticker: 'EVLV', name: 'evolv', side: 'long', date: 'apr 2026', venue: 'usit', target: '$8.34', file: '/pitches/evlv.pdf', featured: true, thesis: 'laws and liability push demand for weapons screening; the market underrates recurring revenue.' },
  { ticker: 'HIMS', name: 'hims & hers', side: 'long', date: 'mar 2026', venue: 'independent', target: '$32.00', thesis: 'the regulatory and novo legal overhang cleared before the stock repriced.' },
  { ticker: 'PLOW', name: 'douglas dynamics', side: 'long', date: 'feb 2026', venue: 'texas stock pitch', target: '$65.83', badge: 'qualified', file: '/pitches/plow.pdf', featured: true, thesis: 'lean dealers plus early snow force restocking, and truck upfit backlog is underpriced.' },
  { ticker: 'FISV', name: 'fiserv', side: 'long', date: 'feb 2026', venue: 'uga competition', target: '$81.48', badge: 'qualified', file: '/pitches/fisv.pdf', featured: true, thesis: 'the sell-off prices temporary headwinds as permanent decline.' },
  { ticker: 'KBR', name: 'kbr', side: 'long', date: 'jan 2026', venue: 'usit', target: '$65.98', file: '/pitches/kbr.pdf', thesis: 'a spin-off and $3b of protested contracts can unlock two mispriced businesses.' },
  { ticker: 'AGYS', name: 'agilysys', side: 'short', date: 'dec 2025', venue: 'usit', target: '$57.97', file: '/pitches/agys.pdf', thesis: 'margin hopes ignore rising costs, product complaints and a slow marriott rollout.' },
  { ticker: 'DLO', name: 'dlocal', side: 'long', date: 'nov 2025', venue: 'texas capital collective', target: '$23.22', file: '/pitches/dlo.pdf', thesis: 'one api for local payments in 40+ emerging markets makes a sticky moat.' },
  { ticker: 'QVCGA', name: 'qvc group', side: 'short', date: 'oct 2025', venue: 'usit', target: 'bankruptcy', file: '/pitches/qvcga.pdf', featured: true, thesis: 'a debt exchange only buys time; the common equity is left worthless.' },
]

const wiki = (p) => `https://en.wikipedia.org/wiki/${p}`

export const interests = [
  { label: 'chai making', href: wiki('Masala_chai') },
  { label: 'calligraphy', href: wiki('Arabic_calligraphy') },
  { label: 'thrifting', href: wiki('Thrift_store') },
  { label: 'chess', href: wiki('Chess') },
  { label: 'guitar', href: wiki('Guitar') },
  { label: 'soccer', href: wiki('Association_football') },
  { label: 'volleyball', href: wiki('Volleyball') },
  { label: 'boxing', href: wiki('Boxing') },
  { label: 'running', href: wiki('Running') },
  { label: 'hiking', href: wiki('Hiking') },
  { label: 'vlogging', href: wiki('Vlog') },
  { label: 'ferrari f1', href: wiki('Scuderia_Ferrari') },
]

export const languages = [
  { label: 'urdu', href: wiki('Urdu') },
  { label: 'hindi', href: wiki('Hindi') },
  { label: 'punjabi', href: wiki('Punjabi_language') },
  { label: 'hindko', href: wiki('Hindko') },
  { label: 'arabic', href: wiki('Arabic') },
  { label: 'spanish', href: wiki('Spanish_language') },
]

export const sections = [
  { id: 'about', label: '~/about' },
  { id: 'work', label: '~/work' },
  { id: 'projects', label: '~/projects' },
  { id: 'writing', label: '~/writing' },
  { id: 'pitches', label: '~/pitches' },
  { id: 'life', label: '~/life' },
]
