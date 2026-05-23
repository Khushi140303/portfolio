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
    title: 'MovieMate',
    tagline: 'Personalized movie tracking & recommendations',
    description:
      'Full-stack JavaScript app for tracking movies with watchlists, review submissions, and secure authentication. Recommendation logic leverages user interaction signals and OMDb metadata for behavior-aware suggestions.',
    stack: ['Express.js', 'MongoDB', 'Mongoose', 'Passport.js', 'OMDb API'],
    year: '2025',
    github: 'https://github.com/Khushi140303/MovieMate',
    accent: 'ember',
    featured: true,
    category: 'Full-Stack',
  },
  {
    num: '02',
    title: 'E-commerce Customer Segmentation',
    tagline: 'Distributed ETL pipeline at 2M+ records',
    description:
      'Built a distributed extract-transform-load pipeline in Scala using Apache Spark on Google Cloud Dataproc to process 2M+ e-commerce transactions stored in HDFS. RFM analysis identified high-value customer cohorts and improved targeting precision by ~20%.',
    stack: ['Scala', 'Apache Spark', 'Dataproc', 'HDFS', 'GCP'],
    year: '2024',
    github: 'https://github.com/Khushi140303/ecommerce-customer-segmentation',
    accent: 'moss',
    featured: true,
    category: 'Systems',
  },
  {
    num: '03',
    title: 'Brooklyn Dashboard',
    tagline: 'Interactive data viz for NYC borough metrics',
    description:
      'Python-powered dashboard visualizing Brooklyn-centric urban data. Custom charts, interactive filters, and a clean information hierarchy designed for fast exploration.',
    stack: ['Python', 'Pandas', 'Plotly', 'Streamlit'],
    year: '2026',
    github: 'https://github.com/Khushi140303/mp2-brooklyn-dashboard',
    accent: 'sky',
    category: 'ML/Data',
  },
  {
    num: '04',
    title: 'Sports Visualization',
    tagline: 'Final project for Information Visualization',
    description:
      'Information-viz final project exploring sports data through a series of designed-from-scratch chart types. Emphasis on encoding decisions, narrative flow, and visual clarity.',
    stack: ['Python', 'D3 concepts', 'Matplotlib', 'Seaborn'],
    year: '2026',
    github: 'https://github.com/Khushi140303/sports-viz-final',
    accent: 'violet',
    category: 'ML/Data',
  },
  {
    num: '05',
    title: 'ExamBooker',
    tagline: 'Scheduling platform on AWS Lightsail',
    description:
      'Full-stack exam scheduling and registration platform with secure authentication (bcrypt), role-based access control for test takers, sponsors, and test centers. Normalized relational schema with SQL triggers and views handling seat allocation and concurrency.',
    stack: ['Flask', 'MySQL', 'AWS Lightsail', 'bcrypt'],
    year: '2025',
    accent: 'ember',
    featured: true,
    category: 'Full-Stack',
  },
  {
    num: '06',
    title: 'Emotion Detection from Audio',
    tagline: '86% validation accuracy on CREMA-D',
    description:
      'Convolutional Neural Network in Keras for emotion recognition from Mel spectrograms of audio signals. Achieved 86% validation accuracy on CREMA-D, with data augmentation via pitch shift, time-stretch, and noise. Explored a CNN+LSTM hybrid for temporal feature learning.',
    stack: ['Python', 'Keras', 'TensorFlow', 'Librosa'],
    year: '2024',
    accent: 'sky',
    category: 'ML/Data',
  },
  {
    num: '07',
    title: 'WTI Crude Oil Direction',
    tagline: 'Quantitative research from VIP project',
    description:
      'Binary classifiers (SVM, KNN, Neural Network, ARIMAX) for predicting WTI crude oil price direction. Macro-economic feature engineering with proper lag alignment, per-fold StandardScaler, and CV-only model selection. Followed by momentum strategy backtests (TSMOM, MAC).',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'ARIMAX', 'Pandas'],
    year: '2026',
    accent: 'moss',
    featured: true,
    category: 'Research',
  },
  {
    num: '08',
    title: 'FinDash',
    tagline: 'Financial dashboard with 3D globe hero',
    description:
      'Active developer on FinDash, a Django + React/TypeScript financial dashboard featuring a Three.js 3D globe hero, floating asset info panel, and a 65/35 split layout. The news feed uses rank-normalized color scaling for sentiment visualization. Live on Azure.',
    stack: ['Django', 'React', 'TypeScript', 'Three.js', 'Vite', 'Azure'],
    year: '2026',
    live: 'https://fin-dash.azurewebsites.net/',
    accent: 'violet',
    category: 'Full-Stack',
  },
];
