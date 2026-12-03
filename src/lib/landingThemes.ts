export type LandingThemeId = 'evergreen' | 'navidad' | 'anonuevo' | 'blackfriday' | 'halloween';

export interface LandingTheme {
  id: LandingThemeId;
  ribbonText: string;
  ribbonBg: string;
  bodyBg: string;
  cardBg: string;
  headingText: string;
  subText: string;
  badgeBg: string;
  bulletIcon: string;
  ctaBg: string;
  footerText: string;
}

export const LANDING_THEMES: Record<LandingThemeId, LandingTheme> = {
  evergreen: {
    id: 'evergreen',
    ribbonText: 'Acceso Inmediato · Formación Práctica',
    ribbonBg: 'bg-blue-700 text-white',
    bodyBg: 'bg-slate-50 text-slate-900',
    cardBg: 'border-slate-200 bg-white',
    headingText: 'text-slate-900',
    subText: 'text-slate-600',
    badgeBg: 'bg-blue-50 text-blue-700',
    bulletIcon: 'text-blue-700',
    ctaBg: 'bg-blue-700 text-white hover:bg-blue-800',
    footerText: 'text-slate-500',
  },
  navidad: {
    id: 'navidad',
    ribbonText: '🎄 Edición Especial de Navidad · Regálate una Habilidad Rentable',
    ribbonBg: 'bg-red-700 text-amber-100',
    bodyBg: 'bg-red-950 text-slate-100',
    cardBg: 'border-amber-400/40 bg-white text-slate-900',
    headingText: 'text-red-950',
    subText: 'text-slate-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    bulletIcon: 'text-emerald-700',
    ctaBg: 'bg-emerald-700 text-white hover:bg-emerald-800 ring-2 ring-amber-300',
    footerText: 'text-red-200/80',
  },
  anonuevo: {
    id: 'anonuevo',
    ribbonText: '✨ Edición Año Nuevo · Empieza el Año Automatizando tu Operación',
    ribbonBg: 'bg-amber-500 text-slate-950',
    bodyBg: 'bg-slate-950 text-slate-100',
    cardBg: 'border-amber-400/40 bg-slate-900 text-slate-100',
    headingText: 'text-amber-300',
    subText: 'text-slate-300',
    badgeBg: 'bg-amber-500/20 text-amber-300',
    bulletIcon: 'text-amber-400',
    ctaBg: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
    footerText: 'text-slate-400',
  },
  blackfriday: {
    id: 'blackfriday',
    ribbonText: '⚡ BLACK FRIDAY · Acceso Inmediato con Garantía de 7 Días',
    ribbonBg: 'bg-yellow-400 text-black',
    bodyBg: 'bg-neutral-950 text-white',
    cardBg: 'border-yellow-400/50 bg-neutral-900 text-neutral-100',
    headingText: 'text-white',
    subText: 'text-neutral-300',
    badgeBg: 'bg-yellow-400/20 text-yellow-300',
    bulletIcon: 'text-yellow-400',
    ctaBg: 'bg-yellow-400 text-black hover:bg-yellow-300',
    footerText: 'text-neutral-400',
  },
  halloween: {
    id: 'halloween',
    ribbonText: '🎃 Especial Halloween · Deja Atrás las Tareas Manuales de Terror',
    ribbonBg: 'bg-orange-600 text-white',
    bodyBg: 'bg-purple-950 text-purple-50',
    cardBg: 'border-orange-500/40 bg-slate-900 text-slate-100',
    headingText: 'text-orange-400',
    subText: 'text-purple-200',
    badgeBg: 'bg-orange-500/20 text-orange-300',
    bulletIcon: 'text-orange-400',
    ctaBg: 'bg-orange-600 text-white hover:bg-orange-500',
    footerText: 'text-purple-300/80',
  },
};

export function detectSeasonalTheme(now: Date = new Date()): LandingThemeId {
  const m = now.getMonth() + 1; // 1-12
  const d = now.getDate();      // 1-31
  const md = m * 100 + d;

  if (md >= 1015 && md <= 1102) return 'halloween';
  if (md >= 1118 && md <= 1202) return 'blackfriday';
  if (md >= 1203 && md <= 1226) return 'navidad';
  if (md >= 1227 || md <= 115) return 'anonuevo';
  return 'evergreen';
}

export const ACTIVE_SITE_THEME: LandingThemeId =
  ((import.meta.env.PUBLIC_SITE_THEME || detectSeasonalTheme()).toLowerCase() as LandingThemeId);

export function getLandingTheme(theme?: string): LandingTheme {
  const key = (theme || ACTIVE_SITE_THEME).toLowerCase() as LandingThemeId;
  return LANDING_THEMES[key] ?? LANDING_THEMES.evergreen;
}
