// Everything about Anandhu lives here. The pages read from this file.
//
// The content comes from anandhukrishna.dev (his AI-engineering portfolio):
// the hero copy, the roles and their highlights, the four projects, the skill
// groups, the languages and the links. Nothing here is invented; when a fact
// changes, change it here and every page follows.
//
// Images in public/images are placeholders — swap them for real shots.

export const site = {
  name: 'Anandhu Krishna',
  city: 'Paris',
  location: 'Paris, France',
  timezone: 'Europe/Paris',
  email: 'anandhukrishna091@gmail.com',
  phone: '+33 07 80 86 43 13',
  phoneHref: 'tel:+330780864313',
  cv: 'https://anandhukrishna.dev/assets/Anandhu_Krishna_CV.pdf',
  headline: 'AI Engineer & Data Scientist',
  intro:
    'I architect intelligent systems at the intersection of large language models, autonomous agentic workflows and scalable machine learning — turning research prototypes into high-performance, enterprise-grade production.',
  facts: ['LLMs & agentic AI', 'vLLM · llama.cpp', 'GCP Vertex AI', 'Paris, France'],
  currently: { label: 'Currently', title: 'AI Engineer at Hubicus (Ipsos BVA)', href: '/#experience' },
  availability:
    'Open to high-impact AI engineering, agentic architecture research and technical consultancy — in Paris and globally.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/anandhukrishna1998' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anandhu-krishna-84ba28b6/' },
    { label: 'Medium', href: 'https://medium.com/@anandhukrishna091' },
    { label: 'X', href: 'https://twitter.com/Anandhu96941332' },
    { label: 'Email', href: 'mailto:anandhukrishna091@gmail.com' },
  ],
  marquee: ['LLMs & agentic AI', 'vLLM · llama.cpp', 'Agentic RAG', 'Knowledge graphs', 'MLOps', 'GCP Vertex AI'],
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
  stack: string[]
  body: string[]
  link?: string
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'computable-contracts',
    title: 'Computable contracts',
    category: 'Enterprise AI',
    context: 'AXA Group Operations',
    years: '2025',
    cover: '/images/fold.jpg',
    tint: '#e8e2d6',
    summary: 'Turning insurance contracts into computable knowledge graphs with multimodal LLMs.',
    stack: ['GPT-4o', 'Neo4j', 'Kuzu', 'Langfuse', 'Docker', 'Clean Architecture'],
    body: [
      'The production entry module for AXA’s Computable Contracts platform: contracts go in as documents and come out as structured semantic graphs.',
      'It began with a benchmark of 25+ document-parsing architectures. Multimodal GPT-4o won, scored with custom NID and TEDS metrics, and obligations and entities are modelled in Kuzu and Neo4j for fast multi-hop queries.',
      'Langfuse traces every LLM call — tokens, cost, latency — inside Dockerised CI/CD, and Clean Architecture keeps the parsers swappable.',
    ],
    link: 'https://github.com/anandhukrishna1998/insurance_contracts_llm',
    size: 'large',
  },
  {
    slug: 'mcp-rag-agent',
    title: 'MCP server & RAG agent',
    category: 'Agentic AI',
    context: 'Hubicus (Ipsos BVA)',
    years: '2026',
    cover: '/images/meridian.jpg',
    tint: '#dbe0f5',
    summary: 'An MCP server and retrieval agent that answer questions from enterprise knowledge.',
    stack: ['MCP', 'RAG', 'FastAPI', 'Vector DB', 'Guardrails', 'EU AI Act'],
    body: [
      'An enterprise Model Context Protocol server that exposes the SaaS platform’s endpoints, plus an autonomous RAG agent that retrieves and answers from internal knowledge.',
      'Prompt-injection guardrails, PII redaction and audit telemetry keep it inside GDPR and the EU AI Act, with FastAPI and a vector store underneath.',
    ],
    link: 'https://github.com/anandhukrishna1998/Llm_Projects/tree/main/chatbot',
    size: 'small',
  },
  {
    slug: 'zero-shot-llms',
    title: 'Zero-shot LLMs',
    category: 'Research',
    context: 'EPITA · Deep learning',
    years: '2025',
    cover: '/images/nocturne.jpg',
    tint: '#d8d4e4',
    summary: 'What actually moves zero-shot generalisation in large language models.',
    stack: ['Transformers', 'PyTorch', 'Hugging Face', 'PEFT', 'Zero-shot'],
    body: [
      'An experimental study of what moves zero-shot generalisation: prompt heuristics, parameter-efficient fine-tuning and attention representations.',
      'Evaluated across domain-specific NLP benchmarks with PyTorch, Transformers and Hugging Face.',
    ],
    link: 'https://github.com/xenablgn/DSA7-AL-Final',
    size: 'small',
  },
  {
    slug: 'churn-engine',
    title: 'Churn & upsell engine',
    category: 'Big data',
    context: '6D Technologies',
    years: '2021 — 2023',
    cover: '/images/kite.jpg',
    tint: '#d9e6dc',
    summary: 'Predictive churn and upsell for millions of telecom subscribers.',
    stack: ['XGBoost', 'Matrix factorisation', 'FP-Growth', 'Time series', 'Big data'],
    body: [
      'A telecom machine-learning pipeline that cut churn by 15% and lifted engagement by 25% for international carriers.',
      'Matrix factorisation and FP-Growth/Apriori for market baskets, plus XGBoost time-series models predicting next-purchase intervals at 62% accuracy across millions of records.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export interface Role {
  company: string
  title: string
  location: string
  period: string
  focus: string
  points: string[]
}

export const experience: Role[] = [
  {
    company: 'Hubicus (Ipsos BVA)',
    title: 'AI Engineer',
    location: 'Paris, France',
    period: '06/2026 — Present',
    focus: 'Sovereign inference with vLLM and llama.cpp, and open-weight models on Vertex AI.',
    points: [
      'Local model deployment and serving: architecting sovereign on-premise and private-cloud inference engines with vLLM and llama.cpp, using AWQ and GGUF quantization for low latency and high token throughput.',
      'GCP Model Garden and Vertex AI: deploying, fine-tuning and benchmarking foundational open-weight models to power high-scale enterprise workflows.',
      'Inference optimisation: continuous batching, PagedAttention, KV-cache management and speculative decoding to cut compute cost and hit sub-second TTFT SLAs.',
      'Production sovereign AI: enterprise-grade LLM runtimes inside customer-intelligence products, with zero data leakage, audit logging and EU AI Act compliance.',
    ],
  },
  {
    company: 'Hubicus (Ipsos BVA, Customer Insights)',
    title: 'AI Engineer Intern',
    location: 'Paris, France',
    period: '11/2025 — 04/2026',
    focus: 'Multimodal evaluation, an LLM-agnostic architecture and an MCP + RAG assistant.',
    points: [
      'Integrated multimodal AI evaluation across chat, email and audio into the flagship quality-monitoring SaaS platform.',
      'Decoupled vendor lock-in with dynamic model routing across Mistral, OpenAI and Gemini.',
      'Implemented PII redaction, audit telemetry and prompt-injection guardrails aligned with GDPR and the EU AI Act.',
      'Built a Model Context Protocol server exposing platform APIs and an internal knowledge retrieval agent.',
    ],
  },
  {
    company: 'AXA Group Operations',
    title: 'AI/ML Engineer Intern',
    location: 'Paris, France',
    period: '03/2025 — 09/2025',
    focus: 'Computable contracts: multimodal parsing, graph intelligence and LLM observability.',
    points: [
      'Built the core ingestion entry point that parses insurance contracts into structured semantic graphs.',
      'Benchmarked 25+ document-parsing architectures and adopted multimodal GPT-4o with custom NID and TEDS scoring.',
      'Modelled contractual obligations and entities in Kuzu and Neo4j for high-speed multi-hop queries.',
      'Introduced Langfuse tracing for LLM execution, token economics and latency in Dockerised CI/CD workflows.',
    ],
  },
  {
    company: '6D Technologies',
    title: 'Data Scientist',
    location: 'Bangalore, India',
    period: '02/2021 — 08/2023',
    focus: 'Churn, upsell and forecasting models for international telecom carriers.',
    points: [
      'Engineered a predictive retention pipeline that cut customer churn by 15%.',
      'Raised customer engagement by 25% with market-basket analysis (Apriori, FP-Growth, matrix factorisation).',
      'Built an XGBoost time-series pipeline predicting next-purchase intervals at 62% accuracy across millions of records.',
    ],
  },
]

export const education = {
  degree: 'MSc Computer Science — Data Science & Analysis',
  school: 'EPITA — School of Engineering and Computer Science',
  location: 'Paris, France · Bac +5',
  period: '2023 — 2025',
  detail: 'Neural network architectures, distributed data engineering, cloud platforms and statistical modelling.',
}

export interface Capability {
  title: string
  items: string[]
}

export const capabilities: Capability[] = [
  {
    title: 'LLMs & deep learning',
    items: [
      'vLLM',
      'llama.cpp',
      'Gemini',
      'Mistral',
      'GPT-4o',
      'Prompt engineering',
      'MCP',
      'Hugging Face',
      'Transformers',
      'PyTorch',
      'Langfuse',
      'RAG',
    ],
  },
  {
    title: 'MLOps & engineering',
    items: ['Local model deployment', 'Docker', 'FastAPI', 'Git', 'CI/CD', 'Airflow', 'Streamlit', 'Clean Architecture', 'Poetry', 'Linux', 'RabbitMQ'],
  },
  {
    title: 'Graphs & data',
    items: ['Neo4j', 'Kuzu', 'Pandas', 'NumPy', 'SciPy', 'Dask', 'SQL', 'BigQuery'],
  },
  {
    title: 'Cloud & infrastructure',
    items: ['GCP Model Garden', 'Vertex AI', 'Google Cloud', 'AWS Cloud Practitioner', 'Azure (AZ-900)', 'Firestore'],
  },
]

export const writing = [
  {
    index: '03',
    title: 'Rerankers in French vs English',
    blurb: 'Quality, self-hosting and how to choose — most rerankers are built and benchmarked in English.',
    meta: 'Nov 2026',
    href: 'https://medium.com/@anandhukrishna091/rerankers-in-french-vs-english-quality-self-hosting-and-how-to-choose-part-2-of-2-c9657dc97bc2',
  },
  {
    index: '02',
    title: 'The best rerankers in 2026',
    blurb: 'Twenty-plus rerankers, one question: which one should you actually use?',
    meta: 'Oct 2026',
    href: 'https://medium.com/@anandhukrishna091/the-best-rerankers-in-2026-paid-apis-vs-open-source-part-1-of-2-efec63f7108d',
  },
  {
    index: '01',
    title: 'I stress-tested 13 open-source LLMs',
    blurb: 'A single CPU, a single GPU, quantized models and what actually fits where.',
    meta: 'Aug 2026',
    href: 'https://medium.com/@anandhukrishna091/i-stress-tested-13-open-source-llms-on-a-single-cpu-and-a-single-gpu-676d575a8f35',
  },
]

export const now = {
  label: 'Now',
  role: 'AI Engineer at Hubicus (Ipsos BVA)',
  body: 'Sovereign inference engines with vLLM and llama.cpp, open-weight models on Vertex AI, and enterprise LLM runtimes with zero data leakage and EU AI Act compliance.',
}

export const stats = [
  ['2021', 'shipping ML since'],
  ['4', 'AI roles, two countries'],
  ['MSc', 'EPITA Paris'],
]

export interface WhoamiLine {
  key: string
  value: string
  note?: string
}

export const whoami: WhoamiLine[] = [
  { key: 'role', value: "'AI engineer'" },
  { key: 'builds', value: "['LLM runtimes', 'RAG agents', 'knowledge graphs']" },
  { key: 'stack', value: "['vLLM', 'llama.cpp', 'Vertex AI', 'PyTorch']" },
  { key: 'based', value: "'Paris, France'" },
  { key: 'status', value: "'shipping sovereign inference'" },
  { key: 'reach', value: "'anandhukrishna091@gmail.com'" },
]
