// Everything about Anandhu lives here. The pages read from this file.
//
// Where the copy comes from: the name, hero line, intro, facts, selected work
// one-liners, notebook entries and investing paragraph are his, taken from
// anandhukrishna.com. The service blurbs and the access note are written for
// this build — read them once against your own words before publishing.
//
// The selected work is deliberately thin. Most of it is under agreement or
// unfinished, so each entry carries its public one-liner and the site offers
// access by request instead of inventing a case study.
//
// Images in public/images are placeholders; swap them for real shots.

export const site = {
  name: 'Anandhu Krishna',
  location: 'India',
  timezone: 'Asia/Kolkata',
  email: 'ak@anandhukrishna.com',
  currently: { label: 'Currently building', title: 'Atlas', slug: 'atlas' },
  headline: 'I design it, then I build it.',
  intro:
    'I’m Anandhu — a design engineer. A designer who ships. I take products from an empty file to production: the interface, the system underneath, and the code that holds it together. I also back a few early-stage teams worth backing.',
  facts: ['~10 yrs design', 'ships production code', 'angel investor', 'based in India'],
  // His site leaves X and LinkedIn as empty links; these are the ones that go somewhere.
  socials: [
    { label: 'GitHub', href: 'https://github.com/getferel' },
    { label: 'Email', href: 'mailto:ak@anandhukrishna.com' },
  ],
  marquee: ['Design engineering', 'Product design', 'Design systems', 'Front-end', 'AI products', 'Angel investing'],
  investing: {
    headline: 'I back founders.',
    body: 'Small cheques, early, before the story is obvious. I’m not a fund and I’m in no hurry — I look for people building something I wish already existed. If that’s you, write to me.',
  },
  accessNote: 'Most of this isn’t public — under agreement, unfinished, or better shown in person.',
  accessDetail:
    'What is public is a cover and a crop of it. The files, the decisions and the working product I show in person or under agreement.',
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
    size: 'large',
  },
  {
    slug: 'field',
    title: 'Field',
    category: 'Tools',
    context: 'Self-initiated',
    years: 'Ongoing',
    cover: '/images/meridian.jpg',
    tint: '#dbe0f5',
    summary: 'A tool I built for myself that outgrew its purpose.',
    status: 'Restricted',
    role: ['Design + build'],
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
    role: ['Open source', 'Play'],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Design engineering',
    body: 'The interface, the system underneath, and the code that holds it together. One pair of hands, from an empty file to production.',
  },
  {
    title: 'Product design',
    body: 'Close to a decade designing products for other people: flows, interface, and the decisions nobody notices until they are wrong.',
  },
  {
    title: 'Design systems',
    body: 'The system beneath the screens, built so a product stays coherent as it grows.',
  },
  {
    title: 'AI products',
    body: 'What I am building now: Atlas, an AI product of my own.',
  },
]

// Notes to self: three lines of his that hold the work together. These rotate
// in the dark panel on the home page, in his own voice rather than as quotes
// from clients.
export const notes = [
  { label: 'on taste', quote: 'I care more about how a thing feels than what it’s built with.' },
  { label: 'on impatience', quote: 'The engineering came later, out of impatience, and it stuck.' },
  { label: 'on the details', quote: 'The small decisions nobody notices until they’re wrong.' },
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
