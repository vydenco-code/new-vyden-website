import { useEffect } from 'react';
import { trackPageView } from '../lib/analytics';

export const BASE_TITLE = 'Vyden Co.';
export const SITE_ORIGIN = 'https://www.vyden.co.in';
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export interface PageMetaOptions {
  robots?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function usePageMeta(title: string, description?: string, options?: PageMetaOptions) {
  const robots = options?.robots ?? DEFAULT_ROBOTS;
  const jsonLdString = options?.jsonLd ? JSON.stringify(options.jsonLd) : '';

  useEffect(() => {
    const fullTitle = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;
    document.title = fullTitle;

    const cleanPath = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;
    trackPageView(cleanPath, fullTitle);

    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', fullTitle);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', fullTitle);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robots);

    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
    }

    const existingScript = document.getElementById('route-jsonld');
    if (jsonLdString) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(script);
      }
      return () => {
        script.remove();
      };
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, robots, jsonLdString]);
}
