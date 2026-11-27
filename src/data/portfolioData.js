export const PROFILE = {
  name: 'Paolo Desiderio',
  shortBrand: 'P.DESIDERIO',
  role: 'Cybersecurity & Software Engineering',
  focus: 'Privacy-Preserving Technologies',
  location: 'Naples, Italy',
  email: 'paolodp004@gmail.com',
  github: 'https://github.com/PaoloDes04',
  linkedin: 'https://www.linkedin.com/in/paolo-desiderio-9979b9394/',
  cvFilename: 'Paolo_Desiderio_Cybersecurity_CV.pdf',
  headline: 'Engineering Secure Systems & Privacy-Preserving AI.',
  summary:
    'Computer Engineering & Cybersecurity candidate at University of Naples Parthenope with experimental research in Federated Learning, Fully Homomorphic Encryption (CKKS), applied ML threat detection, and award-winning mobile & full-stack development.',
  highlights: [
    { label: 'CKKS Fidelity', value: '10⁻⁸ ε_max', detail: 'Zero accuracy loss in FHE' },
    { label: 'ML Threat Accuracy', value: '96%+', detail: '48-feature URL classifier' },
    { label: 'Award Winner', value: '1st Place', detail: 'Best App Award 2026' },
    { label: 'English Level', value: 'CEFR C2', detail: 'British Council Certified' },
  ],
};

export const RESEARCH_SPOTLIGHT = {
  eyebrow: 'B.Sc. Thesis & Network Security Lab Internship · 2025 – 2026',
  title: 'Federated Learning & Fully Homomorphic Encryption (CKKS)',
  lab: 'Network Security Research Laboratory — Università degli Studi di Napoli "Parthenope"',
  supervisor: 'Prof. Salvatore D\'Antonio',
  thesisTitle:
    '"Analysis and Evaluation of the Integration between Federated Learning and Homomorphic Encryption"',
  description:
    'Designed and benchmarked a privacy-preserving Horizontal Federated Learning (HFL) pipeline across 10 cross-silo clients with Non-IID data distributions, enabling blind FedAvg weight aggregation on an untrusted server without ever decrypting model parameters.',
  pipelineSteps: [
    {
      step: '01',
      title: 'Zero-Trust Orchestration',
      detail: 'PySyft Data Owner / Data Scientist boundaries across 10 Non-IID MNIST silos.',
    },
    {
      step: '02',
      title: 'Tensor Chunking Engine',
      detail: 'Custom flattening & packing engine overcoming CKKS n/2 polynomial ring slot limits.',
    },
    {
      step: '03',
      title: 'Blind FedAvg Aggregation',
      detail: 'OpenMined TenSEAL (CKKS) encrypted summation with constant ~0.247s decryption.',
    },
    {
      step: '04',
      title: 'Adversarial Threat Modeling',
      detail: 'Simulated Gaussian noise model poisoning, mapping the privacy-vs-defense trade-off.',
    },
  ],
  metrics: [
    { label: 'Weight Deviation', value: '≈ 10⁻⁸', note: '100% Softmax fidelity preserved' },
    { label: 'Client Encryption', value: '~0.96 s', note: 'Linear scaling (3, 5, 10 clients)' },
    { label: 'Server Aggregation', value: '~0.25 s', note: 'Minimal blind homomorphic overhead' },
    { label: 'Modulus Degrees', value: '4096 – 16384', note: '+49% latency / 66 KB → 835 KB' },
  ],
  stack: ['Python', 'PySyft', 'TenSEAL (CKKS)', 'TensorFlow / Keras', 'NumPy', 'Matplotlib'],
};

export const PROJECTS = [
  {
    id: 'redpal',
    category: 'software',
    badge: 'iOS Game · Apple Foundation',
    year: '2025',
    title: 'RedPal — Native iOS 2D Arcade & Combat Game',
    subtitle: 'SpriteKit Physics, Boss Battles & Pixel-Art Architecture',
    description:
      'Action-arcade iOS game built natively during the Apple Foundation Program (80h). Players control Tomy, a tomato warrior, across four modular SpriteKit scenes with dynamic touch-slicing physics, particle emitters, and state-driven boss combat.',
    highlights: [
      '4 interactive scenes: Slicer Arcade, Boss Battle Arena, Training Ground & Relax mode',
      'Real-time boss state machine with health bars, attack telegraphing & collision physics',
      'Retro pixel-art visual identity with custom typography and MVVM scene orchestration',
    ],
    stack: ['Swift 5+', 'SwiftUI', 'SpriteKit', 'Xcode', 'MVVM'],
    accent: 'rose',
    visualTag: 'SCENE_ENGINE // SPRITEKIT',
    github: 'https://github.com/PaoloDes04/RedPal',
  },
  {
    id: 'url-threat-ml',
    category: 'security',
    badge: 'Threat Intelligence & ML',
    year: '2026',
    title: 'AI URL Security & Threat Classifier',
    subtitle: '48-Feature Lexical Analysis & Real-Time Scoring',
    description:
      'Academic machine learning research pipeline engineered to identify previously unseen malicious URLs that evade static blocklists. Trained on 10,000 labeled samples using multi-dimensional structural and lexical feature extraction.',
    highlights: [
      'Random Forest ensemble (50 estimators) achieving 96%+ test accuracy',
      'Asymmetric threshold tuning optimized to minimize False Negatives',
      'Interactive Gradio security analytics UI computing live probabilities via predict_proba',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Gradio'],
    accent: 'cyan',
    visualTag: 'CLASSIFIER // 48 FEATURES',
    github: 'https://github.com/PaoloDes04/URL-Phishing-Detection-ML',
    secondaryLink: {
      label: 'Dataset Reference',
      url: 'https://www.kaggle.com/datasets/shashwatwork/phishing-dataset-for-machine-learning',
    },
  },
  {
    id: 'softwaresicuro',
    category: 'security',
    badge: 'Cryptography & Auditing',
    year: '2026',
    title: 'Softwaresicuro — Credential Entropy Analyzer',
    subtitle: 'Shannon Entropy & Brute-Force Complexity Auditing',
    description:
      'Credential security auditing tool created for the university Computer Security examination. Evaluates password resilience against automated dictionary attacks, keyboard walks, and offline brute-force cracking.',
    highlights: [
      'Algorithmic Shannon information entropy calculation and search-space estimation',
      'Rule-based heuristic parser detecting sequences, repetitions & leaked patterns',
      'Actionable credential hardening feedback for secure password policy enforcement',
    ],
    stack: ['Python 3.13', 'Information Entropy', 'Security Heuristics'],
    accent: 'emerald',
    visualTag: 'AUDIT // SHANNON ENTROPY',
    github: 'https://github.com/PaoloDes04/Softwaresicuro',
  },
  {
    id: 'askos-platform',
    category: 'software',
    badge: 'RBAC Full-Stack System',
    year: '2026',
    title: 'Askos Tours Enterprise Management System',
    subtitle: 'Least-Privilege Governance & Booking Information System',
    description:
      'Full-stack web information system architected for a tour operator, enforcing strict Role-Based Access Control (RBAC) across Admin, Staff (Guides & Drivers), and Client workflows with hardened data integrity.',
    highlights: [
      'Strict RBAC isolation enforcing least-privilege access across all user dashboards',
      'Tax ID authentication, session security & parameterized SQLi-safe database queries',
      'Language-filtered tour scheduling, booking validation & verified post-tour reviews',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'SQLite', 'JavaScript'],
    accent: 'sky',
    visualTag: 'ACCESS // RBAC ENFORCED',
    github: 'https://github.com/PaoloDes04/Project_databases',
  },
  {
    id: 'stick-and-roll',
    category: 'software',
    badge: 'Best App Award Winner',
    year: '2026',
    title: 'Stick&Roll — Multi-Device watchOS / tvOS App',
    subtitle: '1st Place "Alfredo Petrosino" Best App Award',
    description:
      'Cross-platform watchOS and tvOS application engineered within a multidisciplinary team during the Apple Foundation Program Advanced track, recognized for technical architecture and agile teamwork.',
    highlights: [
      'Awarded 1st Place Best App Award "Alfredo Petrosino" & Best Team Work Organization',
      'Led Git versioning workflows, sprint coordination & SwiftUI state management',
      'Designed strictly to Apple Human Interface Guidelines for wrist and living-room UX',
    ],
    stack: ['Swift', 'SwiftUI', 'watchOS', 'tvOS', 'Apple HIG'],
    accent: 'amber',
    visualTag: 'AWARD // 1ST PLACE 2026',
    externalLink: {
      label: 'View Award Certificate',
      url: 'https://drive.google.com/file/d/1FSS0QvNY-byh-7UN-xptBaZxIGd-sz36/view?usp=sharing',
    },
  },
];

export const EDUCATION = [
  {
    period: '2023 – 2026',
    status: 'Pending Defense · 2026',
    degree: 'B.Sc. in Computer Engineering & Computer Science for Cybersecurity (L-8)',
    institution: 'Università degli Studi di Napoli "Parthenope"',
    location: 'Naples, Italy',
    description:
      'Thesis on Privacy-Preserving Federated Learning & Homomorphic Encryption under Prof. Salvatore D\'Antonio. Core coursework in Network Security, Cryptography, Distributed Systems, OS, Databases & Algorithms.',
  },
  {
    period: '2018 – 2023',
    status: 'Graduated · 82/100',
    degree: 'Technical High School Diploma in Computer Science & Telecommunications',
    institution: 'I.I.S. Antonio Pacinotti',
    location: 'Scafati (Salerno), Italy',
    description:
      'Five-year technical curriculum covering TCP/IP network architecture, routing protocols, systems programming, hardware, and telecommunications.',
  },
];

export const CERTIFICATIONS_AND_WORK = [
  {
    period: 'June 2026',
    badge: 'Academic Honor',
    accent: 'amber',
    title: 'Best App Award "Alfredo Petrosino" & Best Team Work Organization',
    org: 'Apple Foundation Program & Parthenope · Conferred by Prof. Angelo Ciaramella',
    points: [
      '1st place among multidisciplinary teams for engineering the Stick&Roll watchOS/tvOS app.',
      'Commended for agile sprint organization, Git collaboration, and modular code quality.',
    ],
    links: [
      {
        label: 'Award Certificate',
        url: 'https://drive.google.com/file/d/1FSS0QvNY-byh-7UN-xptBaZxIGd-sz36/view?usp=sharing',
      },
    ],
  },
  {
    period: '2025 – 2026',
    badge: '240 Hours Certified',
    accent: 'emerald',
    title: 'Apple Foundation Program — Basic (80h) & Advanced (160h)',
    org: 'Università degli Studi di Napoli "Parthenope"',
    points: [
      'Mastered Swift, SwiftUI, SpriteKit, watchOS/tvOS development, and Apple HIG principles.',
      'Built and shipped native collaborative prototypes (RedPal, Stick&Roll) in agile sprints.',
    ],
    links: [
      {
        label: 'Basic Certificate (80h)',
        url: 'https://drive.google.com/file/d/1VoqzZSsImhyWdMHW-MV1SSDx2ReZfY0P/view?usp=drive_link',
      },
      {
        label: 'Advanced Certificate (160h)',
        url: 'https://drive.google.com/file/d/1n6GxIesDRXbm_nhlDz-vpFStSjQGQyhb/view?usp=drive_link',
      },
    ],
  },
  {
    period: 'Summer 2023 & On-Call',
    badge: 'Work Experience',
    accent: 'cyan',
    title: 'Tour Greeter & Operations Assistant',
    org: 'Askos Tours · Archaeological Park of Pompeii, Italy',
    points: [
      'Delivered daily front-line support, group logistics, and orientation for international visitors.',
      'Operated continuously in bilingual English/Italian workflows with rapid on-site problem solving.',
    ],
    links: [],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Security & Cryptography',
    accent: 'cyan',
    items: [
      'Fully Homomorphic Encryption (CKKS)',
      'Privacy-Preserving ML (PPML)',
      'Federated Learning (FedAvg)',
      'Threat Modeling & Model Poisoning',
      'Role-Based Access Control (RBAC)',
      'JWT & MFA Concepts',
      'Shannon Entropy Auditing',
      'Nmap Network Scanning',
    ],
  },
  {
    title: 'AI & Machine Learning',
    accent: 'emerald',
    items: [
      'PySyft',
      'OpenMined TenSEAL',
      'Zama Concrete-ML',
      'Scikit-learn (Random Forest)',
      'TensorFlow / Keras (CNNs)',
      'Pandas & NumPy',
      'Matplotlib',
      'Gradio',
    ],
  },
  {
    title: 'Languages & Frameworks',
    accent: 'sky',
    items: [
      'Python (Django, ML, Crypto)',
      'Swift & SwiftUI (iOS / watchOS / tvOS)',
      'SpriteKit',
      'SQL (PostgreSQL, SQLite)',
      'JavaScript (ES6+, React, Vite)',
      'Kotlin (Android SDK)',
      'Bash / Shell Scripting',
    ],
  },
  {
    title: 'Systems, DevOps & Languages',
    accent: 'amber',
    items: [
      'Linux / Unix Environment',
      'Git & GitHub',
      'Docker Fundamentals',
      'Xcode & Android Studio',
      'PyCharm & Jupyter / Colab',
      'Agile (Scrum, Kanban)',
      'Italian (Native)',
      'English (C2 Mastery · British Council)',
    ],
  },
];
