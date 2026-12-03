// Everything about Anandhu lives here. The pages read from this file.
//
// The copy is his, taken from anandhukrishna.com. The selected work is
// deliberately thin: most of it is under agreement or unfinished, so each case
// study says so and offers access by request. Images in public/images are
// placeholders — swap them for real shots when you have them.

export const site = {
  name: 'Anandhu Krishna',
  role: 'Design engineer',
  location: 'India',
  timezone: 'Asia/Kolkata',
  email: 'ak@anandhukrishna.com',
  available: true,
  availableNote: 'Open to the right project, and to founders',
  currently: { label: 'Currently building', title: 'Atlas', slug: 'atlas' },
  headline: 'I design it, then I build it.',
  intro:
    'I’m Anandhu — a design engineer. A designer who ships. I take products from an empty file to production: the interface, the system underneath, and the code that holds it together. I also back a few early-stage teams worth backing.',
  facts: ['~10 yrs design', 'ships production code', 'angel investor', 'based in India'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/getferel' },
    { label: 'Email', href: 'mailto:ak@anandhukrishna.com' },
  ],
  marquee: ['Design engineering', 'Product design', 'Design systems', 'Front-end', 'AI products', 'Angel investing'],
  investing: {
    headline: 'I back founders.',
    body: 'Small cheques, early, before the story is obvious. I’m not a fund and I’m in no hurry — I look for people building something I wish already existed. If that’s you, write to me.',
  },
}

export interface Project {
  slug: string
  title: string
  category: string
  context: string
  years: string
  cover: string
  tint: string
  summary: string
  status: 'In progress' | 'Restricted'
  role: string[]
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'atlas',
    title: 'Atlas',
    category: 'AI product',
    context: 'Founder',
    years: 'Now',
    cover: '/images/nocturne.jpg',
    tint: '#ded9e8',
    summary: 'An AI product I’m building right now. The big one.',
    status: 'In progress',
    role: ['Product', 'Design + build'],
    body: [
      'Atlas is what I’m building now: the product I wanted to exist and couldn’t find, so I started it. It’s the first thing in a decade of client work that is entirely mine.',
      'It’s early, and it isn’t public yet. The interface, the system underneath, and the model plumbing sit in the same pair of hands — which is the whole point of how I work.',
      'If you want to see it before it ships, ask. I would rather show it in person than describe it badly here.',
    ],
    size: 'large',
  },
  {
    slug: 'field',
    title: 'Field',
    category: 'Tools',
    context: 'Self-initiated',
    years: '2025 — now',
    cover: '/images/meridian.jpg',
    tint: '#dbe0f5',
    summary: 'A tool I built for myself that outgrew its purpose.',
    status: 'Restricted',
    role: ['Design + build'],
    body: [
      'Field started as a private thing: one screen, one job, no settings to speak of. I built it because I wanted it, which is the only reliable way I know to make a tool that isn’t annoying.',
      'It outgrew the purpose I built it for, which is the nicest thing a side project can do to you. It is still mine, and still unfinished.',
      'Access by request.',
    ],
    size: 'small',
  },
  {
    slug: 'client-work',
    title: 'Client work',
    category: 'Product systems',
    context: 'Clients',
    years: '2017 — now',
    cover: '/images/kite.jpg',
    tint: '#d9e6dc',
    summary: 'Product and design work, 2017 to now. Most of it under agreement.',
    status: 'Restricted',
    role: ['Product', 'Design systems'],
    body: [
      'Close to a decade of product work for other people: interfaces, design systems, and the front-end that ships them. It is one entry here instead of twenty because most of it is under agreement.',
      'The pattern is the same every time. Somebody has to care about the last pixel and the first impression at once, and it is rarely the same person on the org chart — so it became my job.',
      'Access by request. If we have worked together, you already know what it looks like.',
    ],
    size: 'small',
  },
  {
    slug: 'experiments',
    title: 'Experiments',
    category: 'Open source',
    context: 'Side projects',
    years: 'Ongoing',
    cover: '/images/aurora.jpg',
    tint: '#efe4d8',
    summary: 'Side projects and small things I build to think.',
    status: 'Restricted',
    role: ['Play', 'Open source'],
    body: [
      'Small things, built fast, mostly to answer a question I could not answer by reading. Sometimes they turn into tools. Usually they turn into a paragraph I use later.',
      'A few are open source. The rest are half-finished, which is the honest state of most experiments.',
      'Ask for a walkthrough and I will show you the interesting ones.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Design engineering',
    body: 'The interface and the code that ships it, in one pair of hands. Nothing is lost in the handover between the file and production, because there is no handover.',
  },
  {
    title: 'Product design',
    body: 'From an empty file to launch: research, flows, interface, and the small decisions nobody notices until they are wrong.',
  },
  {
    title: 'Design systems',
    body: 'The system underneath the screens — tokens, components and the rules that keep a product coherent after I have gone.',
  },
  {
    title: 'AI products',
    body: 'What I am building now: interfaces for models and agents, the tools around them, and the parts that have to feel obvious.',
  },
]

// Notes to self: the three lines that hold the work together. These rotate in
// the dark panel on the home page, in his own voice rather than as quotes.
export const notes = [
  { label: 'on taste', quote: 'I care more about how a thing feels than what it’s built with.' },
  {
    label: 'on the work',
    quote: 'I’m a designer first. I learned to build because I didn’t want to hand my work to someone else and hope it survived the trip.',
  },
  {
    label: 'on investing',
    quote: 'I’m not a fund and I’m in no hurry. I look for people building something I wish already existed.',
  },
]

// The notebook links to the live notes until they are rebuilt inside this site.
export const writing = [
  {
    index: '03',
    title: 'When systems beat snapshots',
    blurb: 'Why the repeatable outlasts the clever one-off.',
    meta: 'Mar 2026 · 4 min',
    href: 'https://anandhukrishna.com/notes/when-systems-beat-snapshots.html',
  },
  {
    index: '02',
    title: 'Small experiments, clear answers',
    blurb: 'Learning fast without burning the runway.',
    meta: 'Mar 2026 · 4 min',
    href: 'https://anandhukrishna.com/notes/small-experiments.html',
  },
  {
    index: '01',
    title: 'A short playbook for sprints that deliver',
    blurb: 'The checklist I actually use.',
    meta: 'Mar 2026 · 5 min',
    href: 'https://anandhukrishna.com/notes/design-sprints-playbook.html',
  },
]

export const trajectory = [
  { period: 'Now', title: 'Founder, Atlas', detail: 'An AI product in the making. The big one' },
  { period: '2017 to now', title: 'Client work', detail: 'Product and design work, most of it under agreement' },
  { period: 'Ongoing', title: 'Angel investing', detail: 'Small cheques, early, before the story is obvious' },
]

export const stats = [
  ['~10', 'years designing'],
  ['2017', 'client work since'],
  ['2', 'products of my own'],
]

export const whoami = [
  { key: 'role', value: "'design engineer'" },
  { key: 'builds', value: "['interfaces', 'systems', 'products']" },
  { key: 'invests', value: 'true', note: '// early, small cheques' },
  { key: 'based', value: "'India'" },
  { key: 'status', value: "'shipping Atlas'" },
  { key: 'reach', value: "'ak@anandhukrishna.com'" },
]
