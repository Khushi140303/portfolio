export type Project = {
  num: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  year: string;
  github?: string;
  live?: string;
  accent: 'ember' | 'sky' | 'moss' | 'violet';
  featured?: boolean;
  how?: string[];
  category: 'Backend & Cloud' | 'AI & Full-Stack' | 'Data & ML';
};

export const projects: Project[] = [
  {
    num: '01',
    title: 'Job Board API',
    tagline: 'Backend for GoElite\'s mobile apps',
    description:
      'Delivered 5,000+ live job listings to GoElite\'s iOS and Android apps by building a Flask REST API on Cloud Run and Cloud SQL with 13 filters and full-text search, fed by a daily pipeline that vets 2,100+ postings a week.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Cloud Run', 'Cloud Scheduler', 'GCP'],
    year: '2026',
    github: 'https://github.com/Khushi140303/goelite-job-scraper',
    how: [
      'Cloud Scheduler starts a Cloud Run Job once a day that runs 87 search queries and vets about 2,100 postings a week.',
      'Postings pass a 30+ employer blocklist and 4 filters: duplicates, stale posts, low quality and a per-company cap.',
      'A Flask REST API on Cloud Run serves the apps, with API-key auth, 13 filters and full-text search over Cloud SQL (PostgreSQL).',
      'It started on SQLite, but Cloud Run wipes local files on every deploy, so the data moved to Cloud SQL.',
    ],
    accent: 'sky',
    featured: true,
    category: 'Backend & Cloud',
  },
  {
    num: '02',
    title: 'Multi-Tenant Database Service',
    tagline: 'Isolated per-tenant databases on AWS',
    description:
      'Provisioned isolated SQLite databases in under 3 seconds and served 1,000 load-tested tenants at under 60 ms p95 by building a database-per-tenant service on AWS. Canary-first schema migrations stopped a failing change after 5 tenants in testing.',
    stack: ['Python', 'AWS Lambda', 'ECS Fargate', 'DynamoDB', 'Step Functions', 'SQLite'],
    year: '2026',
    github: 'https://github.com/boubinmj/multitenant-datastore',
    how: [
      'Every tenant gets its own SQLite database, so one customer\'s data and load never touch another\'s.',
      'Built on AWS Lambda, ECS Fargate, DynamoDB, S3 and Step Functions. A new tenant database is ready in under 3 seconds.',
      'Load-tested at 1,000 tenants with requests routed to the right database at under 60 ms p95.',
      'Schema changes roll out canary-first: in testing, a failing migration stopped after 5 tenants instead of reaching all 1,000.',
    ],
    accent: 'moss',
    featured: true,
    category: 'Backend & Cloud',
  },
  {
    num: '03',
    title: 'Photo Album Search',
    tagline: 'Natural-language search for photos',
    description:
      'Enabled plain-English photo search by tagging uploads with Rekognition, indexing the labels in OpenSearch and parsing queries with a Lex bot. Every push deploys the 2 Lambdas and the frontend through CodePipeline, with the stack defined in CloudFormation.',
    stack: ['Python', 'AWS Lambda', 'Lex', 'Rekognition', 'OpenSearch', 'CloudFormation'],
    year: '2026',
    github: 'https://github.com/Khushi140303/photo-album-search',
    accent: 'sky',
    category: 'Backend & Cloud',
  },
  {
    num: '04',
    title: 'Dining Concierge Chatbot',
    tagline: 'Serverless restaurant recommendation chatbot',
    description:
      'Recommended restaurants from 1,200 Yelp listings across 6 cuisines with a serverless Lex chatbot. Requests go through SQS to a worker Lambda that picks matches from OpenSearch and DynamoDB and emails them with SES.',
    stack: ['Python', 'AWS Lambda', 'Lex', 'SQS', 'DynamoDB', 'OpenSearch', 'SES'],
    year: '2026',
    github: 'https://github.com/Khushi140303/cloud-hw1-dining-concierge',
    accent: 'violet',
    category: 'Backend & Cloud',
  },
  {
    num: '05',
    title: 'FinDash',
    tagline: 'GraphRAG Q&A over SEC filings',
    description:
      'NYU capstone. Raised correct, cited answers on 40 analyst questions from 35% (GPT-4o-mini alone) to 85% by co-building GraphRAG across Qdrant search, a Neo4j entity graph and MongoDB metadata. Also built the React frontend and the chat router with a feature flag and fallback.',
    stack: ['Python', 'Django', 'React', 'Neo4j', 'Qdrant', 'Azure OpenAI'],
    year: '2026',
    github: 'https://github.com/Khushi140303/findash-showcase',
    how: [
      'Qdrant finds filing passages that match the question; a Neo4j graph links companies to their filings so two-filing questions can be answered; MongoDB holds each filing\'s company, date and type.',
      'A chat router sends filing questions to GraphRAG and everything else to a general chatbot. If no filing matches, it says so instead of guessing.',
      'GraphRAG sits behind a feature flag (FILING_GRAPH_ENABLED), so it can be turned off with one setting.',
      'Measured on 40 analyst questions graded by 2 people (95% agreement): 85% correct with the right filing cited, vs. 35% for GPT-4o-mini alone.',
    ],
    accent: 'violet',
    featured: true,
    category: 'AI & Full-Stack',
  },
  {
    num: '06',
    title: 'Vouch',
    tagline: 'Scam detection for recruiter emails',
    description:
      'One-day hackathon. Flagged job-offer and recruiter-email scams inside Gmail and Slack, passing the team\'s 14/14 end-to-end checks, by building the Manifest V3 Chrome extension and the Slack bot on the team\'s FastAPI service.',
    stack: ['JavaScript', 'Chrome Extension', 'Slack Bolt', 'FastAPI', 'Python'],
    year: '2026',
    github: 'https://github.com/Khushi140303/Vouch',
    accent: 'ember',
    featured: true,
    category: 'AI & Full-Stack',
  },
  {
    num: '07',
    title: 'MovieMate',
    tagline: 'Movie watchlists, reviews and search',
    description:
      'Full-stack JavaScript app for tracking movies, with watchlists, reviews and secure sign-in, pulling movie metadata from the OMDb API.',
    stack: ['Express.js', 'MongoDB', 'Mongoose', 'Passport.js', 'OMDb API'],
    year: '2025',
    github: 'https://github.com/Khushi140303/MovieMate',
    accent: 'ember',
    category: 'AI & Full-Stack',
  },
  {
    num: '08',
    title: 'Does Money Buy Wins?',
    tagline: 'Payroll versus winning across three leagues',
    description:
      'Quantified payroll as a significant but modest predictor of winning (R² 0.08 to 0.13, p < 0.001) across 1,494 NBA, NFL and MLB team-seasons by running OLS regressions and shipping a 5-view Plotly Dash app with an LLM chat helper.',
    stack: ['Python', 'Pandas', 'statsmodels', 'Plotly Dash', 'Groq'],
    year: '2026',
    github: 'https://github.com/Khushi140303/sports-viz-final',
    accent: 'violet',
    featured: true,
    category: 'Data & ML',
  },
  {
    num: '09',
    title: 'WTI Crude Oil Direction',
    tagline: 'Predicting next-day oil price direction',
    description:
      'Benchmarked 4 classifiers (SVM, KNN, neural net, ARIMAX) for next-day WTI crude oil direction on 61 lagged-price and macro features, with SVM generalizing best at 53.2% test accuracy, by running 5-fold time-series cross-validation.',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'ARIMAX', 'Pandas'],
    year: '2026',
    accent: 'moss',
    featured: true,
    category: 'Data & ML',
  },
  {
    num: '10',
    title: 'Brooklyn Real Estate Dashboard',
    tagline: 'Interactive map of property sales',
    description:
      'Interactive Plotly Dash dashboard on NYC Rolling Sales data, with 99th-percentile outlier handling so a few extreme sales do not distort the picture. Deployed on Render.',
    stack: ['Python', 'Pandas', 'Plotly Dash', 'Render'],
    year: '2026',
    github: 'https://github.com/Khushi140303/mp2-brooklyn-dashboard',
    live: 'https://mp2-brooklyn-dashboard.onrender.com',
    accent: 'sky',
    category: 'Data & ML',
  },
  {
    num: '11',
    title: 'E-commerce Data Pipeline',
    tagline: 'Spark processing of 1.07M transactions',
    description:
      'Distributed Scala/Spark pipeline on Google Cloud Dataproc and HDFS that processes the 1.07M-row UCI Online Retail II dataset.',
    stack: ['Scala', 'Apache Spark', 'Dataproc', 'HDFS', 'GCP'],
    year: '2024',
    github: 'https://github.com/Khushi140303/ecommerce-customer-segmentation',
    accent: 'moss',
    category: 'Data & ML',
  },
  {
    num: '12',
    title: 'Emotion Detection from Audio',
    tagline: 'CNN classifying emotions in speech',
    description:
      'Reached 86% validation accuracy (vs. 14% chance) on 7 emotions across 7,400 clips by training a CNN on audio spectrograms with 5-fold cross-validation and pitch-shift and time-stretch augmentation.',
    stack: ['Python', 'Keras', 'TensorFlow', 'Librosa'],
    year: '2024',
    accent: 'sky',
    category: 'Data & ML',
  },
];

export const projectGroups: Project['category'][] = ['Backend & Cloud', 'AI & Full-Stack', 'Data & ML'];
