// Everything about Anandhu lives here. The pages read from this file.
//
// The content comes from his own portfolio project, Anandhu-Krishna: the hero
// copy, every role and its highlights, the four projects with their chosen
// cover art, the skill groups, the links and the CV PDF. Nothing here is
// invented; when a fact changes, change it here and every page follows.
//
// Images in public/images: his portrait, the four chosen paper-media covers
// (risograph paperwork, blueprint, plotter study, cut-paper data) and two 4:3
// detail shots per project for the case-study pages.

export const site = {
  name: 'Anandhu Krishna',
  city: 'Paris',
  location: 'Paris, France',
  timezone: 'Europe/Paris',
  email: 'anandhukrishna091@gmail.com',
  phone: '+33 07 80 86 43 13',
  phoneHref: 'tel:+330780864313',
  cv: '/Anandhu_Krishna_CV.pdf',
  headline: 'AI Engineer & Data Scientist',
  intro:
    'Architecting intelligent systems at the intersection of large language models, autonomous agentic workflows and scalable machine learning — transforming complex research prototypes into high-performance, enterprise-grade production.',
  facts: ['LLMs & agentic AI', 'vLLM · llama.cpp · GCP', 'Agentic RAG · Neo4j', 'Paris, France'],
  availability:
    'Open to high-impact AI Engineering opportunities, agentic architecture research, and technical consultancy in Paris and globally.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/anandhukrishna1998' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anandhu-krishna-84ba28b6/' },
    { label: 'Medium', href: 'https://medium.com/@anandhukrishna091' },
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
  details: [string, string]
  tint: string
  summary: string
  stack: string[]
  body: string[]
  link?: string
  size: 'large' | 'small'
}

// The AXA repo and the DSA7 repo return 404 when logged out, so both are
// treated as non-public: those two projects carry no public link, and the
// case-study page offers a walkthrough instead, as the design already does
// for non-public work.
export const projects: Project[] = [
  {
    slug: 'computable-contracts',
    title: 'Computable Contracts via Multimodal LLMs & Graphs',
    category: 'Enterprise AI',
    context: 'AXA Group Operations',
    years: '2025',
    cover: '/images/project_contracts_graph.jpg',
    details: ['/images/project_contracts_detail_1.jpg', '/images/project_contracts_detail_2.jpg'],
    tint: '#e9e2d4',
    summary: 'Turning insurance contracts into computable knowledge graphs with multimodal LLMs.',
    stack: ['GPT-4o', 'Neo4j', 'Kuzu Graph', 'Clean Architecture', 'Langfuse', 'Docker'],
    body: [
      'The production entry module for AXA’s Computable Contracts platform: contracts go in as documents and come out as structured semantic graphs.',
      'It began with a benchmark of 25+ document-parsing architectures. Multimodal GPT-4o won, scored with custom NID and TEDS metrics, and obligations and entities are modeled in Kuzu and Neo4j for fast multi-hop queries.',
      'Langfuse traces every LLM call — tokens, cost, latency — inside Dockerized CI/CD, and Clean Architecture keeps the parsers swappable.',
    ],
    size: 'large',
  },
  {
    slug: 'mcp-rag-agent',
    title: 'MCP Server & RAG Knowledge Agent',
    category: 'Autonomous agents',
    context: 'Hubicus (Ipsos BVA)',
    years: '2025 — 2026',
    cover: '/images/project_rag_mcp.jpg',
    details: ['/images/project_rag_mcp_detail_1.jpg', '/images/project_rag_mcp_detail_2.jpg'],
    tint: '#101b3a',
    summary: 'An MCP server and retrieval agent that answer questions from enterprise knowledge.',
    stack: ['MCP Protocol', 'RAG', 'FastAPI', 'Vector DB', 'EU AI Act', 'Guardrails'],
    body: [
      'An enterprise Model Context Protocol (MCP) server that exposes the SaaS platform’s endpoints, plus an autonomous RAG agent that retrieves and answers from internal knowledge.',
      'Prompt-injection guardrails, PII redaction and audit telemetry keep it inside the EU AI Act, with FastAPI and a vector store underneath.',
    ],
    link: 'https://github.com/anandhukrishna1998/Llm_Projects/tree/main/chatbot',
    size: 'small',
  },
  {
    slug: 'zero-shot-llms',
    title: 'Enhancing Zero-Shot Capabilities in Large Language Models',
    category: 'Deep learning',
    context: 'Research',
    years: '2025',
    cover: '/images/project_zeroshot_nlp.jpg',
    details: ['/images/project_zeroshot_nlp_detail_1.jpg', '/images/project_zeroshot_nlp_detail_2.jpg'],
    tint: '#eee8da',
    summary: 'What actually moves zero-shot generalization in large language models.',
    stack: ['Transformers', 'PyTorch', 'Zero-Shot', 'Hugging Face', 'Fine-Tuning'],
    body: [
      'An experimental study of what moves zero-shot generalization: prompt heuristics, parameter-efficient fine-tuning (PEFT) and attention representations.',
      'Evaluated across domain-specific NLP benchmarks with PyTorch, Transformers and Hugging Face.',
    ],
    size: 'small',
  },
  {
    slug: 'churn-engine',
    title: 'Predictive Churn & Upsell Recommendation Engine',
    category: 'Big data',
    context: '6D Technologies',
    years: '2021 — 2023',
    cover: '/images/project_telecom_ai.jpg',
    details: ['/images/project_telecom_ai_detail_1.jpg', '/images/project_telecom_ai_detail_2.jpg'],
    tint: '#efe7d9',
    summary: 'Predictive churn and upsell for millions of telecom subscribers.',
    stack: ['XGBoost', 'Matrix Factorization', 'FP-Growth', 'Time Series', 'Big Data'],
    body: [
      'A telecom machine-learning pipeline that cut churn by 15% and lifted engagement by 25% for international carriers.',
      'Matrix factorization and FP-Growth/Apriori for market baskets, plus XGBoost time-series models predicting next-purchase intervals at 62% accuracy across millions of records.',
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

export const education = {
  degree: 'MSc Computer Science — Data Science & Analysis',
  school: 'EPITA — School of Engineering and Computer Science',
  location: 'Paris, France · Bac +5',
  period: '2023 — 2025',
  detail:
    'Deep theoretical and applied curriculum encompassing neural network architectures, distributed data engineering, cloud platforms, and statistical modeling.',
}

export interface Capability {
  title: string
  items: string[]
}

export const capabilities: Capability[] = [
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

// The current role is read from the top of the timeline, so there is one place
// to change it.
const current = experience[0]

export const now = {
  label: 'Now',
  pill: 'Currently',
  href: '/#experience',
  role: `${current.title} at ${current.company}`,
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
