import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} });

function currentPath(): string {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(currentPath);

  useEffect(() => {
    const onPop = () => {
      const next = currentPath();
      setPath(next);
      window.dispatchEvent(new CustomEvent("route-change", { detail: { path: next } }));
      if (!window.location.hash) {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;

    if (to.startsWith('#')) {
      const el = document.querySelector(to);
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -72 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const [pathname, hash] = to.split('#');
    const normalizedTarget = pathname ? pathname.replace(/\/+$/, '') || '/' : currentPath();

    if (pathname && normalizedTarget !== currentPath()) {
      window.history.pushState({}, '', to);
      setPath(currentPath());
      window.dispatchEvent(new CustomEvent("route-change", { detail: { path: currentPath() } }));
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    } else if (!hash) {
      // Already on this route (e.g. clicking the Vyden logo or active nav link) → smoothly scroll to top.
      if (window.location.hash) {
        window.history.replaceState({}, '', normalizedTarget);
      }
      if (lenis) lenis.scrollTo(0, { duration: 0.7 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (hash) {
      let attempts = 0;
      const scrollToHash = () => {
        const el = document.getElementById(hash);
        if (el) {
          if (lenis) lenis.scrollTo(el, { offset: -72 });
          else el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        if (attempts < 25) {
          attempts += 1;
          setTimeout(scrollToHash, 80);
        }
      };
      setTimeout(scrollToHash, 100);
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterValue {
  return useContext(RouterContext);
}

interface LinkProps extends HTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function Link({ to, children, className, onClick, ariaLabel, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} aria-label={ariaLabel} {...rest}>
      {children}
    </a>
  );
}
