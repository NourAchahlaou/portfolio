export const SEED_EXPERIENCE = [
  {
    company: 'AIRBUS ATLANTIC', order: 0,
    role: 'Software Engineer Intern — Full Stack & ML',
    role_fr: 'Ingénieur logiciel stagiaire — Full-Stack & IA',
    period: '2024/05 – 2024/08 | 2025/01 – 2025/08',
    location: 'Remote',
    location_fr: 'Télétravail',
    bullets: [
      'Designed and shipped a microservices-based aerospace inspection platform enabling real-time component analysis at 30 FPS with 85%+ detection accuracy.',
      'Built and optimized YOLOv8 training and inference pipelines with smart cropping and checkpoint-resume, tailored to NVIDIA T600 4 GB GPU constraints.',
      'Developed industrial camera integration (Basler, HIKVISION) with piece traceability and automated compliance reporting aligned with aerospace quality standards.',
      'Containerized and deployed the full stack (Docker, Nginx, PostgreSQL, Redis) with JWT-based authentication and production monitoring.',
    ],
    bullets_fr: [
      "Conception et déploiement d'une plateforme d'inspection aéronautique basée sur des microservices, permettant une analyse des pièces en temps réel à 30 FPS avec plus de 85% de précision de détection.",
      "Développement et optimisation de pipelines d'entraînement et d'inférence YOLOv8 (recadrage intelligent, reprise sur point de contrôle), adaptés aux contraintes d'un GPU NVIDIA T600 4 Go.",
      "Intégration de caméras industrielles (Basler, HIKVISION) avec traçabilité des pièces et génération automatisée de rapports de conformité selon les normes qualité aéronautiques.",
      "Conteneurisation et déploiement de la stack complète (Docker, Nginx, PostgreSQL, Redis) avec authentification JWT et supervision en production.",
    ],
    tech: ['FastAPI', 'React', 'Docker', 'PostgreSQL', 'Redis', 'YOLOv8', 'PyTorch', 'OpenCV'],
  },
  {
    company: 'KAIROUAN ROSE', order: 1,
    role: 'Full-Stack Engineer — Client Portal & Admin Backend (Freelance)',
    role_fr: 'Ingénieur Full-Stack — Portail client & back-office (Freelance)',
    period: '2026/03 – 2026/04',
    location: 'Remote',
    location_fr: 'Télétravail',
    bullets: [
      'Architected and built a production B2B platform for wholesale rose product sales, covering the full order lifecycle from negotiation through delivery and invoicing.',
      'Developed the client portal in Next.js 15 App Router with TypeScript and Tailwind CSS, including a multi-step order request flow and real-time delivery dashboard.',
      'Engineered a payment integrity pipeline on top of Paymee: HMAC-SHA256 webhook verification, idempotency guards, and independent API re-verification.',
      'Configured Payload CMS 3.x as the admin backend with state-machine-enforced order lifecycles and a daily reconciliation job.',
    ],
    bullets_fr: [
      "Conception et développement d'une plateforme B2B en production pour la vente en gros de roses, couvrant tout le cycle de commande, de la négociation à la livraison et la facturation.",
      "Développement du portail client en Next.js 15 (App Router) avec TypeScript et Tailwind CSS, incluant un flux de commande en plusieurs étapes et un tableau de bord de livraison en temps réel.",
      "Mise en place d'un pipeline de fiabilité des paiements sur Paymee : vérification des webhooks par HMAC-SHA256, garde-fous d'idempotence et re-vérification indépendante via l'API.",
      "Configuration de Payload CMS 3.x comme back-office, avec cycles de commande régis par une machine à états et une tâche de réconciliation quotidienne.",
    ],
    tech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Payload CMS', 'PostgreSQL', 'Clerk', 'Paymee'],
  },
  {
    company: 'AMEN BANK', order: 2,
    role: 'Full-Stack Intern — Secure Money Transfer System',
    role_fr: 'Stagiaire Full-Stack — Système sécurisé de transfert d\u2019argent',
    period: '2023/07 – 2023/09',
    location: 'Tunis, Tunisia',
    location_fr: 'Tunis, Tunisie',
    bullets: [
      'Built a money transfer management interface supporting domestic, international, and P2P transfers, reducing transaction errors by 30%.',
      'Implemented two-factor authentication and end-to-end encryption, contributing to a 10% decrease in security incidents.',
    ],
    bullets_fr: [
      "Développement d'une interface de gestion des transferts d'argent (nationaux, internationaux et P2P), réduisant les erreurs de transaction de 30%.",
      "Mise en place de l'authentification à deux facteurs et du chiffrement de bout en bout, contribuant à une baisse de 10% des incidents de sécurité.",
    ],
    tech: ['Spring Boot', 'JavaScript', 'PostgreSQL', 'Spring Security'],
  },
];

export const SEED_PROJECTS = [
  {
    title: 'ELDSYNC — Elderly Care Platform', order: 0, featured: true,
    title_fr: 'ELDSYNC — Plateforme de soins pour personnes âgées',
    description: 'Web platform for elderly care featuring health tracking, teleconsultation, and real-time messaging and video communication via WebSocket and WebRTC.',
    description_fr: "Plateforme web pour le suivi des personnes âgées : suivi de santé, téléconsultation, messagerie et communication vidéo en temps réel via WebSocket et WebRTC.",
    tech: ['Spring Boot', 'Angular', 'Docker', 'MongoDB', 'MySQL', 'WebSocket', 'WebRTC', 'Flask'],
  },
  {
    title: 'DevOps CI/CD Pipeline', order: 1, featured: true,
    title_fr: 'Pipeline CI/CD DevOps',
    description: 'Complete CI/CD pipeline for a Spring Boot application: Jenkins automation, Docker containerization, Kubernetes orchestration, and Prometheus monitoring on Linux VMs (Vagrant/VMware).',
    description_fr: "Pipeline CI/CD complet pour une application Spring Boot : automatisation Jenkins, conteneurisation Docker, orchestration Kubernetes et supervision Prometheus sur VMs Linux (Vagrant/VMware).",
    tech: ['Jenkins', 'Docker', 'Kubernetes', 'Ansible', 'Prometheus', 'Vagrant', 'Linux'],
  },
];

export const SEED_SKILLS = [
  { category: 'Languages',     items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C'],                         order: 0 },
  { category: 'Frontend',      items: ['Next.js', 'React', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3'],                   order: 1 },
  { category: 'Backend',       items: ['FastAPI', 'Flask', 'Spring Boot', 'REST APIs', 'WebSocket', 'JWT'],               order: 2 },
  { category: 'Databases',     items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],                                         order: 3 },
  { category: 'DevOps & Tools',items: ['Docker', 'Kubernetes', 'Jenkins', 'Ansible', 'Nginx', 'Git', 'Linux'],            order: 4 },
  { category: 'AI / ML',       items: ['PyTorch', 'YOLOv8', 'OpenCV', 'Computer Vision'],                                 order: 5 },
];
