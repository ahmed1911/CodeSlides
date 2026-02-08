import { promises as fs } from 'fs';
import { constants as fsConstants } from 'fs';
import * as path from 'path';
import { ProjectStructure } from './types';

const PLACEHOLDERS = {
  CSS: '/* INJECT_CSS */',
  JS: '/* INJECT_JS */',
  STRUCTURE: '/* INJECT_STRUCTURE */',
  TITLE: '/* INJECT_TITLE */',
  THEME_CSS: '/* INJECT_THEME_CSS */',
  FONTS: '/* INJECT_FONTS */',
  CODE_THEME_URL: '/* INJECT_CODE_THEME_URL */',
  THEME_NAME: '/* INJECT_THEME_NAME */',
} as const;

export async function generateHtml(
  structure: ProjectStructure,
  projectTitle: string,
  templateDir: string
): Promise<string> {
  try {
    // Run I/O operations in parallel
    const [indexHtml, styleCss, scriptJs, themeEngineJs] = await Promise.all([
      fs.readFile(path.join(templateDir, 'index.html'), 'utf-8'),
      fs.readFile(path.join(templateDir, 'dist/output.css'), 'utf-8'),
      fs.readFile(path.join(templateDir, 'dist/bundle.js'), 'utf-8'),
      fs.readFile(path.join(templateDir, 'dist/bundle.js'), 'utf-8').catch(() => ''),
    ]);

    const safeScriptJs = scriptJs.replace(/<\/?script/gi, '\\x3C\\/script');

    const meta = (structure as any).__META__;
    const finalTitle = meta?.projectTitle || projectTitle;

    // Generate theme CSS and metadata
    const { themeCSS, fontLinks, codeThemeUrl, themeName } = generateThemeAssets(meta);

    return indexHtml
      .replaceAll(PLACEHOLDERS.CSS, () => styleCss)
      .replaceAll(PLACEHOLDERS.JS, () => safeScriptJs)
      .replaceAll(PLACEHOLDERS.STRUCTURE, () => JSON.stringify(structure, null, 2))
      .replaceAll(PLACEHOLDERS.TITLE, () => finalTitle)
      .replaceAll(PLACEHOLDERS.THEME_CSS, () => themeCSS)
      .replaceAll(PLACEHOLDERS.FONTS, () => fontLinks)
      .replaceAll(PLACEHOLDERS.CODE_THEME_URL, () => codeThemeUrl)
      .replaceAll(PLACEHOLDERS.THEME_NAME, () => themeName);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to generate HTML: ${message}`);
  }
}

/**
 * Generate theme-related assets (CSS variables, fonts, code theme)
 * This is a simplified version that runs at build time in Node.js
 */
function generateThemeAssets(meta: any): {
  themeCSS: string;
  fontLinks: string;
  codeThemeUrl: string;
  themeName: string;
} {
  // Default theme configuration
  let themeName = 'github-dark';
  let themeConfig = getDefaultTheme();

  // Resolve theme from meta
  if (meta?.theme) {
    if (typeof meta.theme === 'string') {
      themeName = meta.theme;
      themeConfig = getThemeByName(themeName);
    } else if (typeof meta.theme === 'object' && meta.theme.name) {
      themeName = meta.theme.name;
      themeConfig = getThemeByName(themeName);
      // Apply overrides would happen here (simplified for build-time)
    }
  }

  // Apply legacy backward compatibility
  if (meta?.accentColor) {
    themeConfig.colors.accent = meta.accentColor;
  }
  if (meta?.backgroundColor) {
    themeConfig.colors.bg = meta.backgroundColor;
    themeConfig.colors.bgAlt = meta.backgroundColor;
  }

  // Generate CSS variables
  const themeCSS = generateThemeCSS(themeConfig);

  // Generate font links
  const fontLinks = generateFontLinks(themeConfig);

  // Get code theme URL
  const codeThemeUrl = getCodeThemeUrl(themeConfig.codeTheme);

  return { themeCSS, fontLinks, codeThemeUrl, themeName };
}

/**
 * Simplified theme definitions for build time
 */
function getDefaultTheme(): any {
  return {
    colors: {
      bg: '#0f1115',
      bgAlt: '#0f1115',
      surface: '#0d1117',
      surfaceAlt: '#161b22',
      textPrimary: '#c9d1d9',
      textSecondary: '#8b949e',
      textMuted: '#6e7681',
      accent: '#58a6ff',
      accentHover: '#79b8ff',
      accentMuted: 'rgba(88, 166, 255, 0.15)',
      accentGlow: 'rgba(88, 166, 255, 0.5)',
      border: '#30363d',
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
        code: '0.875rem',
        breadcrumb: '1.25rem',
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
      duration: {
        fast: '200ms',
        normal: '400ms',
        slow: '800ms',
      },
      staggerDelay: '100ms',
    },
    codeTheme: 'atom-one-dark',
  };
}

function getThemeByName(name: string): any {
  // Simplified theme selection for build time
  const themes: Record<string, any> = {
    'github-dark': getDefaultTheme(),
    'midnight-blue': {
      ...getDefaultTheme(),
      colors: {
        ...getDefaultTheme().colors,
        bg: '#0a0e1a',
        bgAlt: '#0d1225',
        surface: '#111830',
        surfaceAlt: '#162040',
        accent: '#3b82f6',
        accentHover: '#60a5fa',
        accentMuted: 'rgba(59, 130, 246, 0.15)',
        accentGlow: 'rgba(59, 130, 246, 0.4)',
        border: '#1e293b',
      },
    },
    // Add other simplified themes as needed
  };
  
  return themes[name] || themes['github-dark'];
}

function hexToRgb(hex: string): string | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
    : null;
}

function generateThemeCSS(theme: any): string {
  const lines: string[] = [':root {'];
  
  // Colors
  lines.push('  /* Colors */');
  lines.push(`  --cs-color-bg: ${theme.colors.bg};`);
  lines.push(`  --cs-color-bg-alt: ${theme.colors.bgAlt};`);
  lines.push(`  --cs-color-surface: ${theme.colors.surface};`);
  lines.push(`  --cs-color-surface-alt: ${theme.colors.surfaceAlt};`);
  lines.push(`  --cs-color-text-primary: ${theme.colors.textPrimary};`);
  lines.push(`  --cs-color-text-secondary: ${theme.colors.textSecondary};`);
  lines.push(`  --cs-color-text-muted: ${theme.colors.textMuted};`);
  
  const accentRgb = hexToRgb(theme.colors.accent);
  if (accentRgb) {
    lines.push(`  --cs-color-accent-rgb: ${accentRgb};`);
  }
  lines.push(`  --cs-color-accent: ${theme.colors.accent};`);
  lines.push(`  --cs-color-accent-hover: ${theme.colors.accentHover};`);
  lines.push(`  --cs-color-accent-muted: ${theme.colors.accentMuted};`);
  lines.push(`  --cs-color-accent-glow: ${theme.colors.accentGlow};`);
  lines.push(`  --cs-color-border: ${theme.colors.border};`);
  lines.push(`  --cs-color-code-bg: ${theme.colors.codeBg};`);
  lines.push(`  --cs-color-code-header: ${theme.colors.codeHeader};`);
  lines.push(`  --cs-color-code-border: ${theme.colors.codeBorder};`);
  lines.push(`  --cs-color-code-text: ${theme.colors.codeText};`);
  lines.push(`  --cs-color-success: ${theme.colors.success};`);
  lines.push(`  --cs-color-warning: ${theme.colors.warning};`);
  lines.push(`  --cs-color-danger: ${theme.colors.danger};`);
  
  // Typography
  lines.push('');
  lines.push('  /* Typography */');
  lines.push(`  --cs-font-heading: ${theme.typography.fontFamily.heading};`);
  lines.push(`  --cs-font-body: ${theme.typography.fontFamily.body};`);
  lines.push(`  --cs-font-mono: ${theme.typography.fontFamily.mono};`);
  lines.push(`  --cs-font-size-title: ${theme.typography.fontSize.title};`);
  lines.push(`  --cs-font-size-section-title: ${theme.typography.fontSize.sectionTitle};`);
  lines.push(`  --cs-font-size-body: ${theme.typography.fontSize.body};`);
  lines.push(`  --cs-font-size-code: ${theme.typography.fontSize.code};`);
  lines.push(`  --cs-font-size-breadcrumb: ${theme.typography.fontSize.breadcrumb};`);
  
  // Spacing
  lines.push('');
  lines.push('  /* Spacing */');
  lines.push(`  --cs-spacing-content: ${theme.spacing.contentPadding};`);
  lines.push(`  --cs-spacing-section-gap: ${theme.spacing.sectionGap};`);
  lines.push(`  --cs-spacing-split-gap: ${theme.spacing.splitGap};`);
  
  // Borders
  lines.push('');
  lines.push('  /* Borders */');
  lines.push(`  --cs-radius-sm: ${theme.borders.radius.sm};`);
  lines.push(`  --cs-radius-md: ${theme.borders.radius.md};`);
  lines.push(`  --cs-radius-lg: ${theme.borders.radius.lg};`);
  lines.push(`  --cs-radius-xl: ${theme.borders.radius.xl};`);
  
  // Shadows
  lines.push('');
  lines.push('  /* Shadows */');
  lines.push(`  --cs-shadow-card: ${theme.shadows.card};`);
  lines.push(`  --cs-shadow-code: ${theme.shadows.code};`);
  lines.push(`  --cs-shadow-image: ${theme.shadows.image};`);
  
  // Animations
  lines.push('');
  lines.push('  /* Animations */');
  lines.push(`  --cs-anim-duration-fast: ${theme.animations.duration.fast};`);
  lines.push(`  --cs-anim-duration-normal: ${theme.animations.duration.normal};`);
  lines.push(`  --cs-anim-duration-slow: ${theme.animations.duration.slow};`);
  lines.push(`  --cs-anim-stagger: ${theme.animations.staggerDelay};`);
  
  // Legacy variables for backward compatibility
  lines.push('');
  lines.push('  /* Legacy compatibility */');
  lines.push(`  --accent-color: ${theme.colors.accent};`);
  lines.push(`  --accent-rgb: ${accentRgb || '88 166 255'};`);
  lines.push(`  --bg-color: ${theme.colors.bg};`);
  lines.push(`  --sidebar-color: ${theme.colors.bgAlt};`);
  
  lines.push('}');
  
  return lines.join('\n');
}

function generateFontLinks(theme: any): string {
  // For now, return empty - fonts are optional
  // In production, we'd parse the font families and generate Google Fonts links
  return '';
}

function getCodeThemeUrl(themeName: string): string {
  return `https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/${themeName}.min.css`;
}

export async function findTemplateDir(scriptDir: string): Promise<string> {
  const searchPaths = [
    path.resolve(scriptDir, '../templates'),
    path.resolve(scriptDir, 'templates'),
    path.join(process.cwd(), 'generator-ts', 'templates'),
  ];

  for (const p of searchPaths) {
    try {
      await fs.access(path.join(p, 'index.html'), fsConstants.R_OK);
      return p;
    } catch {
      continue;
    }
  }

  throw new Error(`Template directory not found. Searched in:\n- ${searchPaths.join('\n- ')}`);
}
