'use client';

import { useEffect } from 'react';

// Dev-only accessibility audit using axe-core via CDN (no bundler dependency)
export default function A11yAudit() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;

    const existing = document.querySelector('#axe-core-cdn');
    if (existing) {
      runAxe();
      return;
    }

    const script = document.createElement('script');
    script.id = 'axe-core-cdn';
    script.src = 'https://unpkg.com/axe-core@4.7.2/axe.min.js';
    script.async = true;
    script.onload = () => runAxe();
    document.head.appendChild(script);

    function runAxe() {
      try {
        // @ts-ignore
        if (window.axe && typeof window.axe.run === 'function') {
          // @ts-ignore
          window.axe.configure({ rules: [{ id: 'color-contrast', enabled: true }] });
          // @ts-ignore
          window.axe.run(document, { resultTypes: ['violations'] }).then((results: any) => {
            if (results.violations?.length) {
              // eslint-disable-next-line no-console
              console.warn('[A11yAudit] Violations:', results.violations);
            }
          }).catch(() => {});
        }
      } catch {}
    }
  }, []);

  return null;
}


