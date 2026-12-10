export type Locale = 'es' | 'en';

export const ui = {
  es: {
    brand: 'Martillo Azul',
    slogan: 'Construye tu mundo',
    nav: {
      software: 'Desarrollo Profesional',
      ai: 'Habilidades Digitales e IA',
      courses: 'Emprendimiento Creativo',
      disclosure: 'Aviso de Afiliados',
      privacy: 'Privacidad',
    },
    disclosureText:
      'Transparencia: Algunos enlaces en Martillo Azul son enlaces de afiliado. Si compras a través de ellos, podemos recibir una comisión sin costo adicional para ti.',
    hero: {
      title: 'Construye tu mundo con proyectos creativos, habilidades digitales y software práctico.',
      subtitle:
        'Comparamos herramientas de productividad y analizamos cursos y proyectos creativos verificados para que elijas formación y software con criterio, sin promesas vacías.',
      ctaPrimary: 'Explorar áreas de formación',
    },
    silos: [
      {
        title: 'Desarrollo Profesional',
        description:
          'Software de productividad, finanzas prácticas y criterios de carrera para organizar tu trabajo y decidir mejor.',
        href: '/es/desarrollo-profesional/',
      },
      {
        title: 'Habilidades Digitales e IA',
        description:
          'Comparativas de herramientas de IA, automatización práctica y cursos para ejecutar proyectos digitales sin rodeos.',
        href: '/es/habilidades-digitales-ia/',
      },
      {
        title: 'Emprendimiento Creativo',
        description:
          'Guías prácticas de proyectos desde casa, velas artesanales y manualidades con cursos verificados y costos claros.',
        href: '/es/emprendimiento-creativo/',
      },
    ],
    footerRights: 'Todos los derechos reservados.',
  },
  en: {
    brand: 'Martillo Azul',
    slogan: 'Build your world',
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
