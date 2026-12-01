import type { Locale } from './ui';

export type SiloId = 'software' | 'ai' | 'courses';

export const siloMeta: Record<
  SiloId,
  Record<Locale, { segment: string; title: string; description: string }>
> = {
  software: {
    es: {
      segment: 'software',
      title: 'Software B2B y SaaS',
      description: 'Comparativas y guías de herramientas SaaS, hosting, seguridad y productividad.',
    },
    en: {
      segment: 'software',
      title: 'B2B Software & SaaS',
      description: 'Comparisons and guides on SaaS tools, hosting, security, and productivity.',
    },
  },
  ai: {
    es: {
      segment: 'ia-automatizacion',
      title: 'IA y Automatización',
      description: 'Plataformas de inteligencia artificial y automatización evaluadas por ROI.',
    },
    en: {
      segment: 'ai-automation',
      title: 'AI & Automation',
      description: 'AI platforms and no-code automation tools evaluated on real ROI.',
    },
  },
  courses: {
    es: {
      segment: 'cursos',
      title: 'Formación Tech y Negocios',
      description: 'Cursos, certificaciones y plataformas educativas seleccionadas por retorno.',
    },
    en: {
      segment: 'courses',
      title: 'Tech & Business Courses',
      description: 'Online courses, certifications, and bootcamps filtered by career ROI.',
    },
  },
};
