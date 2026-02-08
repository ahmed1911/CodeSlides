export interface ProjectNode {
  type: 'folder' | 'file' | 'slide';
  children?: { [key: string]: ProjectNode };
  icon?: string;
  content?: SlideContent;
}

export interface ProjectStructure {
  [key: string]: ProjectNode;
}

// --- Layout Types ---
export type SlideLayout = 'linear' | 'split' | 'centered' | 'hero' | 'grid';

// --- Design Override ---
export interface SlideDesignOverride {
  accentColor?: string;
  backgroundColor?: string;
  backgroundGradient?: string;
  textColor?: string;
  className?: string;
}

// --- Slide Section ---
export type SlideSection =
  | { type: 'text'; title?: string; content: string; slot?: 'left' | 'right' }
  | { type: 'list'; title?: string; items: string[]; listStyle?: 'bullets' | 'numbered'; slot?: 'left' | 'right' }
  | { type: 'code'; title?: string; code: string | string[]; language?: string; slot?: 'left' | 'right' }
  | { type: 'images'; title?: string; images: (string | { src: string; width?: string | number })[]; slot?: 'left' | 'right'; border?: boolean };

// --- Slide Content (extended) ---
export interface SlideContent {
  title?: string;
  subtitle?: string;
  sections?: SlideSection[];
  layout?: SlideLayout;
  gridColumns?: 2 | 3;
  design?: SlideDesignOverride;
  listStyle?: 'bullets' | 'numbered';
  show?: boolean;
  [key: string]: any;
}

// --- Theme Configuration in META ---
export interface ThemeConfig {
  name?: string;             // Pre-built theme name
  fonts?: {
    heading?: string;
    body?: string;
    mono?: string;
  };
  animations?: {
    slideTransition?: 'fade' | 'slide' | 'zoom' | 'none';
    sectionEntrance?: 'fade-up' | 'fade' | 'scale' | 'none';
    codeEffect?: 'typewriter' | 'fade-in' | 'none';
  };
  customTokens?: Record<string, any>;  // Direct CSS variable overrides
}

// --- Presentation META (extended) ---
export interface PresentationMeta {
  projectTitle?: string;
  accentColor?: string;       // Backward compatible
  backgroundColor?: string;   // Backward compatible
  theme?: string | ThemeConfig;  // NEW: theme selection
  [key: string]: any;
}

export interface PresentationContent {
  __META__?: PresentationMeta;
  [filePath: string]: SlideContent | any;
}
