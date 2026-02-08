/**
 * Animation Engine for CodeSlides
 * 
 * Provides animation utilities and transition helpers.
 */

/**
 * Wait for an animation to complete
 */
export function animationEnd(element: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    const handler = () => {
      element.removeEventListener('animationend', handler);
      resolve();
    };
    element.addEventListener('animationend', handler);
    
    // Fallback timeout in case animation doesn't fire
    setTimeout(() => {
      element.removeEventListener('animationend', handler);
      resolve();
    }, 1000);
  });
}

/**
 * Transition between slides with animation
 */
export async function transitionSlide(
  contentArea: HTMLElement,
  transitionType: 'fade' | 'slide' | 'zoom' | 'none',
  renderCallback: () => void
): Promise<void> {
  if (transitionType === 'none') {
    renderCallback();
    return;
  }
  
  // Exit animation
  contentArea.classList.add(`cs-exit-${transitionType}`);
  await animationEnd(contentArea);
  contentArea.classList.remove(`cs-exit-${transitionType}`);
  
  // Update content
  renderCallback();
  
  // Enter animation
  contentArea.classList.add(`cs-enter-${transitionType}`);
  await animationEnd(contentArea);
  contentArea.classList.remove(`cs-enter-${transitionType}`);
}

/**
 * Apply stagger delay to elements
 */
export function applyStaggerDelay(elements: NodeListOf<Element> | Element[]): void {
  Array.from(elements).forEach((el, index) => {
    if (el instanceof HTMLElement) {
      el.style.setProperty('--section-index', String(index));
    }
  });
}
