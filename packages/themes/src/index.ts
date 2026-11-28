export type CardFrameMotif = 'clean' | 'airmail' | 'perforated' | 'brick-window';
export type DateBadgeMotif = 'pill' | 'postmark';
export type HeaderMotif = 'flat' | 'jharokha-arch' | 'roadmap-bar';
export type PaperTextureMotif = 'none' | 'cream-grain' | 'faint-map';

export interface SwayamThemeTokens {
  colors: {
    bgCanvas: string;
    bgSurface: string;
    bgElevated: string;
    bgAccentSoft: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnAccent: string;
    accentPrimary: string;
    accentSecondary: string;
    accentHighlight: string;
    borderSubtle: string;
    borderAccent: string;
    statusSuccess: string;
    statusWarning: string;
    statusDanger: string;
    starFilled: string;
    starEmpty: string;
  };
  typography: {
    displayFamily: string;
    bodyFamily: string;
    monoFamily: string;
  };
  radii: {
    sm: number;
    md: number;
    lg: number;
    badge: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

export interface SwayamThemeMotifs {
  cardFrame: CardFrameMotif;
  dateBadge: DateBadgeMotif;
  header: HeaderMotif;
  paperTexture: PaperTextureMotif;
}

export interface SwayamTheme {
  id: string;
  nameKey: string;
  subtitleKey?: string;
  isDark: boolean;
  tokens: SwayamThemeTokens;
  motifs: SwayamThemeMotifs;
}

export const swayamClassicLight: SwayamTheme = {
  id: 'swayam-classic-light',
  nameKey: 'common:themes.swayamClassicLight',
  isDark: false,
  tokens: {
    colors: {
      bgCanvas: '#F8F9FA',
      bgSurface: '#FFFFFF',
      bgElevated: '#F1F3F5',
      bgAccentSoft: '#E7F0FF',
      textPrimary: '#1A1D21',
      textSecondary: '#4E5762',
      textMuted: '#868E96',
      textOnAccent: '#FFFFFF',
      accentPrimary: '#2563EB',
      accentSecondary: '#0F766E',
      accentHighlight: '#D97706',
      borderSubtle: '#E2E8F0',
      borderAccent: '#93C5FD',
      statusSuccess: '#16A34A',
      statusWarning: '#D97706',
      statusDanger: '#DC2626',
      starFilled: '#F59E0B',
      starEmpty: '#CBD5E1',
    },
    typography: {
      displayFamily: 'System',
      bodyFamily: 'System',
      monoFamily: 'monospace',
    },
    radii: { sm: 6, md: 12, lg: 18, badge: 999 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  },
  motifs: {
    cardFrame: 'clean',
    dateBadge: 'pill',
    header: 'flat',
    paperTexture: 'none',
  },
};

export const jagrukJournal27Theme: SwayamTheme = {
  id: 'jagruk-journal-27',
  nameKey: 'common:themes.jagrukJournal27',
  subtitleKey: 'common:themes.jagrukJournal27Subtitle',
  isDark: false,
  tokens: {
    colors: {
      bgCanvas: '#FAF7F2',
      bgSurface: '#FFFFFF',
      bgElevated: '#F4EFE6',
      bgAccentSoft: '#F3B8CE',
      textPrimary: '#1E242B',
      textSecondary: '#5A636E',
      textMuted: '#8B949E',
      textOnAccent: '#FFFFFF',
      accentPrimary: '#153E90',
      accentSecondary: '#0E6B47',
      accentHighlight: '#C95B3C',
      borderSubtle: '#E5DEC9',
      borderAccent: '#D85C8A',
      statusSuccess: '#0E6B47',
      statusWarning: '#E6B84C',
      statusDanger: '#C83E37',
      starFilled: '#D85C8A',
      starEmpty: '#C7BFA9',
    },
    typography: {
      displayFamily: 'Georgia',
      bodyFamily: 'System',
      monoFamily: 'Courier',
    },
    radii: { sm: 4, md: 10, lg: 16, badge: 4 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  },
  motifs: {
    cardFrame: 'airmail',
    dateBadge: 'postmark',
    header: 'jharokha-arch',
    paperTexture: 'cream-grain',
  },
};

export const SWAYAM_THEMES: Record<string, SwayamTheme> = {
  [swayamClassicLight.id]: swayamClassicLight,
  [jagrukJournal27Theme.id]: jagrukJournal27Theme,
};
