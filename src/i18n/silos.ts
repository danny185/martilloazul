import type { Locale } from './ui';

export type SiloId = 'software' | 'ai' | 'courses';

export const siloMeta: Record<
  SiloId,
  Record<Locale, { segment: string; title: string; description: string }>
> = {
  software: {
    es: {
      segment: 'desarrollo-profesional',
      title: 'Desarrollo Profesional',
      description:
        'Analizamos software de productividad, finanzas prácticas y formación profesional verificada para tu crecimiento laboral en LATAM.',
    },
    en: {
      segment: 'software',
      title: 'B2B Software & SaaS',
      description: 'Comparisons and guides on SaaS tools, hosting, security, and productivity.',
    },
  },
  ai: {
    es: {
      segment: 'habilidades-digitales-ia',
      title: 'Habilidades Digitales e IA',
      description:
        'Comparativas de herramientas de IA, automatización práctica y cursos verificados para trabajar mejor y crear proyectos digitales.',
    },
    en: {
      segment: 'ai-automation',
      title: 'AI & Automation',
      description: 'AI platforms and no-code automation tools evaluated on real ROI.',
    },
  },
  courses: {
    es: {
      segment: 'proyectos-emprendimiento',
      title: 'Proyectos y Emprendimiento',
      description:
        'Aprende proyectos y emprendimiento desde casa como velas artesanales y manualidades. Revisamos cursos verificados paso a paso para LATAM.',
    },
    en: {
      segment: 'courses',
      title: 'Tech & Business Courses',
      description: 'Online courses, certifications, and bootcamps filtered by career ROI.',
    },
  },
};
