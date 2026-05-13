/**
 * theme.js — single source of truth
 *
 * Every color, spacing value, radius, shadow, font size, and breakpoint
 * used in the dashboard lives here. Components consume these via the
 * useTheme() hook (see ThemeProvider.jsx). No hardcoded colors or magic
 * numbers in JSX.
 *
 * To add a new token, add it here first. Then reference it in components.
 */

const palettes = {
  dark: {
    bg: {
      app: '#0b0d10',
      surface: '#14171c',
      surfaceRaised: '#1a1e25',
      surfaceHover: '#1f242c',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.06)',
      default: 'rgba(255, 255, 255, 0.10)',
      strong: 'rgba(255, 255, 255, 0.18)',
    },
    text: {
      primary: '#e7e9ec',
      secondary: '#9aa3ad',
      tertiary: '#6b7280',
      inverse: '#0b0d10',
    },
    accent: {
      primary: '#d97706',     // burnt orange
      primaryHover: '#ea8810',
      primarySoft: 'rgba(217, 119, 6, 0.12)',
    },
    status: {
      positive: '#34d399',
      negative: '#f87171',
      neutral: '#94a3b8',
    },
    overlay: {
      tooltip: 'rgba(0, 0, 0, 0.85)',
      scrim: 'rgba(0, 0, 0, 0.6)',
    },
  },
  light: {
    bg: {
      app: '#f7f7f5',
      surface: '#ffffff',
      surfaceRaised: '#ffffff',
      surfaceHover: '#f1f2f0',
    },
    border: {
      subtle: 'rgba(15, 23, 42, 0.06)',
      default: 'rgba(15, 23, 42, 0.10)',
      strong: 'rgba(15, 23, 42, 0.18)',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      tertiary: '#94a3b8',
      inverse: '#ffffff',
    },
    accent: {
      primary: '#c2410c',
      primaryHover: '#9a3412',
      primarySoft: 'rgba(194, 65, 12, 0.10)',
    },
    status: {
      positive: '#059669',
      negative: '#dc2626',
      neutral: '#64748b',
    },
    overlay: {
      tooltip: 'rgba(15, 23, 42, 0.92)',
      scrim: 'rgba(15, 23, 42, 0.5)',
    },
  },
};

const shared = {
  space: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    pill: '999px',
  },
  shadow: {
    // Shadows reference palette overlay tokens at consumption time
    // via the buildShadow helper below — see useTheme()
    cardDark: '0 1px 2px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.25)',
    cardLight: '0 1px 2px rgba(15,23,42,0.04), 0 4px 12px rgba(15,23,42,0.06)',
    tooltipDark: '0 8px 24px rgba(0,0,0,0.5)',
    tooltipLight: '0 8px 24px rgba(15,23,42,0.12)',
  },
  font: {
    family: {
      sans: '"Inter Tight", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      mono: '"JetBrains Mono", "SF Mono", Consolas, monospace',
    },
    size: {
      xs: '11px',
      sm: '13px',
      md: '14px',
      lg: '16px',
      xl: '20px',
      '2xl': '28px',
      '3xl': '36px',
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
    },
    leading: {
      tight: 1.2,
      normal: 1.5,
    },
  },
  breakpoint: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1300px',
  },
};

/**
 * Build a theme object for a given mode.
 * Resolves the mode-specific shadow tokens into a flat `shadow` namespace
 * so components don't need to know which mode is active.
 */
export function buildTheme(mode = 'dark') {
  const palette = palettes[mode];
  return {
    mode,
    ...palette,
    space: shared.space,
    radius: shared.radius,
    font: shared.font,
    breakpoint: shared.breakpoint,
    shadow: {
      card: mode === 'dark' ? shared.shadow.cardDark : shared.shadow.cardLight,
      tooltip: mode === 'dark' ? shared.shadow.tooltipDark : shared.shadow.tooltipLight,
    },
  };
}

export const defaultTheme = buildTheme('dark');
