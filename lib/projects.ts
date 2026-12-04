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
  category: 'Full-Stack' | 'ML/Data' | 'Systems' | 'Research';
};

export const projects: Project[] = [
  {
    num: '01',
    title: 'FinDash',
    tagline: 'GraphRAG over 268 SEC filings',
    description:
      'NYU capstone, team of 6. Raised correct, cited answers on 40 analyst questions from 35% (GPT-4o-mini alone) to 85% by co-building GraphRAG across Qdrant search, a Neo4j entity graph and MongoDB metadata. Also built the React/TypeScript frontend and the chat router with a feature flag and fallback.',
    stack: ['Python', 'Django', 'React', 'TypeScript', 'Neo4j', 'Qdrant', 'Azure OpenAI'],
    year: '2026',
    github: 'https://github.com/Khushi140303/findash-showcase',
    accent: 'violet',
    featured: true,
    category: 'Full-Stack',
  },
  {
    num: '02',
    title: 'Multi-Tenant Database Service',
    tagline: 'One isolated database per tenant, on AWS',
    description:
      'Team of 3. Provisioned isolated SQLite databases in under 3 seconds and served 1,000 load-tested tenants at under 60 ms p95 by building a database-per-tenant service on AWS. Canary-first schema migrations stopped a failing change after 5 tenants in testing.',
    stack: ['Python', 'AWS Lambda', 'ECS Fargate', 'DynamoDB', 'Step Functions', 'SQLite'],
    year: '2026',
    github: 'https://github.com/boubinmj/multitenant-datastore',
    accent: 'moss',
    featured: true,
    category: 'Systems',
  },
  {
    num: '03',
    title: 'Job Board API',
    tagline: 'The backend behind GoElite\'s iOS and Android apps',
    description:
      'Delivered 5,000+ live job listings to GoElite\'s iOS and Android apps by building a Flask REST API on Cloud Run and Cloud SQL with 13 filters and full-text search, fed by a daily pipeline that vets 2,100+ postings a week.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Cloud Run', 'Cloud Scheduler', 'GCP'],
    year: '2026',
    github: 'https://github.com/Khushi140303/goelite-job-scraper',
    accent: 'sky',
    featured: true,
    category: 'Systems',
  },
  {
    num: '04',
    title: 'Vouch',
    tagline: 'A trust layer for hiring, built in one day',
    description:
      'Hackathon, team of 3. Flagged job-offer and recruiter-email scams inside Gmail and Slack, passing the team\'s 14/14 end-to-end checks, by building the Manifest V3 Chrome extension and the Slack bot on the team\'s FastAPI service.',
    stack: ['JavaScript', 'Chrome Extension', 'Slack Bolt', 'FastAPI', 'Python'],
    year: '2026',
    github: 'https://github.com/Khushi140303/Vouch',
    accent: 'ember',
    featured: true,
    category: 'Full-Stack',
  },
  {
    num: '05',
    title: 'Does Money Buy Wins?',
    tagline: 'Payroll vs. winning across three leagues',
    description:
      'Quantified payroll as a significant but modest predictor of winning (R² 0.08 to 0.13, p < 0.001) across 1,494 NBA, NFL and MLB team-seasons by running OLS regressions and shipping a 5-view Plotly Dash app with an LLM chat helper.',
    stack: ['Python', 'Pandas', 'statsmodels', 'Plotly Dash', 'Groq'],
    year: '2026',
    github: 'https://github.com/Khushi140303/sports-viz-final',
    accent: 'violet',
    featured: true,
    category: 'ML/Data',
  },
  {
    num: '06',
    title: 'Brooklyn Real Estate Dashboard',
    tagline: 'NYC rolling sales, explorable',
    description:
      'Interactive Plotly Dash dashboard on NYC Rolling Sales data, with 99th-percentile outlier handling so a few extreme sales do not distort the picture. Deployed on Render.',
    stack: ['Python', 'Pandas', 'Plotly Dash', 'Render'],
    year: '2026',
    github: 'https://github.com/Khushi140303/mp2-brooklyn-dashboard',
    live: 'https://mp2-brooklyn-dashboard.onrender.com',
    accent: 'sky',
    category: 'ML/Data',
  },
  {
    num: '07',
    title: 'WTI Crude Oil Direction',
    tagline: 'Quant research, NYU VIP',
    description:
      'Benchmarked 4 classifiers (SVM, KNN, neural net, ARIMAX) for next-day WTI crude oil direction on 61 lagged-price and macro features, with SVM generalizing best at 53.2% test accuracy, by running 5-fold time-series cross-validation.',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'ARIMAX', 'Pandas'],
    year: '2026',
    accent: 'moss',
    featured: true,
    category: 'Research',
  },
  {
    num: '08',
    title: 'MovieMate',
    tagline: 'Movie tracking with watchlists and reviews',
    description:
      'Full-stack JavaScript app for tracking movies, with watchlists, reviews and secure sign-in, pulling movie metadata from the OMDb API.',
    stack: ['Express.js', 'MongoDB', 'Mongoose', 'Passport.js', 'OMDb API'],
    year: '2025',
    github: 'https://github.com/Khushi140303/MovieMate',
    accent: 'ember',
    category: 'Full-Stack',
  },
  {
    num: '09',
    title: 'E-commerce Data Pipeline',
    tagline: 'Spark on 1.07M retail transactions',
    description:
      'Distributed Scala/Spark pipeline on Google Cloud Dataproc and HDFS that processes the 1.07M-row UCI Online Retail II dataset.',
    stack: ['Scala', 'Apache Spark', 'Dataproc', 'HDFS', 'GCP'],
    year: '2024',
    github: 'https://github.com/Khushi140303/ecommerce-customer-segmentation',
    accent: 'moss',
    category: 'Systems',
  },
  {
    num: '10',
    title: 'Emotion Detection from Audio',
    tagline: '86% validation accuracy on 7 emotions',
    description:
      'Reached 86% validation accuracy (vs. 14% chance) on 7 emotions across 7,400 clips by training a CNN on audio spectrograms with 5-fold cross-validation and pitch-shift and time-stretch augmentation.',
    stack: ['Python', 'Keras', 'TensorFlow', 'Librosa'],
    year: '2024',
    accent: 'sky',
    category: 'ML/Data',
  },
];
