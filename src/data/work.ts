export interface Job { role: string; company: string; period: string; note?: string; points: string[]; tools: string }

export const JOBS: Job[] = [
  {
    role: 'Senior Consultant, AI/ML',
    company: 'KPMG Middle East',
    period: 'Jun 2026 to now',
    note: 'On secondment from Taseer Hadi Khalid & Co. (THK), which was KPMG in Pakistan until October 2026.',
    points: [
      'Lead a digital finance transformation programme for member firms across EMA, from architecture through to delivery on Databricks. Presented the solution to the KPMG Middle East executive committee.',
      'Design and ship agentic AI applications and custom LLM workflows that run in production.',
      'Worked with the advisory team on an agentic platform that studies spending trends for public and private clients and recommends where to cut costs.',
      'Built the AI Office Management System, used for task management, tracking and stakeholder reporting.',
    ],
    tools: 'Databricks, Python, Azure, LLMs, agentic frameworks, Power Platform',
  },
  {
    role: 'Associate Data Scientist II',
    company: 'VentureDive',
    period: 'Jan 2026 to May 2026',
    points: [
      'Built a computer vision pipeline that checks shop shelves for retail compliance, using YOLO and EfficientNet, with DeepLSD to straighten photos taken at an angle.',
      'Kept vision models for FMCG clients above 85% accuracy on messy, real-world field photos.',
      'Reduced operational risk for Middle Eastern call centres through root-cause and calibration analysis.',
    ],
    tools: 'YOLO, EfficientNet, DeepLSD, Python',
  },
  {
    role: 'Associate Data Scientist I',
    company: 'VentureDive',
    period: 'Feb 2025 to Dec 2025',
    points: [
      'Architected a personalised recommender for a top Middle Eastern bank. Conversions tripled in the first month.',
      'Engineered prompt pipelines for multi-agent LLM systems on Claude Sonnet and Haiku, reaching over 85% extraction accuracy.',
      'Built and maintained credit risk models with an 80% F1 score.',
    ],
    tools: 'Python, Claude Sonnet, Claude Haiku',
  },
  {
    role: 'Research Assistant',
    company: 'Marine and Aerial Robotics Lab',
    period: 'Mar 2023 to Mar 2024',
    points: ['Researched real-time operating system kernels and ported FreeRTOS to Renesas RH850 automotive microcontrollers.'],
    tools: 'FreeRTOS, Renesas RH850, C',
  },
]

export interface Project { name: string; text: string; tools: string; link?: string; linkText?: string }

export const PROJECTS: Project[] = [
  {
    name: 'financeOS',
    text: 'A command centre for a finance department. An AI analyst answers questions with cited figures, and models predict late payments, flag odd ones and forecast cash. All the data is synthetic.',
    tools: 'Python, gradient boosting, SARIMA, Monte Carlo, knowledge graph',
    link: 'https://financeos-tan.vercel.app', linkText: 'Open the demo',
  },
  {
    name: 'Security Heatmap',
    text: 'Turns raw incident reports into a live risk map for an energy operator with field sites in high-risk regions. It reads messy spreadsheets in the browser and raises rule-based alerts.',
    tools: 'React, TypeScript, geospatial analysis',
    link: 'https://security-heatmap-demo.vercel.app', linkText: 'Open the demo',
  },
  {
    name: 'Crop recommendation lab',
    text: 'Picks one of 22 crops from four cheap soil tests, and works out which single test is worth paying for (potassium). You can train all six models live in your browser.',
    tools: 'scikit-learn, TypeScript, Web Workers',
    link: 'https://data-science-portfolio-rust.vercel.app/projects/predictive_modeling_for_agriculture', linkText: 'Train a model',
  },
  {
    name: 'Data Science Lab',
    text: 'My data science portfolio, where each notebook is rebuilt as something you can poke at instead of a page of static charts.',
    tools: 'Python, pandas, TypeScript',
    link: 'https://data-science-portfolio-rust.vercel.app/', linkText: 'Visit the lab',
  },
  {
    name: 'BAIONICS',
    text: 'My undergraduate final project: controlling a robotic arm with brain signals. A small 1-D CNN on the edge device told six EEG signals apart with 88% accuracy.',
    tools: 'EEG, 1-D CNN, edge inference',
  },
  {
    name: 'Al Khaata',
    text: 'Inventory management by voice, in Urdu. You talk to it, it writes the SQL and talks back.',
    tools: 'Urdu speech-to-text and text-to-speech, SQL, Python',
  },
  {
    name: 'Osillation',
    text: 'Website for a software and AI engineering studio, redesigned to be minimal and animation-led, with a technical SEO build-out.',
    tools: 'Next.js, React, Framer Motion',
    link: 'https://osillation.com/', linkText: 'Visit the site',
  },
  {
    name: 'MTFMS',
    text: 'Product website for Osillation’s fleet platform: live GPS tracking, fuel analytics and driver scoring for transport and energy operators.',
    tools: 'Product copy, front-end, IoT telematics',
    link: 'https://mtfms.osillation.com', linkText: 'Visit the site',
  },
  {
    name: 'Indiee',
    text: 'Website for a one-person game studio from Pakistan, its mascot Dee and its first game, Last Lantern. No cookies, no trackers.',
    tools: 'HTML, CSS, JavaScript',
    link: 'https://indieegames.github.io/', linkText: 'Visit the site',
  },
]

export const PAPERS = [
  {
    title: 'Progressive Multi-Ancestor Bit-Depth Distillation',
    link: 'https://arxiv.org/abs/2610.04100',
    meta: 'arXiv, October 2026. Submitted to ICASSP 2027, under review.',
    authors: 'With Osama Ahmad, Zubair Khalid and Murtaza Taj',
    text: 'Shrinks a neural network step by step, from 32-bit numbers down to 2-bit ones. Every larger version it passes through stays on as a teacher for the next. On CIFAR-100 it gained 1.06% on a 2-bit ResNet-18 over earlier compression methods.',
  },
  {
    title: 'Hardware-Aware Quantum Support Vector Machines',
    link: 'https://arxiv.org/abs/2604.07856',
    meta: 'arXiv, April 2026.',
    authors: 'With Ali Raza Haider, Hanzla Khan and Muhammad Faryad',
    text: 'A genetic algorithm evolves quantum circuits using only the gates IBM’s Torino processor runs natively. The best one needs 12 gates and reaches 91.23% on a breast cancer dataset, about 27 points above a hand-made circuit.',
  },
]

export const AWARDS = [
  {
    title: '5th in the world, RoboRacer Sim Racing League',
    meta: 'IROS 2026, with Team BARQ Racing',
    link: 'https://autodrive-ecosystem.github.io/competitions/roboracer-sim-racing-iros-2026/',
    text: 'Planning, perception and race-line control for a fast autonomous car, against more than 50 international teams. We qualified 4th.',
  },
  {
    title: 'Top 10 finalist, MIT hackathon',
    meta: 'Virtue Foundation, 2025',
    text: 'Picked from over 3,000 participants for an agentic RAG system that finds medical deserts, places with too little healthcare.',
  },
]

export const EDUCATION = [
  {
    title: 'MS Artificial Intelligence',
    meta: 'LUMS, 2024 to 2026',
    text: 'Thesis: Progressive Multi-Ancestor Bit-Depth Distillation. Courses included LLM systems, AI for edge devices, quantum machine learning and robotics.',
  },
  {
    title: 'BS Electrical Engineering',
    meta: 'FAST NUCES, 2020 to 2024',
    text: 'Final project: BAIONICS, a brain-computer interface that controls a robotic arm. Courses included embedded systems, signals, control and applied machine learning.',
  },
]
