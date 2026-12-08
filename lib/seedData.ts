import { SkillDoc, ProjectDoc, ExperienceDoc, EducationDoc, CertificationDoc, ActivityDoc } from './types';

// Sourced from Devendra's resume (2026). Used two ways:
//  1. Shown on the public site until Firebase has content (or if it can't be reached).
//  2. Pushed into Firestore via the admin panel's "Reset to resume content" button,
//     using the ids below so re-seeding overwrites instead of duplicating.

export const seedSkills: (SkillDoc & { id: string })[] = [
  { id: 'python', name: 'Python', level: 88, iconName: 'FaPython', color: '#3776AB', order: 10 },
  { id: 'sql', name: 'SQL (MySQL)', level: 88, iconName: 'BsFiletypeSql', color: '#4479A1', order: 20 },
  { id: 'powerbi', name: 'Power BI (DAX, Power Query)', level: 90, iconName: 'FaChartPie', color: '#F2C811', order: 30 },
  { id: 'zoho-analytics', name: 'Zoho Analytics', level: 80, iconName: 'SiZoho', color: '#E42527', order: 40 },
  { id: 'tableau', name: 'Tableau', level: 75, iconName: 'SiTableau', color: '#E97627', order: 50 },
  { id: 'excel', name: 'Advanced Excel', level: 90, iconName: 'FaFileExcel', color: '#217346', order: 60 },
  { id: 'genai', name: 'Generative AI / LLMs', level: 82, iconName: 'TbSparkles', color: '#A78BFA', order: 70 },
  { id: 'prompt', name: 'Prompt Engineering', level: 85, iconName: 'TbPrompt', color: '#22D3EE', order: 80 },
  { id: 'nl2sql', name: 'Text-to-SQL (NL2SQL)', level: 80, iconName: 'TbSql', color: '#2DD4BF', order: 90 },
  { id: 'ai-automation', name: 'AI Process Automation', level: 88, iconName: 'TbRobot', color: '#34D399', order: 100 },
  { id: 'workflow-automation', name: 'Workflow Automation', level: 85, iconName: 'FaCogs', color: '#60A5FA', order: 110 },
  { id: 'ml', name: 'Machine Learning', level: 80, iconName: 'FaBrain', color: '#F472B6', order: 120 },
  { id: 'scikit-learn', name: 'Scikit-learn', level: 78, iconName: 'SiScikitlearn', color: '#F7931E', order: 130 },
  { id: 'tensorflow', name: 'TensorFlow / Keras', level: 55, iconName: 'SiTensorflow', color: '#FF6F00', order: 140 },
  { id: 'pandas', name: 'Pandas', level: 88, iconName: 'SiPandas', color: '#150458', order: 150 },
  { id: 'numpy', name: 'NumPy', level: 82, iconName: 'SiNumpy', color: '#4DABCF', order: 160 },
  { id: 'plotly', name: 'Matplotlib / Seaborn / Plotly', level: 80, iconName: 'SiPlotly', color: '#3F4F75', order: 170 },
  { id: 'fastapi', name: 'FastAPI', level: 72, iconName: 'SiFastapi', color: '#009688', order: 180 },
  { id: 'streamlit', name: 'Streamlit', level: 80, iconName: 'SiStreamlit', color: '#FF4B4B', order: 190 },
  { id: 'eda', name: 'EDA & Statistics', level: 85, iconName: 'FaChartLine', color: '#FB923C', order: 200 },
  { id: 'npd', name: 'NPD & RFQ Management', level: 85, iconName: 'FaIndustry', color: '#94A3B8', order: 210 },
  { id: 'git', name: 'Git & GitHub', level: 75, iconName: 'SiGit', color: '#F05032', order: 220 },
];

export const seedProjects: (ProjectDoc & { id: string })[] = [
  {
    id: 'nl2sql',
    title: 'Natural Language to SQL (NL2SQL) System',
    description:
      'An end-to-end system that turns plain-English questions into SQL using LLM APIs (Groq – LLaMA), runs them on SQLite and returns live results through a FastAPI backend.',
    iconName: 'TbSql',
    techIcons: [
      { name: 'Python', iconName: 'FaPython' },
      { name: 'FastAPI', iconName: 'SiFastapi' },
      { name: 'LLaMA (Groq)', iconName: 'TbBrain' },
      { name: 'SQLite', iconName: 'SiSqlite' },
    ],
    details: [
      'Structured prompts with validation rules for accurate SQL and no invalid queries',
      'FastAPI backend that generates SQL, executes it and returns real-time results',
      'Secure pipeline with environment-based API keys and robust error handling',
    ],
    repoUrl: 'https://github.com/Devenzz?tab=repositories',
    order: 10,
  },
  {
    id: 'loan-credit-risk',
    title: 'Loan Credit Risk Prediction',
    description:
      'Credit risk model trained on 32,581 records and 12 features, served through an interactive Streamlit dashboard for real-time predictions.',
    iconName: 'FaMoneyBillWave',
    techIcons: [
      { name: 'Python', iconName: 'FaPython' },
      { name: 'Random Forest', iconName: 'FaSitemap' },
      { name: 'EDA', iconName: 'FaChartBar' },
      { name: 'Streamlit', iconName: 'SiStreamlit' },
    ],
    details: [
      'EDA to find the feature correlations that drive risk classification',
      'Random Forest model with 93% accuracy via cross-validation and hyperparameter tuning',
      'Streamlit dashboard for live predictions and dynamic visualisation',
    ],
    liveUrl: 'https://drive.google.com/drive/folders/1ydagXnjAjDOcxu1cR-Z-Pb9Nf39dCkb9?usp=sharing',
    order: 20,
  },
  {
    id: 'flipkart-sentiment',
    title: 'Flipkart Review Sentiment Prediction',
    description: 'NLP sentiment classifier on 8,508 Flipkart reviews that predicts positive or negative sentiment in a Streamlit app.',
    iconName: 'TbMessageChatbot',
    techIcons: [
      { name: 'Python', iconName: 'FaPython' },
      { name: 'NLP', iconName: 'TbMessageChatbot' },
      { name: 'Scikit-learn', iconName: 'SiScikitlearn' },
      { name: 'Streamlit', iconName: 'SiStreamlit' },
    ],
    details: [
      'Text preprocessing and EDA on real customer reviews',
      'Compared Logistic Regression, Random Forest and SVM on TF-IDF features',
      'Linear SVM chosen by F1 score and deployed as a real-time web app',
    ],
    repoUrl: 'https://github.com/Devenzz/flipkart-review-sentiment-analysis',
    order: 30,
  },
  {
    id: 'telecom-churn',
    title: 'Telecom Customer Churn Analysis',
    description: 'Power BI analysis of 7,000+ telecom records that surfaced a 27% churn rate and the customer segments putting revenue at risk.',
    iconName: 'FaChartPie',
    techIcons: [
      { name: 'Power BI', iconName: 'FaChartPie' },
      { name: 'DAX', iconName: 'FaDatabase' },
      { name: 'Power Query', iconName: 'FaFilter' },
    ],
    details: [
      'Cleaned and shaped the churn dataset in Power Query',
      'Interactive dashboards with DAX KPIs for tenure, billing and service usage',
      'Data-driven retention strategies for high-risk segments',
    ],
    repoUrl: 'https://github.com/Devenzz/Telecom-Customer-Churn-Analysis',
    order: 40,
  },
];

export const seedExperiences: (ExperienceDoc & { id: string })[] = [
  {
    id: 'rgk-group',
    title: 'Data Analyst & Business Analyst | AI Process Automation',
    company: 'RGK Group of Industries - Rajkot · Reporting to the Managing Director',
    period: 'June 2026 - Present',
    description:
      'Business and data analysis in a manufacturing conglomerate: NPD and RFQ coordination, executive reporting, and replacing repetitive manual work with automated, AI-assisted workflows.',
    iconName: 'FaChartBar',
    companyIconName: 'FaIndustry',
    skills: [
      { name: 'Python', iconName: 'FaPython' },
      { name: 'SQL', iconName: 'BsFiletypeSql' },
      { name: 'Power BI', iconName: 'FaChartPie' },
      { name: 'Zoho Analytics', iconName: 'SiZoho' },
      { name: 'LLM Automation', iconName: 'TbRobot' },
      { name: 'NPD & RFQ', iconName: 'FaIndustry' },
    ],
    achievements: [
      'Built AI-assisted automation that extracts, classifies and summarises customer RFQs, emails and documents into structured data',
      'Converted manual RFQ tracking, costing and reporting processes into end-to-end automated workflows',
      'Scheduled Python scripts and data pipelines that refresh reports and dashboards with no manual work',
      'Applied LLM automation (prompt engineering, Text-to-SQL) to speed up data querying and document handling',
      'Coordinated NPD review meetings with customers and engineering, flagging risks early to reduce delays',
      'Managed the end-to-end RFQ cycle, improving turnaround time and the technical review cycle',
      'Dashboards in Power BI, Zoho Analytics and Tableau that improved reporting efficiency by ~30%',
      'Tracked projects planned-vs-actual and reported project health directly to the Managing Director',
    ],
    order: 10,
  },
];

export const seedEducation: (EducationDoc & { id: string })[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Application (MCA) — Data Science with Generative AI',
    institution: 'Matoshri College of Engineering & Research Centre, Nashik, Maharashtra',
    year: '2025 - Present',
    description: 'CGPA: 7.28',
    iconName: 'MdEngineering',
    achievements: ['Specialization: Data Science with Generative AI'],
    order: 10,
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'K.K. Wagh Arts, Commerce, Science and Computer Science College, Nashik, Maharashtra',
    year: '2022 - 2025',
    description: 'CGPA: 8.39',
    iconName: 'IoSchoolOutline',
    achievements: [],
    order: 20,
  },
];

export const seedActivities: (ActivityDoc & { id: string })[] = [];

export const seedCertifications: (CertificationDoc & { id: string })[] = [
  {
    id: 'innomatics',
    title: 'Python, SQL, Machine Learning, Power BI & EDA (2025)',
    issuer: 'Innomatics Research Labs',
    iconName: 'FaCertificate',
    order: 10,
  },
  {
    id: 'nasscom',
    title: 'Advanced Data Science with Python (2026)',
    issuer: 'Nasscom IT',
    iconName: 'FaAward',
    order: 20,
  },
];
