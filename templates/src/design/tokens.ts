/**
 * Design Token System for CodeSlides
 * 
 * Defines the complete design token interface and default values.
 * All visual properties flow through these tokens.
 */

export interface DesignTokens {
  // --- Color Palette ---
  colors: {
    // Backgrounds
    bg: string;              // Main background
    bgAlt: string;           // Alternate background (sidebar)
    surface: string;         // Card/elevated surfaces
    surfaceAlt: string;      // Secondary surface (code header)
    overlay: string;         // Overlay/modal backgrounds

    // Text
    textPrimary: string;     // Primary text
    textSecondary: string;   // Secondary/muted text
    textMuted: string;       // Faint text (labels)
    textInverse: string;     // Text on accent backgrounds

    // Accents
    accent: string;          // Primary accent
    accentHover: string;     // Accent hover state
    accentMuted: string;     // Accent at low opacity (bg tints)
    accentGlow: string;      // Glow/shadow color

    // Borders
    border: string;          // Default border
    borderHover: string;     // Border on hover
    borderActive: string;    // Active/focus border

    // Code Block
    codeBg: string;          // Code block background
    codeHeader: string;      // Code block header
    codeBorder: string;      // Code block border
    codeText: string;        // Code text color

    // Semantic
    success: string;         // Green (window dot, success states)
    warning: string;         // Yellow (window dot, warnings)
    danger: string;          // Red (window dot, errors)
  };

  // --- Typography ---
  typography: {
    fontFamily: {
      heading: string;       // e.g., "Inter, system-ui, sans-serif"
      body: string;          // e.g., "Inter, system-ui, sans-serif"
      mono: string;          // e.g., "JetBrains Mono, monospace"
    };
    fontSize: {
      title: string;         // Slide title (e.g., "2.5rem")
      sectionTitle: string;  // Section heading (e.g., "1.875rem")
      body: string;          // Body text (e.g., "1.5rem")
      small: string;         // Small/caption text
      code: string;          // Code font size
      breadcrumb: string;    // Breadcrumb text
    };
    fontWeight: {
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
    };
    lineHeight: {
      tight: string;
      normal: string;
      relaxed: string;
    };
  };

  // --- Spacing ---
  spacing: {
    contentPadding: string;  // Main content area padding
    sectionGap: string;      // Gap between sections
    splitGap: string;        // Gap in split layout
  };

  // --- Borders & Radius ---
  borders: {
    radius: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
  };

  // --- Shadows ---
  shadows: {
    card: string;
    code: string;
    image: string;
  };

  // --- Animations ---
  animations: {
    slideTransition: 'fade' | 'slide' | 'zoom' | 'none';
    sectionEntrance: 'fade-up' | 'fade' | 'scale' | 'none';
    codeEffect: 'typewriter' | 'fade-in' | 'none';
    staggerDelay: string;    // e.g., "100ms"
    duration: {
      fast: string;
      normal: string;
      slow: string;
    };
  };

  // --- Code Highlighting ---
  codeTheme: string;         // highlight.js theme name

  // --- Background Decoration ---
  background?: {
    type: 'solid' | 'gradient' | 'pattern';
    gradient?: {
      angle: string;
      stops: Array<{ color: string; position: string }>;
    };
    pattern?: {
      name: 'dots' | 'grid' | 'diagonal' | 'none';
      color: string;
      opacity: number;
    };
  };
}

/**
 * Default tokens matching current CodeSlides appearance
 */
export const defaultTokens: DesignTokens = {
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
};
