/**
 * Layout Engine for CodeSlides
 * 
 * Provides rendering functions for different layout types.
 */

/**
 * Render linear layout (default stacked sections)
 */
export function renderLinearLayout(sectionsHtml: string): string {
  return `<div class="cs-layout-linear">${sectionsHtml}</div>`;
}

/**
 * Render split layout (left/right columns)
 */
export function renderSplitLayout(leftHtml: string, rightHtml: string): string {
  return `
    <div class="cs-layout-split grid grid-cols-2 gap-[var(--cs-spacing-split-gap)]">
      <div class="cs-split-left">${leftHtml}</div>
      <div class="cs-split-right">${rightHtml}</div>
    </div>
  `;
}

/**
 * Render centered layout (content centered with max-width)
 */
export function renderCenteredLayout(sectionsHtml: string): string {
  return `
    <div class="cs-layout-centered flex items-center justify-center min-h-[70vh]">
      <div class="max-w-4xl mx-auto text-center">${sectionsHtml}</div>
    </div>
  `;
}

/**
 * Render hero layout (large title area with content below)
 */
export function renderHeroLayout(title: string, subtitle: string | undefined, sectionsHtml: string): string {
  const subtitleHtml = subtitle 
    ? `<p class="text-[var(--cs-font-size-section-title)] text-[var(--cs-color-text-secondary)] mt-6 font-normal">${subtitle}</p>`
    : '';
  
  return `
    <div class="cs-layout-hero">
      <div class="text-center mb-16">
        <h1 class="text-6xl font-bold text-[var(--cs-color-text-primary)] mb-4">${title}</h1>
        ${subtitleHtml}
      </div>
      <div class="max-w-5xl mx-auto">${sectionsHtml}</div>
    </div>
  `;
}

/**
 * Render grid layout (CSS grid with configurable columns)
 */
export function renderGridLayout(sectionsHtml: string, columns: number = 2): string {
  const gridCols = columns === 3 ? 'grid-cols-3' : 'grid-cols-2';
  
  return `
    <div class="cs-layout-grid grid ${gridCols} gap-8">
      ${sectionsHtml}
    </div>
  `;
}
