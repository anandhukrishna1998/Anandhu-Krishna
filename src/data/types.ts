export interface Social {
  label: string
  href: string
}

export type ThemeTransitionId = 'circle' | 'wipe' | 'curtain' | 'slide' | 'blur' | 'flip'

export interface ThemeTransitionCopy {
  name: string
  description: string
}

export type IntroId = 'bloom' | 'curtain' | 'split' | 'lift' | 'type'

export interface IntroCopy {
  name: string
  description: string
  how: string
}

export type IntroNameId = 'held' | 'horizon' | 'emerge'

export interface IntroNameCopy {
  name: string
  description: string
}

export interface IntroLabCopy {
  eyebrow: string
  titleLines: [string, string]
  intro: string
  aside: string
  loading: string
  open: string
  play: string
  replay: string
  use: string
  inUse: string
  note: string
  reduced: string
  items: Record<IntroId, IntroCopy>
  exitsTitle: string
  namesTitleLines: [string, string]
  namesIntro: string
  namesAside: string
  useName: string
  nameInUse: string
  names: Record<IntroNameId, IntroNameCopy>
}

export interface Site {
  name: string
  location: string
  timezone: string
  email: string
  cv: string
  headline: string
  intro: string
  facts: string[]
  availability: string
  socials: Social[]
  medium: string
  marquee: string[]
}

export interface Project {
  slug: string
  title: string
  category: string
  context: string
  years: string
  cover: string
  details: string[]
  tint: string
  summary: string
  stack: string[]
  body: string[]
  link?: string
  size: 'large' | 'small'
}

export interface RepoProject {
  slug: string
  title: string
  summary: string
  stack: string[]
  cover: string
  tint: string
  updated: string
  repository: string
  demo?: string
}

export interface Role {
  company: string
  title: string
  location: string
  period: string
  focus: string
  points: string[]
}

export interface Education {
  degree: string
  school: string
  location: string
  period: string
  detail: string
}

export interface Capability {
  title: string
  items: string[]
}

export interface Note {
  index: string
  title: string
  blurb: string
  meta: string
  href: string
}

export interface Now {
  label: string
  pill: string
  href: string
  role: string
  body: string
}

export interface WhoamiLine {
  key: string
  value: string
}

export interface Copy {
  meta: {
    title: string
    description: string
  }
  common: {
    back: string
    education: string
  }
  nav: {
    work: string
    experience: string
    about: string
    contact: string
    switchTo: string
    light: string
    dark: string
  }
  transitions: {
    eyebrow: string
    titleLines: [string, string]
    intro: string
    current: string
    live: string
    liveIntro: string
    toDark: string
    toLight: string
    use: string
    inUse: string
    reduced: string
    note: string
    items: Record<ThemeTransitionId, ThemeTransitionCopy>
  }
  intro: IntroLabCopy
  home: {
    selectedWork: string
    workIntro: string
    openSource: string
    openSourceIntro: string
    openSourcePageIntro: string
    openSourceCount: (count: number) => string
    openSourceLink: string
    viewAllOpenSource: (count: number) => string
    liveDemo: string
    updated: string
    experienceHeading: string
    projectCount: (count: number) => string
    downloadCv: string
    introStudies: string
    aboutLines: [string, string, string]
    aboutBody: string[]
    moreAbout: string
    capabilities: string
    capabilitiesIntro: string
    notebook: string
    notebookIntro: string
    readMedium: string
    viewProject: string
  }
  work: {
    allWork: string
    viewRepository: string
    wantWalkthrough: string
    askMe: (title: string) => string
    nextProject: string
    category: string
    context: string
    years: string
    stack: string
  }
  about: {
    titleLines: [string, string]
    intro: string
    paragraphs: string[]
    experience: string
    whoami: string
  }
  footer: {
    headingLines: [string, string]
    headingAccent: string
    thankYou: string
    sent: (email: string) => string
    name: string
    email: string
    message: string
    messagePlaceholder: string
    send: string
    sending: string
    noTracking: string
    error: string
    invalidName: string
    invalidEmail: string
    invalidMessage: string
  }
}

export interface Content {
  site: Site
  projects: Project[]
  openSource: RepoProject[]
  experience: Role[]
  education: Education
  capabilities: Capability[]
  writing: Note[]
  now: Now
  stats: Array<[string, string]>
  whoami: WhoamiLine[]
  copy: Copy
}
