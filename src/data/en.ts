import { validationMessages } from './contact'
import { projectAssets, repoFacts, siteFacts, writingLinks, type RepoSlug } from './shared'
import type { Content } from './types'

// The English prose. The French translation is next to it in fr.ts; both files
// implement the same Content type, so a missing string is a compile error rather
// than a blank label. Facts that do not change with the language — identity,
// socials, project images, links and stacks — live once in shared.ts.
//
// The copy comes from his own portfolio project, Anandhu-Krishna: the hero copy,
// every role and its highlights, four selected case studies, six recent public
// repositories, the skill groups, the links and the CV PDF. Nothing here is
// invented.
//
// Images in public/images: his portrait, the four selected paper-media covers
// (risograph paperwork, blueprint, plotter study, cut-paper data) and two 4:3
// detail shots per case study. public/images/repos holds the selected generated
// concept cover for each public repository.

const site: Content['site'] = {
  ...siteFacts,
  headline: 'AI Engineer & Data Scientist',
  intro:
    'I build production AI at Hubicus (Ipsos BVA): sovereign LLM inference with vLLM and llama.cpp. At AXA, I turned insurance contracts into computable knowledge graphs with multimodal models.',
  facts: ['LLMs & agentic AI', 'vLLM · llama.cpp · GCP', 'Agentic RAG · Neo4j', 'Paris, France'],
  availability:
    'Open to high-impact AI Engineering opportunities, agentic architecture research, and technical consultancy in Paris and globally.',
  marquee: ['LLMs & agentic AI', 'vLLM · llama.cpp', 'Agentic RAG', 'Knowledge graphs', 'MLOps', 'GCP Vertex AI'],
}

const projects: Content['projects'] = [
  {
    ...projectAssets['computable-contracts'],
    title: 'Computable Contracts via Multimodal LLMs & Graphs',
    category: 'Enterprise AI',
    context: 'AXA Group Operations',
    summary: 'Turning insurance contracts into computable knowledge graphs with multimodal LLMs.',
    body: [
      'The production entry module for AXA’s Computable Contracts platform: contracts go in as documents and come out as structured semantic graphs.',
      'It began with a benchmark of 25+ document-parsing architectures. Multimodal GPT-4o won, scored with custom NID and TEDS metrics, and obligations and entities are modeled in Kuzu and Neo4j for fast multi-hop queries.',
      'Langfuse traces every LLM call — tokens, cost, latency — inside Dockerized CI/CD, and Clean Architecture keeps the parsers swappable.',
    ],
  },
  {
    ...projectAssets['mcp-rag-agent'],
    title: 'MCP Server & RAG Knowledge Agent',
    category: 'Autonomous agents',
    context: 'Hubicus (Ipsos BVA)',
    summary: 'An MCP server and retrieval agent that answer questions from enterprise knowledge.',
    body: [
      'An enterprise Model Context Protocol (MCP) server that exposes the SaaS platform’s endpoints, plus an autonomous RAG agent that retrieves and answers from internal knowledge.',
      'Prompt-injection guardrails, PII redaction and audit telemetry keep it inside the EU AI Act, with FastAPI and a vector store underneath.',
    ],
  },
  {
    ...projectAssets['zero-shot-llms'],
    title: 'Enhancing Zero-Shot Capabilities in Large Language Models',
    category: 'Deep learning',
    context: 'Research',
    summary: 'What actually moves zero-shot generalization in large language models.',
    body: [
      'An experimental study of what moves zero-shot generalization: prompt heuristics, parameter-efficient fine-tuning (PEFT) and attention representations.',
      'Evaluated across domain-specific NLP benchmarks with PyTorch, Transformers and Hugging Face.',
    ],
  },
  {
    ...projectAssets['churn-engine'],
    title: 'Predictive Churn & Upsell Recommendation Engine',
    category: 'Big data',
    context: '6D Technologies',
    summary: 'Predictive churn and upsell for millions of telecom subscribers.',
    body: [
      'A telecom machine-learning pipeline that cut churn by 15% and lifted engagement by 25% for international carriers.',
      'Matrix factorization and FP-Growth/Apriori for market baskets, plus XGBoost time-series models predicting next-purchase intervals at 62% accuracy across millions of records.',
    ],
  },
]

const repoSummaries: Record<RepoSlug, string> = {
  'forge-squad':
    'A BMAD v6 community module that assembles a specialist agent squad for Claude Code and Google Antigravity. Spec-led and still in design.',
  'exam-lines':
    'Transit-map certification practice for Google Cloud PMLE and AWS SAA-C03: 300 scenario questions, timed simulations and an offline-first PWA.',
  'pulse-ring':
    'A zero-dependency orbital timing game on Canvas and Web Audio, with a deterministic daily challenge and frame-rate-independent play.',
  'tip-and-stack':
    'A tactile rigid-body stacking puzzle: drop Scandinavian blocks onto a fulcrum beam and survive the stability hold. TypeScript, Matter.js, procedural audio.',
  'cheri-malayalam':
    'An offline-first PWA that teaches spoken Kerala Malayalam to French speakers, with 104 path steps, 872 dictionary words and more than 2,300 recorded phrases.',
  'career-scout':
    'A job-intelligence SaaS monorepo: Next.js 15, FastAPI, PostgreSQL with pgvector, async scrapers and a provider-agnostic LLM layer.',
}

const openSource: Content['openSource'] = repoFacts.map((repo) => ({
  ...repo,
  summary: repoSummaries[repo.slug],
}))

const experience: Content['experience'] = [
  {
    company: 'Hubicus (Ipsos BVA)',
    title: 'AI Engineer',
    location: 'Paris, France',
    period: '06/2026 — Present',
    focus: 'Sovereign inference with vLLM and llama.cpp, and open-weight models on Vertex AI.',
    points: [
      'Local Model Deployment & Serving: architecting sovereign on-premise and private cloud inference engines using vLLM and llama.cpp with AWQ and GGUF quantization for ultra-low latency and maximum token throughput.',
      'GCP Model Garden & Vertex AI: deploying, fine-tuning, and benchmarking foundational open-weight models via Google Cloud Platform Model Garden to power high-scale enterprise workflows.',
      'Inference Optimization & Latency Reduction: implementing continuous batching, PagedAttention, KV cache management, and speculative decoding to slash compute costs and deliver sub-second TTFT SLAs.',
      'Production Sovereign AI Workflows: delivering enterprise-grade LLM runtimes integrated into customer intelligence products with zero data leakage, audit logging, and EU AI Act compliance.',
    ],
  },
  {
    company: 'Hubicus (Ipsos BVA, Customer Insights)',
    title: 'AI Engineer Intern',
    location: 'Paris, France',
    period: '11/2025 — 04/2026',
    focus: 'Multimodal evaluation, an LLM-agnostic architecture and an MCP + RAG assistant.',
    points: [
      'AI Services Integration: integrated multimodal AI evaluations across customer channels (chat, email, audio) into the flagship quality monitoring SaaS platform.',
      'LLM-Agnostic Architecture: decoupled vendor locks to allow dynamic model routing across Mistral, OpenAI, and Gemini models.',
      'EU AI Act & Security: implemented PII redaction pipelines, audit telemetry, and prompt-injection guardrails complying with the European AI Act.',
      'MCP Server & RAG Agent: developed a Model Context Protocol server exposing platform APIs and an internal knowledge retrieval agent.',
    ],
  },
  {
    company: 'AXA Group Operations',
    title: 'AI/ML Engineer Intern',
    location: 'Paris, France',
    period: '03/2025 — 09/2025',
    focus: 'Computable contracts: multimodal parsing, graph intelligence and LLM observability.',
    points: [
      'Computable Contracts Engine: built the core ingestion entry point parsing intricate insurance contracts into structured semantic graphs.',
      '25+ Parser Benchmark & GPT-4o: benchmarked over 25 document parsing architectures; adopted multimodal GPT-4o with custom scoring (NID, TEDS).',
      'Graph Intelligence: modeled contractual obligations and entities using Kuzu and Neo4j graph databases for high-speed multi-hop queries.',
      'Production Observability: introduced Langfuse for tracing LLM execution, token economics, and latency in Dockerized CI/CD workflows.',
    ],
  },
  {
    company: '6D Technologies',
    title: 'Data Scientist',
    location: 'Bangalore, India',
    period: '02/2021 — 08/2023',
    focus: 'Churn, upsell and forecasting models for international telecom carriers.',
    points: [
      'Customer Churn Reduction: engineered predictive retention pipeline reducing customer turnover by 15% for international telecom carriers.',
      'Upsell & Cross-Sell Systems: raised customer engagement by 25% through market-basket analysis (Apriori, FP-Growth, Matrix Factorization).',
      'Forecasting & Similarity: built XGBoost time-series pipeline predicting next-purchase intervals with 62% accuracy across millions of records.',
    ],
  },
]

const education = {
  degree: 'MSc Computer Science — Data Science & Analysis',
  school: 'EPITA — School of Engineering and Computer Science',
  location: 'Paris, France · Bac +5',
  period: '2023 — 2025',
  detail:
    'Deep theoretical and applied curriculum encompassing neural network architectures, distributed data engineering, cloud platforms, and statistical modeling.',
}

const capabilities: Content['capabilities'] = [
  {
    title: 'LLMs & deep learning',
    items: [
      'LLMs',
      'vLLM',
      'llama.cpp',
      'Gemini',
      'Mistral',
      'GPT-4o',
      'Prompt Engineering',
      'MCP Protocol',
      'Hugging Face',
      'Transformers',
      'PyTorch',
      'Langfuse',
      'RAG',
    ],
  },
  {
    title: 'MLOps & engineering',
    items: ['Local Model Deployment', 'Docker', 'FastAPI', 'Git', 'CI/CD', 'Airflow', 'Streamlit', 'Clean Architecture', 'Poetry', 'Linux', 'RabbitMQ'],
  },
  {
    title: 'Graphs & data',
    items: ['Neo4j', 'Kuzu', 'Pandas', 'NumPy', 'SciPy', 'Dask', 'SQL', 'BigQuery'],
  },
  {
    title: 'Cloud & infrastructure',
    items: ['GCP Model Garden', 'Vertex AI', 'Google Cloud (GCP)', 'AWS Cloud Practitioner', 'Microsoft Azure (AZ-900)', 'Firestore'],
  },
]

const writing: Content['writing'] = [
  {
    ...writingLinks.rerankersFr,
    title: 'Rerankers in French vs English',
    blurb: 'Quality, self-hosting and how to choose — most rerankers are built and benchmarked in English.',
    meta: 'Nov 2026',
  },
  {
    ...writingLinks.rerankers2026,
    title: 'The best rerankers in 2026',
    blurb: 'Twenty-plus rerankers, one question: which one should you actually use?',
    meta: 'Oct 2026',
  },
  {
    ...writingLinks.llms13,
    title: 'I stress-tested 13 open-source LLMs',
    blurb: 'A single CPU, a single GPU, quantized models and what actually fits where.',
    meta: 'Aug 2026',
  },
]

// The current role is read from the top of the timeline, so there is one place
// to change it.
const current = experience[0]

const now = {
  label: 'Now',
  pill: 'Currently',
  href: '/#experience',
  role: `${current.title} at ${current.company}`,
  body: 'Sovereign inference engines with vLLM and llama.cpp, open-weight models on Vertex AI, and enterprise LLM runtimes with zero data leakage and EU AI Act compliance.',
}

const stats: Content['stats'] = [
  ['2021', 'shipping ML since'],
  [String(experience.length), 'AI roles, two countries'],
  ['MSc', 'EPITA Paris'],
]

const whoami: Content['whoami'] = [
  { key: 'role', value: "'AI engineer'" },
  { key: 'builds', value: "['LLM runtimes', 'RAG agents', 'knowledge graphs']" },
  { key: 'stack', value: "['vLLM', 'llama.cpp', 'Vertex AI', 'PyTorch']" },
  { key: 'based', value: "'Paris, France'" },
  { key: 'status', value: "'shipping sovereign inference'" },
]

const copy: Content['copy'] = {
  meta: {
    title: 'Anandhu Krishna — AI Engineer & Data Scientist',
    description:
      'Portfolio of Anandhu Krishna — AI engineer in Paris. Sovereign LLM inference at Hubicus (Ipsos BVA); computable insurance-contract knowledge graphs at AXA.',
  },
  common: {
    back: 'Back home',
    education: 'Education',
  },
  nav: {
    work: 'Work',
    experience: 'Experience',
    about: 'About',
    contact: 'Contact',
    switchTo: 'Switch to French',
    light: 'Switch to light mode',
    dark: 'Switch to dark mode',
  },
  transitions: {
    eyebrow: 'Motion studies',
    titleLines: ['Six ways to', 'change the light.'],
    intro:
      'A small lab for the passage between paper and ink. Each card plays a real transition in miniature; try both directions, then make it the site-wide transition.',
    current: 'Site transition',
    live: 'Try it on the whole page',
    liveIntro:
      'Your choice applies to the sun/moon button in the header. Try the current transition in either direction here.',
    toDark: 'To dark',
    toLight: 'To light',
    use: 'Use this transition',
    inUse: 'In use',
    reduced: 'With “reduce motion” on, the theme changes instantly; the previews stay usable.',
    note: 'All six effects use the native View Transitions API, with direction-aware clip paths, transforms and filters. Browsers without it switch instantly. The miniature stages mirror the same traces at card scale.',
    items: {
      circle: {
        name: 'Circular reveal',
        description: 'The new theme grows out of the toggle, like an ink drop spreading across paper.',
      },
      wipe: {
        name: 'Vertical wipe',
        description: 'Dark rises from the bottom; light returns from the top in one vertical gesture.',
      },
      curtain: {
        name: 'Curtain',
        description: 'The theme parts from the centre — vertically into dark, horizontally back into light.',
      },
      slide: {
        name: 'Diagonal push',
        description: 'Dark slides in from the bottom-right; light pushes back toward the top-left.',
      },
      blur: {
        name: 'Blur dissolve',
        description: 'The new page resolves from a soft blur, like a print finding its focus.',
      },
      flip: {
        name: '3D flip',
        description: 'A card turns on the Z axis: dark from the right, light from the left.',
      },
    },
  },
  intro: {
    eyebrow: 'The loading page',
    titleLines: ['Five ways in.', 'One name.'],
    intro:
      'The loading page is the skydive photograph, his name fitted to 60% of the screen in white poster type behind the tandem pair, and a count from 1 to 100. What leaves is the photograph — never a black sheet. Five exits and three name placements are studied here; play one, then make it the site’s loading page.',
    aside: 'Intro study',
    loading: 'Loading',
    open: 'See it full size',
    play: 'Play the intro',
    replay: 'Play again',
    use: 'Use this intro',
    inUse: 'In use',
    note: 'The intro runs on every page load: it is the first thing a visitor sees, and an in-app navigation opens straight onto the page. The count always runs 1–100 first, so every study is the same loading page with a different exit or name placement. The cards replay the plate, the pair, the type and the exit at card scale.',
    reduced: 'With “reduce motion” on, the intro is skipped and the page opens instantly.',
    items: {
      bloom: {
        name: 'Bloom',
        description:
          'The photograph breathes up and dissolves; the name pulls a hair toward the camera and is gone. Nothing slides.',
        how: 'The plate scales 1 → 1.05 as it fades, the name scales and fades a beat behind it, and the page is already settled underneath. Two opacity layers do the work; no clip path is involved.',
      },
      curtain: {
        name: 'Curtain',
        description:
          'The photograph parts along the middle line of the name: the upper half rises, the lower half falls, and the page is already between them.',
        how: 'Two clipped copies of the full plate carry the top and bottom halves of the same name, so the letters split exactly on the seam. Each half then travels a full height apart.',
      },
      split: {
        name: 'Split',
        description:
          'The same idea turned ninety degrees: the letters divide on the centre line, so the name itself pulls the page open.',
        how: 'Two panels hold the left and right halves of the plate and of the name, then slide a full width apart. The seam runs through the middle of the letters, not beside them.',
      },
      lift: {
        name: 'Lift',
        description:
          'The whole plate — photograph, name and count — is lifted like a finished print, revealing the page in one uninterrupted move.',
        how: 'The photograph, the name and the chrome are three layers sharing one translation and one easing, so they stay glued to each other as they leave the top of the screen.',
      },
      type: {
        name: 'Type',
        description:
          'The name leads: its two lines separate, one up and one down, and the photograph goes with them.',
        how: 'The lines move apart first, each fading as it leaves; the photograph holds its place for two thirds of the exit and only then dissolves, so the page arrives through the letters.',
      },
    },
    exitsTitle: 'The exit.',
    namesTitleLines: ['The name behind', 'the pair.'],
    namesIntro:
      'The pair is cut out of the photograph, so the name sits behind them: the letters come out from under their bodies instead of being pasted over the photo. Three placements — held, horizon, emerge — each played with the exit you chose.',
    namesAside: 'Name study',
    useName: 'Use this name',
    nameInUse: 'Name in use',
    names: {
      held: {
        name: 'Held',
        description:
          'The name centred behind the pair at 60% of the screen: they cover its middle and the letters emerge around their bodies.',
      },
      horizon: {
        name: 'Horizon',
        description:
          'The name low, sitting on the valley line like a poster on the landscape.',
      },
      emerge: {
        name: 'Emerge',
        description:
          'The name starts hidden behind the pair and opens out around them while the count runs, as if the letters come from behind their bodies.',
      },
    },
  },
  home: {
    selectedWork: 'Selected work.',
    workIntro: 'Selected projects from enterprise AI, research and big data — with repositories where they’re public.',
    openSource: 'Open source.',
    openSourceIntro: 'Public builds, newest first: small tools, games and agent experiments. Each one links to its repository or live demo.',
    openSourcePageIntro:
      'All public builds in one place, newest first. Each card links to its repository; live demos are labelled.',
    openSourceCount: (count) => `${count} public repositories`,
    openSourceLink: 'Open source',
    viewAllOpenSource: (count) => `See all ${count} public projects`,
    liveDemo: 'Live demo',
    updated: 'Updated',
    experienceHeading: 'Experience.',
    projectCount: (count) => `${count} projects, 2021 to now`,
    downloadCv: 'Download CV',
    introStudies: 'Eight intro studies',
    aboutLines: ['From research', 'prototype to', 'production'],
    aboutBody: [
      'I’m an AI engineer working at the intersection of large language models, autonomous agentic workflows and scalable machine learning. Master’s from EPITA Paris; designing and operating production AI at Hubicus (Ipsos BVA), AXA Group Operations and 6D Technologies.',
      'Based in Paris, France, working in English, French and Malayalam.',
    ],
    moreAbout: 'More about me',
    capabilities: 'Capabilities.',
    capabilitiesIntro: 'The stack I actually work in, from serving to graphs.',
    notebook: 'The notebook.',
    notebookIntro: 'Notes on LLMs, retrieval and what survives contact with production.',
    readMedium: 'Read everything on Medium',
    viewProject: 'View project',
  },
  work: {
    allWork: 'All work',
    viewRepository: 'View repository',
    wantWalkthrough: 'Want the walkthrough?',
    askMe: (title) => `Ask me about ${title}`,
    nextProject: 'Next project',
    category: 'Category',
    context: 'Context',
    years: 'Years',
    stack: 'Stack',
  },
  about: {
    titleLines: ['Curating knowledge.', 'Zero syntax errors.'],
    intro:
      'I’m an AI engineer on a mission to explore the world and tick off a carefully curated bucket list — executing goals without hitting any syntax errors.',
    paragraphs: [
      'I did my Master’s at EPITA Paris in Computer Science (Data Science & Analysis), with hands-on experience designing and operating production AI systems at Hubicus (IPSOS), AXA Group Operations and 6D Technologies.',
      'I’m based in Paris, France, and I work in English, French and Malayalam. Most of what I build lives inside products rather than on a demo page, so the projects here are a selection rather than everything I’ve built.',
    ],
    experience: 'Experience',
    whoami: 'whoami',
  },
  footer: {
    headingLines: ['Let’s build', 'intelligent'],
    headingAccent: 'realities',
    thankYou: 'Thank you',
    sent: (email) => `Message sent. I’ll reply from ${email}.`,
    name: 'Your name',
    email: 'Email',
    message: 'Message',
    messagePlaceholder: 'What are you building?',
    send: 'Send',
    sending: 'Sending…',
    noTracking: 'No list, no tracking.',
    error: 'Could not send the message. Try again.',
    invalidName: validationMessages.en.name,
    invalidEmail: validationMessages.en.email,
    invalidMessage: validationMessages.en.message,
  },
}

export const content: Content = {
  site,
  projects,
  openSource,
  experience,
  education,
  capabilities,
  writing,
  now,
  stats,
  whoami,
  copy,
}
