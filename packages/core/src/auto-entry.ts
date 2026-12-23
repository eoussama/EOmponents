// Side-effect entry: `import '@eomponents/core/auto'` initialises the page.
import { autoInit } from './auto';

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => autoInit(), { once: true });
  } else {
    autoInit();
  }
}

export { autoInit };
