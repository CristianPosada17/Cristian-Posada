export type MetaEntry = { title: string; description: string; keywords: string };
export type Step = { num: string; title: string; description: string };
export type IconPoint = { icon: string; title: string; description: string };

export type ServiceItem = {
  slug: string;
  num: string;
  icon: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  keywords: string[];
};

export type SiteContent = {
  meta: {
    home: MetaEntry;
    services: MetaEntry;
    about: MetaEntry;
    contact: MetaEntry;
    blog: MetaEntry;
  };

  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    blog: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchLang: string;
    skipToContent: string;
    tagline: string;
  };

  hero: {
    kicker: string;
    /** H1 de la portada: frase con la palabra clave principal. */
    h1: string;
    titleLead: string;
    titleRotator: string[];
    titleTail: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaNote: string;
    proofPoints: string[];
    badge: string;
    portraitAlt: string;
    stats: { value: number; prefix: string; suffix: string; label: string }[];
    cardTitle: string;
    cardRole: string;
    cardTags: string[];
  };

  system: { kicker: string; title: string; lede: string; steps: Step[] };

  services: {
    kicker: string;
    title: string;
    lede: string;
    ctaAll: string;
    items: ServiceItem[];
    pageTitle: string;
    pageLede: string;
  };

  why: { kicker: string; title: string; lede: string; points: IconPoint[] };

  cases: {
    kicker: string;
    title: string;
    lede: string;
    beforeLabel: string;
    workLabel: string;
    resultLabel: string;
    visitLabel: string;
    servicesLabel: string;
    testimonialsKicker: string;
    testimonialsTitle: string;
    ownCaseKicker: string;
    ownCaseTitle: string;
    ownCaseLede: string;
    ownCaseCta: string;
    newLabel: string;
    liveLabel: string;
    detailsLabel: string;
    detailsCloseLabel: string;
  };

  company: {
    kicker: string;
    title: string;
    tagline: string;
    lede: string;
    points: string[];
    cta: string;
    note: string;
  };

  process: { kicker: string; title: string; steps: Step[] };

  faq: { kicker: string; title: string; items: { q: string; a: string }[] };

  finalCta: {
    kicker: string;
    title: string;
    lede: string;
    primary: string;
    secondary: string;
    note: string;
    whatsappMessage: string;
  };

  about: {
    kicker: string;
    title: string;
    lede: string;
    portraitAlt: string;
    storyTitle: string;
    story: string[];
    valuesTitle: string;
    values: { title: string; description: string }[];
    skillsTitle: string;
    skills: { title: string; detail: string }[];
    backgroundTitle: string;
    background: { period: string; title: string; detail: string }[];
    contentTitle: string;
    contentLede: string;
  };

  contact: {
    kicker: string;
    title: string;
    lede: string;
    calendlyTitle: string;
    calendlyLede: string;
    calendlyCta: string;
    calendlyBullets: string[];
    directTitle: string;
    whatsappLabel: string;
    whatsappNote: string;
    emailLabel: string;
    emailNote: string;
    locationLabel: string;
    locationNote: string;
    hoursLabel: string;
    hoursNote: string;
    formTitle: string;
    formLede: string;
    formName: string;
    formEmail: string;
    formBusiness: string;
    formCity: string;
    formMessage: string;
    formSubmit: string;
    formNote: string;
    whatsappMessage: string;
    areasTitle: string;
    areasLede: string;
  };

  blog: {
    kicker: string;
    title: string;
    lede: string;
    readMore: string;
    backToBlog: string;
    publishedOn: string;
    by: string;
    related: string;
    ctaTitle: string;
    ctaLede: string;
    empty: string;
  };

  footer: {
    tagline: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    followTitle: string;
    companyLine: string;
    rights: string;
    builtWith: string;
    localBadge: string;
  };

  common: {
    scrollHint: string;
    verified: string;
    pending: string;
    langName: string;
    otherLangName: string;
  };
};
