import { validationMessages } from './contact'
import { projectAssets, repoFacts, siteFacts, writingLinks, type RepoSlug } from './shared'
import type { Content } from './types'

// La version française du site. Chaque page lit ce fichier quand la langue est
// le français ; les noms propres (entreprises, technologies, écoles) restent tels
// quels, la prose est traduite. Le type Content garantit que rien ne manque.

const site: Content['site'] = {
  ...siteFacts,
  headline: 'Ingénieur IA & Data Scientist',
  intro:
    'Je construis de l’IA en production chez Hubicus (Ipsos BVA) : inférence LLM souveraine avec vLLM et llama.cpp. Chez AXA, j’ai transformé des contrats d’assurance en graphes de connaissances calculables avec des modèles multimodaux.',
  facts: ['LLMs & IA agentique', 'vLLM · llama.cpp · GCP', 'RAG agentique · Neo4j', 'Paris, France'],
  availability:
    'Ouvert aux opportunités d’ingénierie IA à fort impact, à la recherche en architecture agentique et au conseil technique à Paris et à l’international.',
  marquee: ['LLMs & IA agentique', 'vLLM · llama.cpp', 'RAG agentique', 'Graphes de connaissances', 'MLOps', 'GCP Vertex AI'],
}

const projects: Content['projects'] = [
  {
    ...projectAssets['computable-contracts'],
    title: 'Contrats calculables via LLMs multimodaux & graphes',
    category: 'IA d’entreprise',
    context: 'AXA Group Operations',
    summary: 'Transformer des contrats d’assurance en graphes de connaissances calculables avec des LLMs multimodaux.',
    body: [
      'Le module d’entrée de production de la plateforme Computable Contracts d’AXA : les contrats arrivent sous forme de documents et ressortent en graphes sémantiques structurés.',
      'Tout a commencé par un benchmark de plus de 25 architectures d’analyse documentaire. GPT‑4o multimodal l’a emporté, évalué avec des métriques NID et TEDS internes ; obligations et entités sont modélisées dans Kuzu et Neo4j pour des requêtes multi-sauts rapides.',
      'Langfuse trace chaque appel LLM — tokens, coût, latence — dans une CI/CD conteneurisée, et la Clean Architecture garde les parseurs interchangeables.',
    ],
  },
  {
    ...projectAssets['mcp-rag-agent'],
    title: 'Serveur MCP & agent de connaissances RAG',
    category: 'Agents autonomes',
    context: 'Hubicus (Ipsos BVA)',
    summary: 'Un serveur MCP et un agent de récupération qui répondent aux questions à partir des connaissances internes de l’entreprise.',
    body: [
      'Un serveur Model Context Protocol (MCP) d’entreprise qui expose les points d’accès de la plateforme SaaS, et un agent RAG autonome qui récupère et répond à partir de la base de connaissances interne.',
      'Des garde‑fous contre l’injection de prompts, la pseudonymisation des données personnelles et une télémétrie d’audit maintiennent l’ensemble dans le cadre de l’EU AI Act ; FastAPI et une base vectorielle assurent l’exécution.',
    ],
  },
  {
    ...projectAssets['zero-shot-llms'],
    title: 'Améliorer les capacités zero-shot des grands modèles de langage',
    category: 'Apprentissage profond',
    context: 'Recherche',
    summary: 'Ce qui fait réellement bouger la généralisation zero-shot des grands modèles de langage.',
    body: [
      'Une étude expérimentale de ce qui fait bouger la généralisation zero-shot : heuristiques de prompts, fine‑tuning efficace en paramètres (PEFT) et représentations d’attention.',
      'Évaluée sur des benchmarks NLP spécialisés avec PyTorch, Transformers et Hugging Face.',
    ],
  },
  {
    ...projectAssets['churn-engine'],
    title: 'Moteur prédictif de churn & recommandation d’upsell',
    category: 'Big data',
    context: '6D Technologies',
    summary: 'Churn prédictif et upsell pour des millions d’abonnés télécom.',
    body: [
      'Un pipeline de machine learning télécom qui a réduit le churn de 15 % et augmenté l’engagement de 25 % pour des opérateurs internationaux.',
      'Factorisation matricielle et FP‑Growth/Apriori pour les paniers d’achat, plus des modèles de séries temporelles XGBoost prédisant les intervalles avant le prochain achat avec 62 % de précision sur des millions d’enregistrements.',
    ],
  },
]

const repoSummaries: Record<RepoSlug, string> = {
  'forge-squad':
    'Un module communautaire BMAD v6 qui assemble une équipe d’agents spécialisés pour Claude Code et Google Antigravity. Encore en phase de conception.',
  'exam-lines':
    'Un entraînement aux certifications Google Cloud PMLE et AWS SAA-C03 sous forme de plan de métro : 300 questions, simulations chronométrées et PWA hors ligne.',
  'pulse-ring':
    'Un jeu de rythme orbital sans dépendance, sur Canvas et Web Audio, avec un défi quotidien déterministe et une physique indépendante du taux de rafraîchissement.',
  'tip-and-stack':
    'Un puzzle de stacking tactile : poser des blocs scandinaves sur une poutre à bascule et tenir l’équilibre. TypeScript, Matter.js, audio procédural.',
  'cheri-malayalam':
    'Une PWA hors ligne qui enseigne le malayalam parlé du Kerala à des francophones : 104 étapes, 872 mots et plus de 2 300 phrases enregistrées.',
  'career-scout':
    'Un monorepo SaaS d’intelligence de carrière : Next.js 15, FastAPI, PostgreSQL avec pgvector, scrapers asynchrones et couche LLM agnostique.',
}

const openSource: Content['openSource'] = repoFacts.map((repo) => ({
  ...repo,
  summary: repoSummaries[repo.slug],
}))

const experience: Content['experience'] = [
  {
    company: 'Hubicus (Ipsos BVA)',
    title: 'Ingénieur IA',
    location: 'Paris, France',
    period: '06/2026 — Aujourd’hui',
    focus: 'Inférence souveraine avec vLLM et llama.cpp, et modèles ouverts sur Vertex AI.',
    points: [
      'Déploiement & service de modèles locaux : conception de moteurs d’inférence souverains on‑premise et cloud privé avec vLLM et llama.cpp, quantification AWQ et GGUF pour une latence ultra‑faible et un débit de tokens maximal.',
      'GCP Model Garden & Vertex AI : déploiement, fine‑tuning et benchmarking de modèles ouverts fondamentaux via Google Cloud Platform Model Garden pour alimenter des workflows d’entreprise à grande échelle.',
      'Optimisation de l’inférence & réduction de la latence : batching continu, PagedAttention, gestion du cache KV et décodage spéculatif pour réduire les coûts de calcul et tenir des SLA de TTFT inférieurs à la seconde.',
      'Workflows d’IA souveraine en production : runtimes LLM de niveau entreprise intégrés aux produits d’intelligence client, sans fuite de données, avec journalisation d’audit et conformité à l’EU AI Act.',
    ],
  },
  {
    company: 'Hubicus (Ipsos BVA, Customer Insights)',
    title: 'Ingénieur IA stagiaire',
    location: 'Paris, France',
    period: '11/2025 — 04/2026',
    focus: 'Évaluation multimodale, architecture agnostique du LLM et assistant MCP + RAG.',
    points: [
      'Intégration de services IA : évaluations multimodales (chat, e‑mail, audio) intégrées à la plateforme SaaS de suivi qualité.',
      'Architecture agnostique du LLM : découplage des dépendances fournisseurs pour un routage dynamique entre Mistral, OpenAI et Gemini.',
      'EU AI Act & sécurité : pipelines de pseudonymisation, télémétrie d’audit et garde‑fous contre l’injection de prompts conformes au règlement européen sur l’IA.',
      'Serveur MCP & agent RAG : développement d’un serveur Model Context Protocol exposant les API de la plateforme et d’un agent de récupération de connaissances interne.',
    ],
  },
  {
    company: 'AXA Group Operations',
    title: 'Ingénieur IA/ML stagiaire',
    location: 'Paris, France',
    period: '03/2025 — 09/2025',
    focus: 'Contrats calculables : analyse multimodale, intelligence des graphes et observabilité des LLMs.',
    points: [
      'Moteur de contrats calculables : construction du point d’entrée d’ingestion qui transforme des contrats d’assurance complexes en graphes sémantiques structurés.',
      'Benchmark de 25+ parseurs & GPT‑4o : évaluation de plus de 25 architectures d’analyse documentaire ; adoption de GPT‑4o multimodal avec scoring interne (NID, TEDS).',
      'Intelligence des graphes : modélisation des obligations et entités contractuelles avec Kuzu et Neo4j pour des requêtes multi‑sauts rapides.',
      'Observabilité en production : mise en place de Langfuse pour tracer l’exécution des LLMs, l’économie de tokens et la latence dans des workflows CI/CD conteneurisés.',
    ],
  },
  {
    company: '6D Technologies',
    title: 'Data Scientist',
    location: 'Bangalore, Inde',
    period: '02/2021 — 08/2023',
    focus: 'Modèles de churn, d’upsell et de prévision pour des opérateurs télécom internationaux.',
    points: [
      'Réduction du churn : pipeline prédictif de rétention réduisant l’attrition client de 15 % pour des opérateurs télécom internationaux.',
      'Systèmes d’upsell & cross‑sell : hausse de l’engagement client de 25 % via l’analyse de paniers (Apriori, FP‑Growth, factorisation matricielle).',
      'Prévision & similarité : pipeline de séries temporelles XGBoost prédisant les intervalles avant le prochain achat avec 62 % de précision sur des millions d’enregistrements.',
    ],
  },
]

const education = {
  degree: 'Master en informatique — Data Science & Analyse',
  school: 'EPITA — École d’ingénieurs et d’informatique',
  location: 'Paris, France · Bac +5',
  period: '2023 — 2025',
  detail:
    'Un cursus théorique et appliqué couvrant les architectures de réseaux de neurones, l’ingénierie de données distribuées, les plateformes cloud et la modélisation statistique.',
}

const capabilities: Content['capabilities'] = [
  {
    title: 'LLMs & apprentissage profond',
    items: [
      'LLMs',
      'vLLM',
      'llama.cpp',
      'Gemini',
      'Mistral',
      'GPT-4o',
      'Ingénierie de prompts',
      'Protocole MCP',
      'Hugging Face',
      'Transformers',
      'PyTorch',
      'Langfuse',
      'RAG',
    ],
  },
  {
    title: 'MLOps & ingénierie',
    items: ['Déploiement de modèles locaux', 'Docker', 'FastAPI', 'Git', 'CI/CD', 'Airflow', 'Streamlit', 'Clean Architecture', 'Poetry', 'Linux', 'RabbitMQ'],
  },
  {
    title: 'Graphes & données',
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
    title: 'Les rerankers en français vs anglais',
    blurb: 'Qualité, auto‑hébergement et comment choisir — la plupart des rerankers sont conçus et évalués en anglais.',
    meta: 'Nov. 2026',
  },
  {
    ...writingLinks.rerankers2026,
    title: 'Les meilleurs rerankers en 2026',
    blurb: 'Plus de vingt rerankers, une seule question : lequel utiliser vraiment ?',
    meta: 'Oct. 2026',
  },
  {
    ...writingLinks.llms13,
    title: 'J’ai testé 13 LLMs open source',
    blurb: 'Un seul CPU, un seul GPU, des modèles quantifiés : ce qui fonctionne vraiment, et où.',
    meta: 'Août 2026',
  },
]

// Le poste actuel est le premier de la timeline : un seul endroit à changer.
const current = experience[0]

const now = {
  label: 'Maintenant',
  pill: 'Actuellement',
  href: '/#experience',
  role: `${current.title} chez ${current.company}`,
  body: 'Des moteurs d’inférence souverains avec vLLM et llama.cpp, des modèles ouverts sur Vertex AI, et des runtimes LLM d’entreprise sans fuite de données et conformes à l’EU AI Act.',
}

const stats: Content['stats'] = [
  ['2021', 'ML en production depuis'],
  [String(experience.length), 'postes IA, deux pays'],
  ['MSc', 'EPITA Paris'],
]

const whoami: Content['whoami'] = [
  { key: 'role', value: "'ingénieur IA'" },
  { key: 'builds', value: "['runtimes LLM', 'agents RAG', 'graphes de connaissances']" },
  { key: 'stack', value: "['vLLM', 'llama.cpp', 'Vertex AI', 'PyTorch']" },
  { key: 'based', value: "'Paris, France'" },
  { key: 'status', value: "'inférence souveraine en production'" },
]

const copy: Content['copy'] = {
  meta: {
    title: 'Anandhu Krishna — Ingénieur IA & Data Scientist',
    description:
      'Portfolio d’Anandhu Krishna — ingénieur IA à Paris. Inférence LLM souveraine chez Hubicus (Ipsos BVA), graphes de connaissances de contrats d’assurance chez AXA.',
  },
  common: {
    back: 'Retour à l’accueil',
    education: 'Formation',
  },
  nav: {
    work: 'Travaux',
    experience: 'Expérience',
    about: 'À propos',
    contact: 'Contact',
    switchTo: 'Passer en anglais',
    light: 'Passer en mode clair',
    dark: 'Passer en mode sombre',
  },
  transitions: {
    eyebrow: 'Études de mouvement',
    titleLines: ['Six façons de', 'changer la lumière.'],
    intro:
      'Un petit laboratoire du passage entre le papier et l’encre. Chaque carte joue une vraie transition en miniature ; essayez les deux sens, puis faites-en la transition du site.',
    current: 'Transition du site',
    live: 'Essayez sur toute la page',
    liveIntro:
      'Votre choix s’applique au bouton soleil/lune du header. Essayez ici la transition actuelle dans les deux sens.',
    toDark: 'Vers le sombre',
    toLight: 'Vers le clair',
    use: 'Choisir cette transition',
    inUse: 'Utilisée',
    reduced: 'Avec « réduire les animations », le thème change instantanément ; les aperçus restent utilisables.',
    note: 'Les six effets s’appuient sur la View Transitions API native, avec des tracés, transformations et filtres adaptés au sens. Les navigateurs qui ne la prennent pas en charge basculent instantanément. Les aperçus reprennent les mêmes tracés à l’échelle de la carte.',
    items: {
      circle: {
        name: 'Révélation circulaire',
        description: 'Le nouveau thème jaillit du bouton, comme une goutte d’encre qui s’élargit sur le papier.',
      },
      wipe: {
        name: 'Balayage vertical',
        description: 'Le sombre monte par le bas ; le clair redescend par le haut, dans un même geste vertical.',
      },
      curtain: {
        name: 'Rideau',
        description: 'Le thème s’ouvre depuis le centre — à la verticale vers le sombre, à l’horizontale vers le clair.',
      },
      slide: {
        name: 'Poussée diagonale',
        description: 'Le sombre arrive du coin inférieur droit ; le clair repart vers le coin supérieur gauche.',
      },
      blur: {
        name: 'Fondu flou',
        description: 'La nouvelle page se précise depuis un flou doux, comme une impression qui trouve son point.',
      },
      flip: {
        name: 'Bascule 3D',
        description: 'Une carte se retourne sur l’axe Z : le sombre depuis la droite, le clair depuis la gauche.',
      },
    },
  },
  intro: {
    eyebrow: 'La page de chargement',
    titleLines: ['Cinq entrées.', 'Un nom.'],
    intro:
      'La page de chargement, c’est la photo de chute libre, son nom calé sur 60 % de l’écran en caractères blancs derrière le duo, et un compteur de 1 à 100. Ce qui s’en va, c’est la photo — jamais un écran noir. Cinq sorties et trois placements du nom sont étudiés ici ; jouez-en un, puis faites-en la page de chargement du site.',
    aside: 'Étude d’introduction',
    loading: 'Chargement',
    open: 'Voir en grand',
    play: 'Lancer l’introduction',
    replay: 'Rejouer',
    use: 'Choisir cette introduction',
    inUse: 'Utilisée',
    note: 'L’introduction se joue à chaque chargement de page : c’est la première chose que voit un visiteur, et une navigation interne ouvre directement la page. Le compteur va toujours de 1 à 100, donc chaque étude est la même page de chargement avec une sortie ou un placement du nom différent. Les cartes rejouent la plaque, le duo, la typographie et la sortie à l’échelle de la carte.',
    reduced: 'Avec « réduire les animations », l’introduction est ignorée et la page s’ouvre instantanément.',
    items: {
      bloom: {
        name: 'Éclosion',
        description:
          'La photo respire et se dissout ; le nom avance d’un cheveu vers la caméra puis disparaît. Rien ne glisse.',
        how: 'La plaque passe de 1 à 1,05 en s’effaçant, le nom se dilate et s’efface un temps plus tard, et la page est déjà en place dessous. Deux couches d’opacité suffisent ; aucun clip path n’est nécessaire.',
      },
      curtain: {
        name: 'Rideau',
        description:
          'La photo s’ouvre sur la ligne médiane du nom : la moitié haute monte, la moitié basse descend, et la page est déjà entre les deux.',
        how: 'Deux copies découpées de la même plaque portent le haut et le bas d’un même nom : les lettres se séparent exactement sur la couture. Chaque moitié parcourt ensuite une hauteur entière.',
      },
      split: {
        name: 'Ouverture',
        description:
          'La même idée à quatre-vingt-dix degrés : les lettres se divisent sur la ligne centrale, c’est donc le nom qui ouvre la page.',
        how: 'Deux panneaux portent les moitiés gauche et droite de la plaque et du nom, puis s’écartent d’une largeur entière. La couture traverse le milieu des lettres, pas les bords.',
      },
      lift: {
        name: 'Levée',
        description:
          'Toute la plaque — photo, nom et compteur — se soulève comme une épreuve achevée et révèle la page d’un seul geste.',
        how: 'La photo, le nom et l’habillage sont trois couches qui partagent une translation et une courbe, donc ils restent collés l’un à l’autre en quittant le haut de l’écran.',
      },
      type: {
        name: 'Typographie',
        description:
          'Le nom mène : ses deux lignes se séparent, l’une vers le haut, l’autre vers le bas, et la photo les suit.',
        how: 'Les deux lignes s’écartent d’abord, chacune s’effaçant en partant ; la photo tient sa place pendant deux tiers de la sortie, puis se dissout : la page arrive à travers les lettres.',
      },
    },
    exitsTitle: 'La sortie.',
    namesTitleLines: ['Le nom derrière', 'le duo.'],
    namesIntro:
      'Le duo est détaché de la photo : le nom peut donc passer derrière, et les lettres sortent de sous les corps au lieu d’être posées sur l’image. Trois placements — tenu, horizon, émergence — chacun joué avec la sortie que vous avez choisie.',
    namesAside: 'Étude de nom',
    useName: 'Choisir ce nom',
    nameInUse: 'Nom utilisé',
    names: {
      held: {
        name: 'Tenu',
        description:
          'Le nom centré derrière le duo, à 60 % de l’écran : le duo couvre son milieu et les lettres émergent autour des corps.',
      },
      horizon: {
        name: 'Horizon',
        description:
          'Le nom bas, posé sur la ligne de la vallée comme une affiche sur le paysage.',
      },
      emerge: {
        name: 'Émergence',
        description:
          'Le nom commence caché derrière le duo et s’ouvre autour de lui pendant le compteur, comme si les lettres sortaient de derrière les corps.',
      },
    },
  },
  home: {
    selectedWork: 'Travaux sélectionnés.',
    workIntro: 'Une sélection de projets à la croisée de l’IA d’entreprise, de la recherche et du big data — avec des dépôts publics quand ils existent.',
    openSource: 'Open source.',
    openSourceIntro: 'Des projets publics, du plus récent au plus ancien : outils, jeux et expériences d’agents. Chaque carte renvoie au dépôt ou à la démo.',
    openSourcePageIntro:
      'Tous les projets publics au même endroit, du plus récent au plus ancien. Chaque carte renvoie au dépôt ; les démos live sont identifiées.',
    openSourceCount: (count) => `${count} dépôts publics`,
    openSourceLink: 'Open source',
    viewAllOpenSource: (count) => `Voir les ${count} projets publics`,
    liveDemo: 'Démo live',
    updated: 'Mis à jour',
    experienceHeading: 'Expérience.',
    projectCount: (count) => `${count} projets, de 2021 à aujourd’hui`,
    downloadCv: 'Télécharger le CV',
    introStudies: 'Huit études d’introduction',
    aboutLines: ['De la recherche', 'au prototype,', 'puis en production'],
    aboutBody: [
      'Je suis ingénieur IA à la croisée des grands modèles de langage, des workflows agentiques autonomes et du machine learning à grande échelle. Master de l’EPITA Paris ; je conçois et j’exploite des systèmes d’IA en production chez Hubicus (Ipsos BVA), AXA Group Operations et 6D Technologies.',
      'Basé à Paris, en France ; je travaille en anglais, en français et en malayalam.',
    ],
    moreAbout: 'En savoir plus sur moi',
    capabilities: 'Compétences.',
    capabilitiesIntro: 'La stack que j’utilise vraiment, de l’inférence aux graphes.',
    notebook: 'Le carnet.',
    notebookIntro: 'Notes sur les LLMs, la recherche d’information et ce qui survit au contact de la production.',
    readMedium: 'Tout lire sur Medium',
    viewProject: 'Voir le projet',
  },
  work: {
    allWork: 'Tous les travaux',
    viewRepository: 'Voir le dépôt',
    wantWalkthrough: 'Envie d’une démo ?',
    askMe: (title) => `Parlons de ${title}`,
    nextProject: 'Projet suivant',
    category: 'Catégorie',
    context: 'Contexte',
    years: 'Années',
    stack: 'Stack',
  },
  about: {
    titleLines: ['Cultiver le savoir.', 'Zéro erreur de syntaxe.'],
    intro:
      'Je suis ingénieur IA avec pour mission d’explorer le monde et de cocher une liste de rêves soigneusement choisie — accomplir des objectifs sans aucune erreur de syntaxe.',
    paragraphs: [
      'J’ai fait mon Master à l’EPITA Paris en informatique (Data Science & Analyse), avec une expérience concrète de conception et d’exploitation de systèmes d’IA en production chez Hubicus (IPSOS), AXA Group Operations et 6D Technologies.',
      'Je suis basé à Paris, en France, et je travaille en anglais, en français et en malayalam. L’essentiel de ce que je construis vit dans des produits plutôt que sur une page de démo ; les projets présentés ici sont donc une sélection, pas la totalité.',
    ],
    experience: 'Expérience',
    whoami: 'whoami',
  },
  footer: {
    headingLines: ['Construisons', 'des réalités'],
    headingAccent: 'intelligentes',
    thankYou: 'Merci',
    sent: (email) => `Message envoyé. Je vous répondrai depuis ${email}.`,
    name: 'Votre nom',
    email: 'E‑mail',
    message: 'Message',
    messagePlaceholder: 'Que construisez‑vous ?',
    send: 'Envoyer',
    sending: 'Envoi…',
    noTracking: 'Pas de liste, pas de tracking.',
    error: 'Impossible d’envoyer le message. Réessayez.',
    invalidName: validationMessages.fr.name,
    invalidEmail: validationMessages.fr.email,
    invalidMessage: validationMessages.fr.message,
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
