import { contactEmail } from './contact'
import type { Content, Project, RepoProject, Site } from './types'

// Facts that do not change with the language: identity, contact details, image
// paths, links and technology names. Keeping them here means a changed cover or
// email address cannot drift between the English and French bundles.

const medium = 'https://medium.com/@anandhukrishna091'

export const siteFacts: Pick<
  Site,
  'name' | 'location' | 'timezone' | 'email' | 'cv' | 'socials' | 'medium'
> = {
  name: 'Anandhu Krishna',
  location: 'Paris, France',
  timezone: 'Europe/Paris',
  email: contactEmail,
  cv: '/Anandhu_Krishna_CV.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/anandhukrishna1998' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anandhu-krishna-84ba28b6/' },
    { label: 'Medium', href: medium },
  ],
  medium,
}

// The exact pixel ratios of the project assets. AutoImage reserves the frame
// with them, so the page never shifts and a cover is never cropped.
export const imageRatios = {
  cover: 1392 / 752,
  detail: 1184 / 880,
} as const

type ProjectFacts = Pick<Project, 'slug' | 'years' | 'cover' | 'details' | 'tint' | 'stack' | 'link' | 'size'>

export const projectAssets: Record<
  'computable-contracts' | 'mcp-rag-agent' | 'zero-shot-llms' | 'churn-engine',
  ProjectFacts
> = {
  'computable-contracts': {
    slug: 'computable-contracts',
    years: '2025',
    cover: '/images/project_contracts_graph.jpg',
    details: ['/images/project_contracts_detail_1.jpg', '/images/project_contracts_detail_2.jpg'],
    tint: '#e9e2d4',
    stack: ['GPT-4o', 'Neo4j', 'Kuzu Graph', 'Clean Architecture', 'Langfuse', 'Docker'],
    size: 'large',
  },
  'mcp-rag-agent': {
    slug: 'mcp-rag-agent',
    years: '2025 — 2026',
    cover: '/images/project_rag_mcp.jpg',
    details: ['/images/project_rag_mcp_detail_1.jpg', '/images/project_rag_mcp_detail_2.jpg'],
    tint: '#101b3a',
    stack: ['MCP Protocol', 'RAG', 'FastAPI', 'Vector DB', 'EU AI Act', 'Guardrails'],
    link: 'https://github.com/anandhukrishna1998/Llm_Projects/tree/main/chatbot',
    size: 'small',
  },
  'zero-shot-llms': {
    slug: 'zero-shot-llms',
    years: '2025',
    cover: '/images/project_zeroshot_nlp.jpg',
    details: ['/images/project_zeroshot_nlp_detail_1.jpg', '/images/project_zeroshot_nlp_detail_2.jpg'],
    tint: '#eee8da',
    stack: ['Transformers', 'PyTorch', 'Zero-Shot', 'Hugging Face', 'Fine-Tuning'],
    size: 'small',
  },
  'churn-engine': {
    slug: 'churn-engine',
    years: '2021 — 2023',
    cover: '/images/project_telecom_ai.jpg',
    details: ['/images/project_telecom_ai_detail_1.jpg', '/images/project_telecom_ai_detail_2.jpg'],
    tint: '#efe7d9',
    stack: ['XGBoost', 'Matrix Factorization', 'FP-Growth', 'Time Series', 'Big Data'],
    size: 'large',
  },
}

export type RepoSlug =
  | 'forge-squad'
  | 'exam-lines'
  | 'pulse-ring'
  | 'tip-and-stack'
  | 'cheri-malayalam'
  | 'career-scout'

// Public repositories, newest first. Facts only: the localized summaries live
// in en.ts/fr.ts, and the generated covers are concept art, not screenshots.
// The A artwork is the final direction for every project.
export const repoFacts: Array<Omit<RepoProject, 'summary'> & { slug: RepoSlug }> = [
  {
    slug: 'forge-squad',
    title: 'Forge Squad',
    cover: '/images/repos/forge-squad.jpg',
    tint: '#1b1916',
    stack: ['BMAD v6', 'Claude Code', 'Google Antigravity', 'Agent design'],
    updated: '2026-12-03',
    repository: 'https://github.com/anandhukrishna1998/Forge-Squad',
  },
  {
    slug: 'exam-lines',
    title: 'Exam Lines',
    cover: '/images/repos/exam-lines.jpg',
    tint: '#f1e4d2',
    stack: ['Vanilla JS', 'SVG', 'PWA', 'Gemini'],
    updated: '2026-11-17',
    repository: 'https://github.com/anandhukrishna1998/exam-lines',
    demo: 'https://anandhukrishna1998.github.io/exam-lines/',
  },
  {
    slug: 'pulse-ring',
    title: 'Pulse Ring',
    cover: '/images/repos/pulse-ring.jpg',
    tint: '#0e1014',
    stack: ['Canvas', 'Web Audio', 'PWA', 'Vanilla JS'],
    updated: '2026-11-17',
    repository: 'https://github.com/anandhukrishna1998/Pulse-Ring',
    demo: 'https://pulse-ring.anandhukrishna091.workers.dev/',
  },
  {
    slug: 'tip-and-stack',
    title: 'Tip & Stack',
    cover: '/images/repos/tip-and-stack.jpg',
    tint: '#e9e2d6',
    stack: ['TypeScript', 'Matter.js', 'Vite', 'Web Audio'],
    updated: '2026-11-17',
    repository: 'https://github.com/anandhukrishna1998/tip-and-stack',
    demo: 'https://anandhukrishna1998.github.io/tip-and-stack/',
  },
  {
    slug: 'cheri-malayalam',
    title: 'Chéri Malayalam',
    cover: '/images/repos/cheri-malayalam.jpg',
    tint: '#efe2d3',
    stack: ['TypeScript', 'PWA', 'Cloudflare', 'Gemini'],
    updated: '2026-11-15',
    repository: 'https://github.com/anandhukrishna1998/cheri-malayalam',
  },
  {
    slug: 'career-scout',
    title: 'CareerScout AI',
    cover: '/images/repos/career-scout.jpg',
    tint: '#eaf0e1',
    stack: ['Next.js 15', 'FastAPI', 'PostgreSQL', 'pgvector'],
    updated: '2026-11-14',
    repository: 'https://github.com/anandhukrishna1998/CareerScout-AI',
  },
]

export const writingLinks = {
  rerankersFr: {
    index: '03',
    href: 'https://medium.com/@anandhukrishna091/rerankers-in-french-vs-english-quality-self-hosting-and-how-to-choose-part-2-of-2-c9657dc97bc2',
  },
  rerankers2026: {
    index: '02',
    href: 'https://medium.com/@anandhukrishna091/the-best-rerankers-in-2026-paid-apis-vs-open-source-part-1-of-2-efec63f7108d',
  },
  llms13: {
    index: '01',
    href: 'https://medium.com/@anandhukrishna091/i-stress-tested-13-open-source-llms-on-a-single-cpu-and-a-single-gpu-676d575a8f35',
  },
} satisfies Record<string, Pick<Content['writing'][number], 'index' | 'href'>>
