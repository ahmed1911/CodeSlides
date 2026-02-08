/**
 * Theme Registry for CodeSlides
 * 
 * Contains pre-built theme definitions. Each theme is a complete DesignTokens object.
 */

import { DesignTokens } from './tokens';

export const themes: Record<string, DesignTokens> = {
  /**
   * GitHub Dark - Current CodeSlides look refined
   * Professional, developer-focused
   */
  'github-dark': {
    colors: {
      bg: '#0f1115',
      bgAlt: '#0f1115',
      surface: '#0d1117',
      surfaceAlt: '#161b22',
      overlay: 'rgba(0, 0, 0, 0.8)',
      textPrimary: '#c9d1d9',
      textSecondary: '#8b949e',
      textMuted: '#6e7681',
      textInverse: '#ffffff',
      accent: '#58a6ff',
      accentHover: '#79b8ff',
      accentMuted: 'rgba(88, 166, 255, 0.15)',
      accentGlow: 'rgba(88, 166, 255, 0.5)',
      border: '#30363d',
      borderHover: '#58a6ff',
      borderActive: '#58a6ff',
      codeBg: '#0d1117',
      codeHeader: '#161b22',
      codeBorder: '#30363d',
      codeText: '#e6edf3',
      success: '#27c93f',
      warning: '#ffbd2e',
      danger: '#ff5f56',
    },
    typography: {
      fontFamily: {
        heading: 'Inter, system-ui, -apple-system, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'JetBrains Mono, Fira Code, Consolas, monospace',
      },
      fontSize: {
        title: '2.5rem',
        sectionTitle: '1.875rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2rem',
      splitGap: '3rem',
    },
    borders: {
      radius: {
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
    },
    shadows: {
      card: '0 4px 6px -1px rgb(0 0 0 / 0.3)',
      code: '0 25px 50px -12px rgb(0 0 0 / 0.5)',
      image: '0 20px 25px -5px rgb(0 0 0 / 0.3)',
    },
    animations: {
      slideTransition: 'fade',
      sectionEntrance: 'fade-up',
      codeEffect: 'typewriter',
      staggerDelay: '100ms',
      duration: {
        fast: '200ms',
        normal: '400ms',
        slow: '800ms',
      },
    },
    codeTheme: 'atom-one-dark',
    background: {
      type: 'solid',
    },
  },

  /**
   * Midnight Blue - Deep navy with electric blue accents
   * Modern, sleek
   */
  'midnight-blue': {
    colors: {
      bg: '#0a0e1a',
      bgAlt: '#0d1225',
      surface: '#111830',
      surfaceAlt: '#162040',
      overlay: 'rgba(10, 14, 26, 0.9)',
      textPrimary: '#e2e8f0',
      textSecondary: '#94a3b8',
      textMuted: '#64748b',
      textInverse: '#ffffff',
      accent: '#3b82f6',
      accentHover: '#60a5fa',
      accentMuted: 'rgba(59, 130, 246, 0.15)',
      accentGlow: 'rgba(59, 130, 246, 0.4)',
      border: '#1e293b',
      borderHover: '#3b82f6',
      borderActive: '#3b82f6',
      codeBg: '#0f172a',
      codeHeader: '#1e293b',
      codeBorder: '#334155',
      codeText: '#e2e8f0',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    },
    typography: {
      fontFamily: {
        heading: 'Inter, system-ui, -apple-system, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'JetBrains Mono, Fira Code, Consolas, monospace',
      },
      fontSize: {
        title: '2.75rem',
        sectionTitle: '2rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2rem',
      splitGap: '3rem',
    },
    borders: {
      radius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
    },
    shadows: {
      card: '0 4px 6px -1px rgb(0 0 0 / 0.4)',
      code: '0 25px 50px -12px rgb(0 0 0 / 0.6)',
      image: '0 20px 25px -5px rgb(0 0 0 / 0.4)',
    },
    animations: {
      slideTransition: 'slide',
      sectionEntrance: 'fade-up',
      codeEffect: 'fade-in',
      staggerDelay: '120ms',
      duration: {
        fast: '250ms',
        normal: '450ms',
        slow: '850ms',
      },
    },
    codeTheme: 'atom-one-dark',
    background: {
      type: 'gradient',
      gradient: {
        angle: '135deg',
        stops: [
          { color: '#0a0e1a', position: '0%' },
          { color: '#0d1225', position: '100%' },
        ],
      },
    },
  },

  /**
   * Aurora - Dark with vibrant gradient accents
   * Creative, energetic
   */
  'aurora': {
    colors: {
      bg: '#0a0a0f',
      bgAlt: '#0e0e14',
      surface: '#121218',
      surfaceAlt: '#1a1a24',
      overlay: 'rgba(10, 10, 15, 0.9)',
      textPrimary: '#e0e7ff',
      textSecondary: '#a5b4fc',
      textMuted: '#818cf8',
      textInverse: '#ffffff',
      accent: '#8b5cf6',
      accentHover: '#a78bfa',
      accentMuted: 'rgba(139, 92, 246, 0.15)',
      accentGlow: 'rgba(139, 92, 246, 0.5)',
      border: '#312e81',
      borderHover: '#8b5cf6',
      borderActive: '#8b5cf6',
      codeBg: '#0f0f15',
      codeHeader: '#1a1a24',
      codeBorder: '#312e81',
      codeText: '#e0e7ff',
      success: '#34d399',
      warning: '#fbbf24',
      danger: '#f87171',
    },
    typography: {
      fontFamily: {
        heading: 'Poppins, Inter, system-ui, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'Fira Code, JetBrains Mono, monospace',
      },
      fontSize: {
        title: '2.75rem',
        sectionTitle: '2rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.2',
        normal: '1.5',
        relaxed: '1.8',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2.5rem',
      splitGap: '3.5rem',
    },
    borders: {
      radius: {
        sm: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
      },
    },
    shadows: {
      card: '0 10px 15px -3px rgba(139, 92, 246, 0.3)',
      code: '0 25px 50px -12px rgba(139, 92, 246, 0.4)',
      image: '0 25px 50px -12px rgba(139, 92, 246, 0.3)',
    },
    animations: {
      slideTransition: 'zoom',
      sectionEntrance: 'scale',
      codeEffect: 'fade-in',
      staggerDelay: '150ms',
      duration: {
        fast: '300ms',
        normal: '500ms',
        slow: '900ms',
      },
    },
    codeTheme: 'atom-one-dark',
    background: {
      type: 'gradient',
      gradient: {
        angle: '135deg',
        stops: [
          { color: '#0a0a0f', position: '0%' },
          { color: '#1a1a24', position: '50%' },
          { color: '#0a0a0f', position: '100%' },
        ],
      },
    },
  },

  /**
   * Minimal Light - Clean light theme
   * Clean, corporate
   */
  'minimal-light': {
    colors: {
      bg: '#ffffff',
      bgAlt: '#f8fafc',
      surface: '#f1f5f9',
      surfaceAlt: '#e2e8f0',
      overlay: 'rgba(0, 0, 0, 0.5)',
      textPrimary: '#1e293b',
      textSecondary: '#64748b',
      textMuted: '#94a3b8',
      textInverse: '#ffffff',
      accent: '#2563eb',
      accentHover: '#1d4ed8',
      accentMuted: 'rgba(37, 99, 235, 0.1)',
      accentGlow: 'rgba(37, 99, 235, 0.3)',
      border: '#e2e8f0',
      borderHover: '#2563eb',
      borderActive: '#2563eb',
      codeBg: '#1e293b',
      codeHeader: '#334155',
      codeBorder: '#475569',
      codeText: '#e2e8f0',
      success: '#16a34a',
      warning: '#ca8a04',
      danger: '#dc2626',
    },
    typography: {
      fontFamily: {
        heading: 'Inter, system-ui, -apple-system, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'JetBrains Mono, Fira Code, Consolas, monospace',
      },
      fontSize: {
        title: '2.5rem',
        sectionTitle: '1.875rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.6',
        relaxed: '1.8',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2rem',
      splitGap: '3rem',
    },
    borders: {
      radius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
    },
    shadows: {
      card: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      code: '0 20px 25px -5px rgb(0 0 0 / 0.15)',
      image: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
    animations: {
      slideTransition: 'fade',
      sectionEntrance: 'fade-up',
      codeEffect: 'fade-in',
      staggerDelay: '80ms',
      duration: {
        fast: '200ms',
        normal: '350ms',
        slow: '700ms',
      },
    },
    codeTheme: 'github',
    background: {
      type: 'solid',
    },
  },

  /**
   * Sunset - Warm dark theme with orange/amber accents
   * Warm, inviting
   */
  'sunset': {
    colors: {
      bg: '#1a0f0a',
      bgAlt: '#1f140e',
      surface: '#2a1810',
      surfaceAlt: '#3d2418',
      overlay: 'rgba(26, 15, 10, 0.9)',
      textPrimary: '#fef3c7',
      textSecondary: '#fcd34d',
      textMuted: '#f59e0b',
      textInverse: '#1a0f0a',
      accent: '#f97316',
      accentHover: '#fb923c',
      accentMuted: 'rgba(249, 115, 22, 0.15)',
      accentGlow: 'rgba(249, 115, 22, 0.5)',
      border: '#78350f',
      borderHover: '#f97316',
      borderActive: '#f97316',
      codeBg: '#1c0c06',
      codeHeader: '#2a1810',
      codeBorder: '#78350f',
      codeText: '#fef3c7',
      success: '#84cc16',
      warning: '#eab308',
      danger: '#ef4444',
    },
    typography: {
      fontFamily: {
        heading: 'Inter, system-ui, -apple-system, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'Fira Code, JetBrains Mono, monospace',
      },
      fontSize: {
        title: '2.75rem',
        sectionTitle: '2rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2rem',
      splitGap: '3rem',
    },
    borders: {
      radius: {
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
    },
    shadows: {
      card: '0 4px 6px -1px rgba(249, 115, 22, 0.3)',
      code: '0 25px 50px -12px rgba(249, 115, 22, 0.4)',
      image: '0 20px 25px -5px rgba(249, 115, 22, 0.3)',
    },
    animations: {
      slideTransition: 'fade',
      sectionEntrance: 'fade-up',
      codeEffect: 'typewriter',
      staggerDelay: '100ms',
      duration: {
        fast: '200ms',
        normal: '400ms',
        slow: '800ms',
      },
    },
    codeTheme: 'atom-one-dark',
    background: {
      type: 'gradient',
      gradient: {
        angle: '135deg',
        stops: [
          { color: '#1a0f0a', position: '0%' },
          { color: '#2a1810', position: '100%' },
        ],
      },
    },
  },

  /**
   * Dracula - Classic Dracula color scheme
   * Fun, familiar to devs
   */
  'dracula': {
    colors: {
      bg: '#282a36',
      bgAlt: '#21222c',
      surface: '#1e1f29',
      surfaceAlt: '#44475a',
      overlay: 'rgba(40, 42, 54, 0.9)',
      textPrimary: '#f8f8f2',
      textSecondary: '#6272a4',
      textMuted: '#44475a',
      textInverse: '#282a36',
      accent: '#bd93f9',
      accentHover: '#d4bfff',
      accentMuted: 'rgba(189, 147, 249, 0.15)',
      accentGlow: 'rgba(189, 147, 249, 0.5)',
      border: '#44475a',
      borderHover: '#bd93f9',
      borderActive: '#bd93f9',
      codeBg: '#1e1f29',
      codeHeader: '#44475a',
      codeBorder: '#6272a4',
      codeText: '#f8f8f2',
      success: '#50fa7b',
      warning: '#f1fa8c',
      danger: '#ff5555',
    },
    typography: {
      fontFamily: {
        heading: 'Inter, system-ui, -apple-system, sans-serif',
        body: 'Inter, system-ui, -apple-system, sans-serif',
        mono: 'Fira Code, JetBrains Mono, monospace',
      },
      fontSize: {
        title: '2.5rem',
        sectionTitle: '1.875rem',
        body: '1.5rem',
        small: '0.875rem',
        code: '0.875rem',
        breadcrumb: '1.25rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.25',
        normal: '1.5',
        relaxed: '1.75',
      },
    },
    spacing: {
      contentPadding: '60px',
      sectionGap: '2rem',
      splitGap: '3rem',
    },
    borders: {
      radius: {
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
    },
    shadows: {
      card: '0 4px 6px -1px rgb(0 0 0 / 0.3)',
      code: '0 25px 50px -12px rgb(0 0 0 / 0.5)',
      image: '0 20px 25px -5px rgb(0 0 0 / 0.3)',
    },
    animations: {
      slideTransition: 'fade',
      sectionEntrance: 'fade-up',
      codeEffect: 'typewriter',
      staggerDelay: '100ms',
      duration: {
        fast: '200ms',
        normal: '400ms',
        slow: '800ms',
      },
    },
    codeTheme: 'atom-one-dark',
    background: {
      type: 'solid',
    },
  },
};

/**
 * Get a theme by name, with fallback to github-dark
 */
export function getTheme(name: string): DesignTokens {
  return themes[name] || themes['github-dark'];
}

/**
 * Get list of all available theme names
 */
export function getThemeNames(): string[] {
  return Object.keys(themes);
}
