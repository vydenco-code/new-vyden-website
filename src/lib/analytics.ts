export const GA_MEASUREMENT_ID = 'G-DLX2SHMM4T';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function initAnalytics(): void {
  if (!import.meta.env.PROD || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  if (document.getElementById('vyden-ga-script')) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(..._args: unknown[]) {
      window.dataLayer?.push(arguments);
    };
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.id = 'vyden-ga-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (!import.meta.env.PROD || typeof window === 'undefined') {
    return;
  }

  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}

export function trackLead(service: string): void {
  if (!import.meta.env.PROD || typeof window === 'undefined') {
    return;
  }

  window.gtag?.('event', 'generate_lead', {
    service_category: service || 'General',
  });
}
