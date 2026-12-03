export type LandingThemeId = 'evergreen' | 'navidad' | 'anonuevo' | 'blackfriday' | 'halloween';

export interface LandingTheme {
  id: LandingThemeId;
  ribbonText: string;
  ribbonBg: string;
  bodyBg: string;
  cardBg: string;
  cardAccentBorder: string;
  headingText: string;
  subText: string;
  badgeBg: string;
  bulletIcon: string;
  ctaBg: string;
  footerText: string;
}

/**
 * Regla de contraste WCAG AAA (Strict Light Surface en Crashing):
 * Los acentos estacionales viven SOLO en la cinta superior, borde superior de la tarjeta y badge.
 * El lienzo y la tarjeta permanecen siempre en superficies neutras de alto contraste.
 */
export const LANDING_THEMES: Record<LandingThemeId, LandingTheme> = {
  evergreen: {
    id: 'evergreen',
    ribbonText: 'Acceso Inmediato · Garantía Incondicional de 7 Días Hotmart',
    ribbonBg: 'bg-blue-700 text-white',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white text-slate-900',
    cardAccentBorder: 'border-t-4 border-t-blue-700',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-blue-50 text-blue-800 border border-blue-200',
    bulletIcon: 'text-emerald-600',
    ctaBg: 'bg-emerald-600 text-white hover:bg-emerald-700',
    footerText: 'text-slate-500',
  },
  navidad: {
    id: 'navidad',
    ribbonText: 'Edición Especial de Navidad · Regálate una Habilidad Rentable',
    ribbonBg: 'bg-red-800 text-white',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white text-slate-900',
    cardAccentBorder: 'border-t-4 border-t-red-700',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-red-50 text-red-800 border border-red-200',
    bulletIcon: 'text-emerald-700',
    ctaBg: 'bg-emerald-600 text-white hover:bg-emerald-700',
    footerText: 'text-slate-500',
  },
  anonuevo: {
    id: 'anonuevo',
    ribbonText: 'Edición Año Nuevo · Empieza el Año Automatizando tu Operación',
    ribbonBg: 'bg-slate-900 text-amber-300',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white text-slate-900',
    cardAccentBorder: 'border-t-4 border-t-amber-500',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-amber-50 text-amber-900 border border-amber-300',
    bulletIcon: 'text-emerald-600',
    ctaBg: 'bg-emerald-600 text-white hover:bg-emerald-700',
    footerText: 'text-slate-500',
  },
  blackfriday: {
    id: 'blackfriday',
    ribbonText: 'BLACK FRIDAY · Acceso Inmediato con Garantía de 7 Días',
    ribbonBg: 'bg-neutral-950 text-amber-300',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white text-slate-900',
    cardAccentBorder: 'border-t-4 border-t-neutral-900',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-amber-50 text-amber-900 border border-amber-300',
    bulletIcon: 'text-emerald-600',
    ctaBg: 'bg-emerald-600 text-white hover:bg-emerald-700',
    footerText: 'text-slate-500',
  },
  halloween: {
    id: 'halloween',
    ribbonText: 'Especial Halloween · Deja Atrás las Tareas Manuales',
    ribbonBg: 'bg-orange-700 text-white',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white text-slate-900',
    cardAccentBorder: 'border-t-4 border-t-orange-600',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-orange-50 text-orange-900 border border-orange-200',
    bulletIcon: 'text-emerald-600',
    ctaBg: 'bg-emerald-600 text-white hover:bg-emerald-700',
    footerText: 'text-slate-500',
  },
};

export function detectSeasonalTheme(now: Date = new Date()): LandingThemeId {
  const m = now.getMonth() + 1; // 1-12
  const d = now.getDate(); // 1-31
  const md = m * 100 + d;

  if (md >= 1015 && md <= 1102) return 'halloween';
  if (md >= 1118 && md <= 1202) return 'blackfriday';
  if (md >= 1203 && md <= 1226) return 'navidad';
  if (md >= 1227 || md <= 115) return 'anonuevo';
  return 'evergreen';
}

export const ACTIVE_SITE_THEME: LandingThemeId = (
  import.meta.env.PUBLIC_SITE_THEME || detectSeasonalTheme()
).toLowerCase() as LandingThemeId;

export function getLandingTheme(theme?: string): LandingTheme {
  const key = (theme || ACTIVE_SITE_THEME).toLowerCase() as LandingThemeId;
  return LANDING_THEMES[key] ?? LANDING_THEMES.evergreen;
}
