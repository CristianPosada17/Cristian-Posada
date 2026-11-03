import type { SiteContent } from "./types";

export const en: SiteContent = {
  /* ================= META / SEO ================= */
  meta: {
    home: {
      title: "Cristian Posada | Bilingual Web Developer & SEO Consultant",
      description:
        "Bilingual web developer and SEO consultant. I build websites that rank on Google and bring in customers — and I do the work myself. Serving businesses across the U.S. and Mexico. Free 20-minute review.",
      keywords:
        "bilingual web developer, spanish speaking web developer, SEO consultant, web design for small business, Spanish SEO United States, freelance web developer Mexico, local SEO services",
    },
    services: {
      title: "Web Development, SEO & Digital Marketing Services | Cristian Posada",
      description:
        "Custom web development, technical and local SEO, digital marketing and automation for businesses in the U.S. and Mexico. Clear pricing and one person accountable: me.",
      keywords:
        "web development services, technical SEO, local SEO services, digital marketing for small business, custom website design, business process automation, Google Business Profile",
    },
    about: {
      title: "About — Cristian Posada, Web Developer & Founder of ProCode Systems",
      description:
        "Who I am, how I work, and why the owner of the agency is the one building your project. Web developer, SEO consultant and founder of ProCode Systems.",
      keywords:
        "Cristian Posada, bilingual web developer, ProCode Systems founder, SEO consultant, freelance developer",
    },
    contact: {
      title: "Contact | Book a Free Express Review — Cristian Posada",
      description:
        "Let's talk about your project. Free 20-minute Express Review: I audit your site, your Google presence and your contact flow, and tell you what to fix first. Reply within 24 hours.",
      keywords:
        "hire a web developer, book SEO consultation, website quote, digital marketing consultation, bilingual developer",
    },
    blog: {
      title: "Blog | Web Development, SEO & Digital Business — Cristian Posada",
      description:
        "Practical articles on web development, technical SEO, local ranking and how to build digital systems that actually generate customers.",
      keywords:
        "web development blog, SEO blog, digital marketing, Core Web Vitals, local SEO",
    },
  },

  /* ================= NAVIGATION ================= */
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    cta: "Express Review",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    switchLang: "Ver en español",
    skipToContent: "Skip to content",
    tagline: "Web developer · SEO",
  },

  /* ================= HERO ================= */
  hero: {
    kicker: "web development · seo · digital marketing",
    titleLead: "I'm Cristian Posada.",
    titleRotator: ["I build your site.", "I rank it on Google.", "I bring you customers."],
    titleTail: "Me. Not a team you never meet.",
    lede:
      "Bilingual web developer and SEO consultant. I design, code and rank websites for businesses across the United States and Mexico. The expert you hire is the same person writing every line of code and reading every metric.",
    ctaPrimary: "Book an Express Review",
    ctaSecondary: "See my services",
    ctaNote: "Free · 20 min · no strings attached",
    proofPoints: [
      "I answer every message in under 24 hours.",
      "I take on few projects a month so each one gets real attention.",
      "You talk to me from start to finish — never to a middleman.",
    ],
    badge: "Founder of ProCode Systems",
    portraitAlt: "Cristian Posada, bilingual web developer and SEO consultant",
    stats: [
      { value: 5, prefix: "+", suffix: "", label: "years building for the web" },
      { value: 20, prefix: "", suffix: "+", label: "projects shipped" },
      { value: 24, prefix: "<", suffix: " h", label: "response time" },
    ],
    cardTitle: "Cristian Posada",
    cardRole: "Web developer · SEO consultant · Founder",
    cardTags: ["Custom development", "Technical SEO", "Local SEO", "Automation"],
  },

  /* ================= SYSTEM ================= */
  system: {
    kicker: "how i think about it",
    title: "A pretty website isn't a result. A customer messaging you is.",
    lede:
      "Most sites fail not because they look bad, but because nobody finds them and nobody knows what to do once they arrive. I build all four pieces.",
    steps: [
      {
        num: "01",
        title: "They find you",
        description:
          "Technical SEO written into the code, plus local SEO by city and service. Your business shows up when someone searches for what you sell — not just for your name.",
      },
      {
        num: "02",
        title: "They understand you",
        description:
          "A clear message in the first three seconds: what you do, who it's for, and why you. No generic templates, no filler.",
      },
      {
        num: "03",
        title: "They contact you",
        description:
          "Forms, WhatsApp and booking all connected. Every visit has one obvious next step with zero friction.",
      },
      {
        num: "04",
        title: "You can measure it",
        description:
          "Google Analytics 4 and Search Console set up from day one. You know where every customer came from and what's actually working.",
      },
    ],
  },

  /* ================= SERVICES ================= */
  services: {
    kicker: "what i do",
    title: "Web development, SEO and digital marketing for businesses ready to grow",
    lede:
      "Four services that build on each other. Start with one and add the rest when the business asks for it.",
    ctaAll: "See services in detail",
    pageTitle:
      "Web development, SEO and digital marketing for U.S. and Mexican businesses",
    pageLede:
      "Four services that build on each other, executed by one person: me. From the hand-coded site to the local ranking work that gets you found in your own city.",
    items: [
      {
        slug: "web-development",
        num: "01",
        icon: "code",
        title: "Custom web development",
        short: "Fast sites, coded from scratch, built to convert.",
        description:
          "No heavy templates, no page builders dragging dead code around. I code every site with Astro and Tailwind so it loads in under two seconds, looks sharp on any screen and is ready to rank from day one.",
        bullets: [
          "Custom design and code — never a template",
          "Core Web Vitals in the green and sub-2-second loads",
          "Genuinely responsive: mobile, tablet and desktop",
          "Accessible, semantically correct HTML",
          "Forms, WhatsApp and booking built in",
        ],
        keywords: ["website design", "custom web development", "fast websites"],
      },
      {
        slug: "seo",
        num: "02",
        icon: "search",
        title: "Technical SEO & ranking",
        short: "Get found, get understood, get preferred by Google.",
        description:
          "SEO written into the code, not bolted on afterwards. URL architecture, structured data, speed, indexing, intent-driven content and real tracking in Search Console.",
        bullets: [
          "Full technical audit and indexing fixes",
          "Schema.org structured data",
          "Keyword research by search intent",
          "Titles, descriptions and heading optimization",
          "Search Console setup and ranking reports",
        ],
        keywords: ["SEO consultant", "technical SEO", "search ranking"],
      },
      {
        slug: "local-seo",
        num: "03",
        icon: "map",
        title: "Local SEO & digital marketing",
        short: "Show up on the map when they search your service in your city.",
        description:
          "An optimized Google Business Profile, city and service pages, reviews, citations and a consistent presence. For local businesses, the Google map usually brings in more customers than any ad.",
        bullets: [
          "Optimized Google Business Profile",
          "City and service pages built for local search",
          "Review and reputation strategy",
          "Bilingual content for the U.S. Hispanic market",
          "Campaigns and remarketing when they make sense",
        ],
        keywords: ["local SEO", "Google Business Profile", "local digital marketing"],
      },
      {
        slug: "systems",
        num: "04",
        icon: "bolt",
        title: "Systems & automation",
        short: "Stop running the business out of your own memory.",
        description:
          "Forms that land in a CRM, automatic follow-ups, internal dashboards, quote calculators and integrations. Everything you do by hand today that quietly eats hours every week.",
        bullets: [
          "CRM integration and lead capture",
          "Automated follow-up flows",
          "Custom internal dashboards and tools",
          "WhatsApp, email and calendar connected",
          "Documentation so your team can run it without you",
        ],
        keywords: ["business automation", "CRM integration", "digital systems"],
      },
    ],
  },

  /* ================= WHY ================= */
  why: {
    kicker: "the difference",
    title: "The expert you hire is the one doing the work",
    lede:
      "You hire ProCode Systems, and the person who diagnoses, codes, ranks and answers is me. No middlemen, no internal handoffs, and no judgment diluted across people who never spoke to you.",
    points: [
      {
        icon: "user",
        title: "One person accountable",
        description:
          "No chain of command, no crossed excuses. If something goes wrong, you know exactly who to call — and I'm the one who picks up.",
      },
      {
        icon: "layers",
        title: "Technical and commercial",
        description:
          "I write the code and I understand the funnel. That's what prevents the classic beautiful site that sells nothing.",
      },
      {
        icon: "clock",
        title: "Few projects at a time",
        description:
          "I cap my workload on purpose. I'd rather be paid for sustained results than for volume of deliverables.",
      },
      {
        icon: "chart",
        title: "Everything measured",
        description:
          "Analytics and Search Console from launch. Decisions get made on data, not opinions.",
      },
      {
        icon: "globe",
        title: "Genuinely bilingual",
        description:
          "I work in English and Spanish. I write the content for each market rather than running it through a translator.",
      },
      {
        icon: "shield",
        title: "The site is yours",
        description:
          "Code, domain, hosting and logins in your name. You are never locked in to whoever built it.",
      },
    ],
  },

  /* ================= CASES ================= */
  cases: {
    kicker: "real work",
    title: "Businesses that now show up, explain themselves and sell on their own",
    lede:
      "Four real businesses in the U.S. and Mexico. Every screenshot is their live site: open it and check for yourself. No decorative metrics.",
    beforeLabel: "The challenge",
    workLabel: "What I built",
    resultLabel: "Result",
    visitLabel: "Visit the live site",
    servicesLabel: "Services applied",
    testimonialsKicker: "what they say",
    testimonialsTitle: "In their own words",
    ownCaseKicker: "my own case",
    ownCaseTitle: "And before selling the method, I ran it on my own company",
    ownCaseLede:
      "procodedev.com is the ProCode Systems site: bilingual, with published pricing, structured data and full measurement. It's my case study, and you can audit it right now.",
    ownCaseCta: "Audit procodedev.com",
    newLabel: "Latest project",
    liveLabel: "Live",
    detailsLabel: "See how I built it",
    detailsCloseLabel: "Hide details",
  },

  /* ================= COMPANY ================= */
  company: {
    kicker: "the company",
    title: "ProCode Systems",
    tagline: "Digital growth systems",
    lede:
      "ProCode Systems is the company I run projects through. Web development and digital marketing for businesses in the United States and Mexico, with published pricing and replies in under 24 hours.",
    points: [
      "Websites and landing pages that convert",
      "Technical SEO, local SEO and Google Business Profile",
      "Lead capture, follow-up and measurement in one system",
      "Bilingual support in English and Spanish",
    ],
    cta: "Visit ProCode Systems",
    note: "This site is the person behind it. ProCode Systems is the operation.",
  },

  /* ================= PROCESS ================= */
  process: {
    kicker: "how we work",
    title: "Four steps, no surprises",
    steps: [
      {
        num: "01",
        title: "Express Review",
        description:
          "20 minutes, free. I review your site, your Google profile and your contact flow, and tell you what to fix first — whether or not you hire me.",
      },
      {
        num: "02",
        title: "Proposal and scope",
        description:
          "You get it in writing: what's included, what it costs, how long it takes. Fixed price before anything starts.",
      },
      {
        num: "03",
        title: "Build",
        description:
          "Design, code and content. You see real progress, not mockups — you review the working site on a private link.",
      },
      {
        num: "04",
        title: "Launch and measure",
        description:
          "We publish, I connect Analytics and Search Console, and I teach you how to read the numbers. From there we keep measuring and improving.",
      },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    kicker: "before you book",
    title: "The questions I get almost every time",
    items: [
      {
        q: "How much does a website cost?",
        a: "It depends on scope, but pricing is published on ProCode Systems: from $349 USD for web development and from $349 USD per month for digital marketing. On the Express Review I tell you exactly which range your project falls into — no surprise quote.",
      },
      {
        q: "How long until my site is live?",
        a: "A landing page usually takes one to two weeks. A multi-page site with SEO, two to four. The exact timeline goes in writing in the proposal before we start.",
      },
      {
        q: "Do you only work with businesses in Mexico?",
        a: "No. I'm based in Durango, Mexico, and I work remotely with businesses across the United States and Mexico, in English and Spanish. Most projects run over video calls and WhatsApp.",
      },
      {
        q: "Am I hiring you or ProCode Systems?",
        a: "Both: ProCode Systems is the company I execute through, and I'm the one doing the work. That means a real contract, invoicing and company backing — while you always talk to the person writing the code and reading your metrics. I take few projects a month precisely so I can keep it that way.",
      },
      {
        q: "Is SEO included in development?",
        a: "Technical SEO is: structure, speed, structured data, titles, indexing and measurement. Ongoing ranking work (content, local SEO, reviews and monthly reports) is a separate service because it takes continuous effort.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. Domain, hosting, code and logins are yours from day one. You'll never depend on me to move or migrate your site.",
      },
      {
        q: "Can I start with just a consultation?",
        a: "Of course. The 20-minute Express Review is free and no-obligation. If you then want a deeper audit or consulting only, that can be booked separately.",
      },
    ],
  },

  /* ================= FINAL CTA ================= */
  finalCta: {
    kicker: "express review",
    title: "Is your site working for you, or just existing?",
    lede:
      "In 20 minutes I'll tell you what's holding your business back online and what to fix first. Free, no obligation, and you leave with concrete actions even if we never work together.",
    primary: "Book the 20 minutes",
    secondary: "Message me on WhatsApp",
    note: "I reply personally in under 24 hours.",
    whatsappMessage:
      "Hi Cristian, I saw your site cristianposada.com and I'd like an Express Review for my business.",
  },

  /* ================= ABOUT ================= */
  about: {
    kicker: "about me",
    title: "I'm Cristian Posada, and I build your business's digital system",
    lede:
      "Bilingual web developer and SEO consultant based in Durango, Mexico. Founder of ProCode Systems. I've spent years turning businesses that didn't show up on Google into businesses that get messages every week.",
    portraitAlt: "Cristian Posada working on a web development project",
    storyTitle: "How I got here",
    story: [
      "I started on the hard side of technology: IT support, computer repair, camera and network installation. I learned something that still shapes how I work: systems break because of what nobody checks, not because of what looks nice.",
      "From there I moved into freelance web development while studying Computer Systems Engineering at ITD. Every project confirmed the same thing: businesses don't need a page, they need that page to find them, explain them and connect them to whoever is going to pay them.",
      "That idea became ProCode Systems. Not another agency selling templates, but the full system: site, ranking, lead capture and measurement, with one person accountable for making it work.",
      "Today I balance my job with building ProCode, and I document the real process on my channel. No smoke, no invented metrics: what works, what doesn't, and why.",
    ],
    valuesTitle: "How I work",
    values: [
      {
        title: "I tell you the truth even when it costs me",
        description:
          "If a new website won't fix your problem, I say so on the first call. I'd rather lose the project than sell you something you don't need.",
      },
      {
        title: "I deliver what I promised, on the date I promised",
        description:
          "Scope in writing, fixed price, committed date. If something shifts, you hear it from me before you notice it.",
      },
      {
        title: "I build things that last",
        description:
          "Clean, documented code that belongs to you. No strange dependencies, no licenses that tie you to me forever.",
      },
      {
        title: "I measure everything",
        description:
          "Without data there are only opinions. Analytics and Search Console ship on day one of every project.",
      },
    ],
    skillsTitle: "What I'm good at",
    skills: [
      { title: "Front-end development", detail: "Astro, React, TypeScript, Tailwind CSS" },
      { title: "Technical SEO", detail: "Core Web Vitals, indexing, Schema.org, architecture" },
      { title: "Local SEO", detail: "Google Business Profile, city pages, reviews" },
      { title: "Analytics", detail: "Google Analytics 4, Search Console, events and conversions" },
      { title: "Automation", detail: "CRM, forms, follow-up flows and integrations" },
      { title: "Bilingual content", detail: "Native copy and SEO in English and Spanish" },
    ],
    backgroundTitle: "Background",
    background: [
      { period: "Education", title: "Computer Systems Engineering", detail: "Instituto Tecnológico de Durango (ITD)" },
      { period: "Technical base", title: "IT support, networks and CCTV", detail: "Infrastructure, repair and equipment maintenance" },
      { period: "Practice", title: "Freelance web development", detail: "Sites, landing pages and systems for businesses" },
      { period: "Today", title: "Founder of ProCode Systems", detail: "Web development and digital marketing, U.S. and Mexico" },
    ],
    contentTitle: "I document the process",
    contentLede:
      "On YouTube and social I share what building a technology company from zero actually looks like: the wins, the expensive mistakes, and what genuinely moves the needle.",
  },

  /* ================= CONTACT ================= */
  contact: {
    kicker: "let's talk",
    title: "Tell me what your business needs",
    lede:
      "The fastest way to start is the Express Review: 20 minutes, free, and you walk away with two or three concrete improvements even if we never work together.",
    calendlyTitle: "Express Review of your digital presence",
    calendlyLede:
      "I go through your website, your Google Business Profile, your local ranking and your contact flow. I show you what to fix first and why.",
    calendlyCta: "See available times",
    calendlyBullets: [
      "20 minutes by video call or phone",
      "No cost, no obligation",
      "You leave with concrete actions, not a quote",
    ],
    directTitle: "Or reach me directly",
    whatsappLabel: "WhatsApp",
    whatsappNote: "The fastest route. I reply in under 24 hours.",
    emailLabel: "Email",
    emailNote: "For proposals with documents or detailed scope.",
    locationLabel: "Location",
    locationNote: "Durango, Mexico. Working remotely with the U.S. and Mexico.",
    hoursLabel: "Hours",
    hoursNote: "Monday to Saturday, 9:00 to 19:00 (Central Mexico time)",
    formTitle: "Message form",
    formLede: "If you'd rather write it out, tell me where your business stands and I'll come back with an initial diagnosis.",
    formName: "Your name",
    formEmail: "Your email",
    formBusiness: "Business name",
    formCity: "City and state",
    formMessage: "What do you need to solve?",
    formSubmit: "Send via WhatsApp",
    formNote: "Submitting opens WhatsApp with your message already written. Nothing is stored on this site.",
    whatsappMessage:
      "Hi Cristian, I'm writing from cristianposada.com. I'd like to talk about a project.",
    areasTitle: "Where I work",
    areasLede:
      "I serve businesses across the United States and Mexico, in English and Spanish.",
  },

  /* ================= BLOG ================= */
  blog: {
    kicker: "field notes",
    title: "Web development, SEO and digital business",
    lede:
      "What I learn while building. Practical articles on ranking, development and making a website generate customers.",
    readMore: "Read article",
    backToBlog: "Back to blog",
    publishedOn: "Published on",
    by: "By",
    related: "Keep reading",
    ctaTitle: "Want this applied to your business?",
    ctaLede: "Book the Express Review and we'll go through it on your site, not in theory.",
    empty: "Articles coming soon.",
  },

  /* ================= FOOTER ================= */
  footer: {
    tagline:
      "Bilingual web developer and SEO consultant. I build digital systems that make businesses show up, convince and sell.",
    navTitle: "Navigation",
    servicesTitle: "Services",
    contactTitle: "Contact",
    followTitle: "Follow me",
    companyLine: "Founder of ProCode Systems",
    rights: "All rights reserved.",
    builtWith: "Hand-coded with Astro and Tailwind CSS.",
    localBadge: "Durango, Mexico · Remote work across the U.S. and Mexico",
  },

  /* ================= COMMON ================= */
  common: {
    scrollHint: "Scroll",
    verified: "Verifiable",
    pending: "In progress",
    langName: "English",
    otherLangName: "Español",
  },
};
