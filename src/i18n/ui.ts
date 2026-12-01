export type Locale = 'es' | 'en';

export const ui = {
  es: {
    brand: 'Martillo Azul',
    slogan: 'Construye tu futuro',
    nav: {
      software: 'Software B2B',
      ai: 'IA y Automatización',
      courses: 'Cursos',
      disclosure: 'Aviso de Afiliados',
      privacy: 'Privacidad',
    },
    disclosureText:
      'Transparencia: Algunos enlaces en Martillo Azul son enlaces de afiliado. Si compras a través de ellos, podemos recibir una comisión sin costo adicional para ti.',
    hero: {
      title: 'Herramientas y formación verificadas para construir tu futuro digital',
      subtitle:
        'Comparativas directas, precios reales y guías prácticas de software SaaS, inteligencia artificial y cursos de alto impacto.',
      ctaPrimary: 'Explorar comparativas',
    },
    silos: [
      {
        title: 'Software B2B y SaaS',
        description: 'Hosting, seguridad, CRM y productividad analizados por costo real y retorno.',
        href: '/es/software/',
      },
      {
        title: 'IA y Automatización',
        description: 'Plataformas de IA y flujos no-code para multiplicar tu productividad.',
        href: '/es/ia-automatizacion/',
      },
      {
        title: 'Formación Tech y Negocios',
        description: 'Cursos, certificaciones y bootcamps seleccionados por empleabilidad y ROI.',
        href: '/es/cursos/',
      },
    ],
    footerRights: 'Todos los derechos reservados.',
  },
  en: {
    brand: 'Martillo Azul',
    slogan: 'Build your future',
    nav: {
      software: 'B2B Software',
      ai: 'AI & Automation',
      courses: 'Courses',
      disclosure: 'Affiliate Disclosure',
      privacy: 'Privacy',
    },
    disclosureText:
      'Disclosure: Some links on Martillo Azul are affiliate links. If you purchase through them, we may earn a commission at no extra cost to you.',
    hero: {
      title: 'Vetted software and courses to build your digital future',
      subtitle:
        'No-fluff comparisons, real pricing, and practical guides on B2B SaaS, AI automation, and high-ROI online education.',
      ctaPrimary: 'Browse comparisons',
    },
    silos: [
      {
        title: 'B2B Software & SaaS',
        description: 'Hosting, security, CRM, and productivity tools evaluated on real ROI.',
        href: '/en/software/',
      },
      {
        title: 'AI & Automation',
        description: 'AI platforms and no-code workflows to multiply your output.',
        href: '/en/ai-automation/',
      },
      {
        title: 'Tech & Business Courses',
        description: 'Courses, certifications, and bootcamps filtered by career impact.',
        href: '/en/courses/',
      },
    ],
    footerRights: 'All rights reserved.',
  },
} as const;
