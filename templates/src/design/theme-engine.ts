/**
 * Theme Engine for CodeSlides
 * 
 * Handles theme resolution, merging overrides, and CSS variable generation.
 */

import { DesignTokens } from './tokens';
import { getTheme } from './themes';

/**
 * Helper to convert hex color to RGB components (for opacity support)
 */
function hexToRgb(hex: string): string | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
    : null;
}

/**
 * Deep merge two objects
 */
function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const result = { ...target } as any;
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {} as any, source[key] as any);
    } else if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  
  return result as T;
}

/**
 * Resolve theme from meta configuration
 */
export function resolveTheme(meta: any): DesignTokens {
  // Start with default theme (github-dark)
  let themeName = 'github-dark';
  let tokens = getTheme(themeName);
  
  if (!meta) return tokens;
  
  // If meta.theme is a string, load that theme
  if (typeof meta.theme === 'string') {
    themeName = meta.theme;
    tokens = getTheme(themeName);
  }
  // If meta.theme is an object, start with the named theme and merge overrides
  else if (typeof meta.theme === 'object' && meta.theme.name) {
    themeName = meta.theme.name;
    tokens = getTheme(themeName);
    
    // Apply font overrides
    if (meta.theme.fonts) {
      if (meta.theme.fonts.heading) {
        tokens.typography.fontFamily.heading = meta.theme.fonts.heading;
      }
      if (meta.theme.fonts.body) {
        tokens.typography.fontFamily.body = meta.theme.fonts.body;
      }
      if (meta.theme.fonts.mono) {
        tokens.typography.fontFamily.mono = meta.theme.fonts.mono;
      }
    }
    
    // Apply animation overrides
    if (meta.theme.animations) {
      tokens.animations = { ...tokens.animations, ...meta.theme.animations };
    }
    
    // Apply custom token overrides (deep merge)
    if (meta.theme.customTokens) {
      tokens = deepMerge(tokens, meta.theme.customTokens);
    }
  }
  
  // Backward compatibility: apply legacy accentColor and backgroundColor
  if (meta.accentColor) {
    tokens.colors.accent = meta.accentColor;
    tokens.colors.accentHover = meta.accentColor;
    tokens.colors.borderActive = meta.accentColor;
    // Generate muted and glow variants
    const rgb = hexToRgb(meta.accentColor);
    if (rgb) {
      tokens.colors.accentMuted = `rgba(${rgb.replace(/ /g, ', ')}, 0.15)`;
      tokens.colors.accentGlow = `rgba(${rgb.replace(/ /g, ', ')}, 0.5)`;
    }
  }
  
  if (meta.backgroundColor) {
    tokens.colors.bg = meta.backgroundColor;
    tokens.colors.bgAlt = meta.backgroundColor;
  }
  
  return tokens;
}

/**
 * Convert design tokens to CSS custom properties string
 */
export function tokensToCSS(tokens: DesignTokens): string {
  const lines: string[] = [':root {'];
  
  // Colors
  lines.push('  /* Colors */');
  lines.push(`  --cs-color-bg: ${tokens.colors.bg};`);
  lines.push(`  --cs-color-bg-alt: ${tokens.colors.bgAlt};`);
  lines.push(`  --cs-color-surface: ${tokens.colors.surface};`);
  lines.push(`  --cs-color-surface-alt: ${tokens.colors.surfaceAlt};`);
  lines.push(`  --cs-color-overlay: ${tokens.colors.overlay};`);
  lines.push(`  --cs-color-text-primary: ${tokens.colors.textPrimary};`);
  lines.push(`  --cs-color-text-secondary: ${tokens.colors.textSecondary};`);
  lines.push(`  --cs-color-text-muted: ${tokens.colors.textMuted};`);
  lines.push(`  --cs-color-text-inverse: ${tokens.colors.textInverse};`);
  
  // Accent (store as both hex and RGB)
  const accentRgb = hexToRgb(tokens.colors.accent);
  if (accentRgb) {
    lines.push(`  --cs-color-accent-rgb: ${accentRgb};`);
  }
  lines.push(`  --cs-color-accent: ${tokens.colors.accent};`);
  lines.push(`  --cs-color-accent-hover: ${tokens.colors.accentHover};`);
  lines.push(`  --cs-color-accent-muted: ${tokens.colors.accentMuted};`);
  lines.push(`  --cs-color-accent-glow: ${tokens.colors.accentGlow};`);
  
  // Borders
  lines.push(`  --cs-color-border: ${tokens.colors.border};`);
  lines.push(`  --cs-color-border-hover: ${tokens.colors.borderHover};`);
  lines.push(`  --cs-color-border-active: ${tokens.colors.borderActive};`);
  
  // Code
  lines.push(`  --cs-color-code-bg: ${tokens.colors.codeBg};`);
  lines.push(`  --cs-color-code-header: ${tokens.colors.codeHeader};`);
  lines.push(`  --cs-color-code-border: ${tokens.colors.codeBorder};`);
  lines.push(`  --cs-color-code-text: ${tokens.colors.codeText};`);
  
  // Semantic
  lines.push(`  --cs-color-success: ${tokens.colors.success};`);
  lines.push(`  --cs-color-warning: ${tokens.colors.warning};`);
  lines.push(`  --cs-color-danger: ${tokens.colors.danger};`);
  
  // Typography
  lines.push('');
  lines.push('  /* Typography */');
  lines.push(`  --cs-font-heading: ${tokens.typography.fontFamily.heading};`);
  lines.push(`  --cs-font-body: ${tokens.typography.fontFamily.body};`);
  lines.push(`  --cs-font-mono: ${tokens.typography.fontFamily.mono};`);
  lines.push(`  --cs-font-size-title: ${tokens.typography.fontSize.title};`);
  lines.push(`  --cs-font-size-section-title: ${tokens.typography.fontSize.sectionTitle};`);
  lines.push(`  --cs-font-size-body: ${tokens.typography.fontSize.body};`);
  lines.push(`  --cs-font-size-small: ${tokens.typography.fontSize.small};`);
  lines.push(`  --cs-font-size-code: ${tokens.typography.fontSize.code};`);
  lines.push(`  --cs-font-size-breadcrumb: ${tokens.typography.fontSize.breadcrumb};`);
  lines.push(`  --cs-font-weight-normal: ${tokens.typography.fontWeight.normal};`);
  lines.push(`  --cs-font-weight-medium: ${tokens.typography.fontWeight.medium};`);
  lines.push(`  --cs-font-weight-semibold: ${tokens.typography.fontWeight.semibold};`);
  lines.push(`  --cs-font-weight-bold: ${tokens.typography.fontWeight.bold};`);
  lines.push(`  --cs-line-height-tight: ${tokens.typography.lineHeight.tight};`);
  lines.push(`  --cs-line-height-normal: ${tokens.typography.lineHeight.normal};`);
  lines.push(`  --cs-line-height-relaxed: ${tokens.typography.lineHeight.relaxed};`);
  
  // Spacing
  lines.push('');
  lines.push('  /* Spacing */');
  lines.push(`  --cs-spacing-content: ${tokens.spacing.contentPadding};`);
  lines.push(`  --cs-spacing-section-gap: ${tokens.spacing.sectionGap};`);
  lines.push(`  --cs-spacing-split-gap: ${tokens.spacing.splitGap};`);
  
  // Borders & Radius
  lines.push('');
  lines.push('  /* Borders */');
  lines.push(`  --cs-radius-sm: ${tokens.borders.radius.sm};`);
  lines.push(`  --cs-radius-md: ${tokens.borders.radius.md};`);
  lines.push(`  --cs-radius-lg: ${tokens.borders.radius.lg};`);
  lines.push(`  --cs-radius-xl: ${tokens.borders.radius.xl};`);
  
  // Shadows
  lines.push('');
  lines.push('  /* Shadows */');
  lines.push(`  --cs-shadow-card: ${tokens.shadows.card};`);
  lines.push(`  --cs-shadow-code: ${tokens.shadows.code};`);
  lines.push(`  --cs-shadow-image: ${tokens.shadows.image};`);
  
  // Animations
  lines.push('');
  lines.push('  /* Animations */');
  lines.push(`  --cs-anim-duration-fast: ${tokens.animations.duration.fast};`);
  lines.push(`  --cs-anim-duration-normal: ${tokens.animations.duration.normal};`);
  lines.push(`  --cs-anim-duration-slow: ${tokens.animations.duration.slow};`);
  lines.push(`  --cs-anim-stagger: ${tokens.animations.staggerDelay};`);
  
  // Background gradient (if defined)
  if (tokens.background?.type === 'gradient' && tokens.background.gradient) {
    const stops = tokens.background.gradient.stops
      .map(stop => `${stop.color} ${stop.position}`)
      .join(', ');
    lines.push('');
    lines.push('  /* Background */');
    lines.push(`  --cs-bg-gradient: linear-gradient(${tokens.background.gradient.angle}, ${stops});`);
  }
  
  lines.push('}');
  
  return lines.join('\n');
}

/**
 * Apply design tokens to the DOM (sets CSS variables on :root)
 */
export function applyToDOM(tokens: DesignTokens): void {
  const root = document.documentElement;
  
  // Colors
  root.style.setProperty('--cs-color-bg', tokens.colors.bg);
  root.style.setProperty('--cs-color-bg-alt', tokens.colors.bgAlt);
  root.style.setProperty('--cs-color-surface', tokens.colors.surface);
  root.style.setProperty('--cs-color-surface-alt', tokens.colors.surfaceAlt);
  root.style.setProperty('--cs-color-text-primary', tokens.colors.textPrimary);
  root.style.setProperty('--cs-color-text-secondary', tokens.colors.textSecondary);
  root.style.setProperty('--cs-color-text-muted', tokens.colors.textMuted);
  root.style.setProperty('--cs-color-accent', tokens.colors.accent);
  root.style.setProperty('--cs-color-accent-hover', tokens.colors.accentHover);
  root.style.setProperty('--cs-color-accent-muted', tokens.colors.accentMuted);
  root.style.setProperty('--cs-color-accent-glow', tokens.colors.accentGlow);
  root.style.setProperty('--cs-color-border', tokens.colors.border);
  root.style.setProperty('--cs-color-code-bg', tokens.colors.codeBg);
  root.style.setProperty('--cs-color-code-header', tokens.colors.codeHeader);
  root.style.setProperty('--cs-color-code-border', tokens.colors.codeBorder);
  root.style.setProperty('--cs-color-code-text', tokens.colors.codeText);
  
  // Accent RGB for Tailwind opacity support
  const accentRgb = hexToRgb(tokens.colors.accent);
  if (accentRgb) {
    root.style.setProperty('--cs-color-accent-rgb', accentRgb);
  }
  
  // Semantic colors
  root.style.setProperty('--cs-color-success', tokens.colors.success);
  root.style.setProperty('--cs-color-warning', tokens.colors.warning);
  root.style.setProperty('--cs-color-danger', tokens.colors.danger);
  
  // Legacy variables for backward compatibility
  root.style.setProperty('--accent-color', tokens.colors.accent);
  root.style.setProperty('--accent-rgb', accentRgb || '88 166 255');
  root.style.setProperty('--bg-color', tokens.colors.bg);
  root.style.setProperty('--sidebar-color', tokens.colors.bgAlt);
}

/**
 * Generate Google Fonts link tags for theme fonts
 */
export function generateFontLinks(tokens: DesignTokens): string {
  const fontFamilies = new Set<string>();
  
  // Extract font families (first font in the stack)
  const extractFontName = (fontStack: string): string | null => {
    const match = fontStack.match(/^(?:'([^']+)'|"([^"]+)"|([^,]+))/);
    return match ? (match[1] || match[2] || match[3])?.trim() || null : null;
  };
  
  const headingFont = extractFontName(tokens.typography.fontFamily.heading);
  const bodyFont = extractFontName(tokens.typography.fontFamily.body);
  const monoFont = extractFontName(tokens.typography.fontFamily.mono);
  
  // Add to set (automatically deduplicates)
  if (headingFont && !headingFont.includes('system')) fontFamilies.add(headingFont);
  if (bodyFont && !bodyFont.includes('system')) fontFamilies.add(bodyFont);
  if (monoFont && !monoFont.includes('system')) fontFamilies.add(monoFont);
  
  // Don't generate links for system fonts
  const systemFonts = ['Inter', 'system-ui', 'sans-serif', 'monospace', 'Consolas', 'Courier'];
  const fontsToLoad = Array.from(fontFamilies).filter(
    font => !systemFonts.some(sys => font.includes(sys))
  );
  
  if (fontsToLoad.length === 0) return '';
  
  // Generate Google Fonts URL
  const fontParams = fontsToLoad.map(font => {
    // Common fonts with weights
    const weights = font.includes('Poppins') ? ':wght@400;500;600;700' : ':wght@400;500;600;700';
    return `family=${encodeURIComponent(font)}${weights}`;
  }).join('&');
  
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${fontParams}&display=swap" rel="stylesheet">`;
}

/**
 * Get the code theme stylesheet URL for highlight.js
 */
export function getCodeThemeUrl(themeName: string): string {
  return `https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/${themeName}.min.css`;
}
