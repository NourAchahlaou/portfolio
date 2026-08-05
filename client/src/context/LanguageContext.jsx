import { createContext, useContext, useState, useEffect } from 'react';

const dict = {
  en: {
    nav: { about: 'about', experience: 'experience', projects: 'projects', skills: 'skills', contact: 'contact', cv: 'download CV' },
    hero: {
      available: 'available for hire',
      roleTop: 'Full‑Stack', roleMid: 'Engineer', roleEnd: '& AI Specialist',
      tagline: 'FULL-STACK · ML SYSTEMS · REMOTE',
      desc: 'I ship production systems  from real-time aerospace inspection at Airbus Atlantic to B2B commerce portals. Architecture to deployment, end to end.',
      ctaContact: 'get in touch', ctaProjects: 'see my work →', scroll: 'scroll',
      stat1: 'at Airbus Atlantic', stat2: 'ML detection accuracy', stat3: 'real-time inference',
    },
    about: {
      tag: 'about', heading: 'A bit about me',
      p1: "Full-stack engineer with a computer-vision background \u2014 I shipped YOLOv8 detection models into Airbus Atlantic's production line, then took ownership of the stack around them: FastAPI, React, Docker, deployment and all.",
      p2: "Based in Tunis, open to remote.",
      badge: 'Full-stack engineer',
    },
    experience: { tag: 'experience', heading: 'Experience', sub: 'Internships and freelance work since 2023 \u2014 full-stack, ML, and a bit of embedded/industrial engineering.' },
    projects: { tag: 'projects', heading: "Things I've *built*" },
    skills: { tag: 'skills', heading: "What I *work with*" },
    contact: {
      tag: 'contact', heading: 'Get in touch',
      sub: 'Open to full-time remote roles and freelance projects. I typically respond within a day.',
      cta: "Let's work together", quoteLabel: 'Reach out directly',
      badge1: 'responds within 24h',
      labelEmail: 'email', labelPhone: 'phone', labelGithub: 'github', labelLinkedin: 'linkedin',
      formName: 'name *', formEmail: 'email *', formSubject: 'subject', formMessage: 'message *',
      placeholderName: 'Jane Smith', placeholderEmail: 'jane@company.com',
      placeholderSubject: 'Job offer / Freelance project / …',
      placeholderMessage: 'Tell me about the role or project…',
      sending: 'sending…', submit: 'send message →',
      toastMissing: 'Please fill in all required fields',
      toastSuccess: "Message sent  I'll reply within 24h",
      toastError: 'Something went wrong',
    },
    footer: { location: 'Tunis, TN', remote: 'open to remote' },
  },
  // ---- Fill these in yourself (or paste from your FR CV) ----
  // Keep the same keys as the "en" block above; only change the values.
fr: {
  nav: {
    about: 'à propos',
    experience: 'expérience',
    projects: 'projets',
    skills: 'compétences',
    contact: 'contact',
    cv: 'télécharger le CV',
  },
  hero: {
    available: 'disponible à l’embauche',
    roleTop: 'Ingénieur',
    roleMid: 'Full-Stack',
    roleEnd: '& Spécialiste IA',
    tagline: 'FULL-STACK · SYSTÈMES IA · TÉLÉTRAVAIL',
    desc: "Je conçois et déploie des systèmes en production  de l’inspection aéronautique en temps réel chez Airbus Atlantic aux plateformes B2B. De l’architecture au déploiement, de bout en bout.",
    ctaContact: 'me contacter',
    ctaProjects: 'voir mes projets →',
    scroll: 'défiler',
    stat1: 'chez Airbus Atlantic',
    stat2: 'de précision des modèles IA',
    stat3: 'd’inférence en temps réel',
  },
  about: {
    tag: 'à propos',
    heading: 'Qui suis-je ?',
    p1: "Ingénieur full-stack avec une expérience en vision par ordinateur \u2014 j\u2019ai déployé des modèles de détection YOLOv8 sur la chaîne de production d\u2019Airbus Atlantic, avant de prendre en charge toute la stack autour : FastAPI, React, Docker, jusqu\u2019au déploiement.",
    p2: "Basé à Tunis, ouvert au télétravail.",
    badge: 'Ingénieur full-stack',
  },
  experience: {
    tag: 'expérience',
    heading: 'Expérience',
    sub: "Stages et missions freelance depuis 2023  développement Full-Stack, intelligence artificielle et ingénierie industrielle.",
  },
  projects: {
    tag: 'projets',
    heading: 'Mes réalisations',
  },
  skills: {
    tag: 'compétences',
    heading: 'Technologies utilisées',
  },
  contact: {
    tag: 'contact',
    heading: 'Entrons en contact',
    sub: "Ouvert aux postes à temps plein en télétravail ainsi qu’aux missions freelance. Je réponds généralement sous 24 heures.",
    cta: 'Travaillons ensemble',
    quoteLabel: 'Me contacter directement',
    badge1: 'réponse sous 24h',
    labelEmail: 'email', labelPhone: 'téléphone', labelGithub: 'github', labelLinkedin: 'linkedin',
    formName: 'nom *', formEmail: 'email *', formSubject: 'sujet', formMessage: 'message *',
    placeholderName: 'Jane Smith', placeholderEmail: 'jane@company.com',
    placeholderSubject: 'Offre d\u2019emploi / Projet freelance / …',
    placeholderMessage: 'Parlez-moi du poste ou du projet…',
    sending: 'envoi…', submit: 'envoyer le message →',
    toastMissing: 'Merci de remplir tous les champs obligatoires',
    toastSuccess: 'Message envoyé  je réponds sous 24h',
    toastError: 'Une erreur est survenue',
  },
  footer: {
    location: 'Tunis, Tunisie',
    remote: 'ouvert au télétravail',
  },
},
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'fr') return saved;
    return navigator.language?.startsWith('fr') ? 'fr' : 'en';
  });

  useEffect(() => { localStorage.setItem('lang', lang); }, [lang]);

  const toggle = () => setLang(l => (l === 'en' ? 'fr' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, toggle, t: dict[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
