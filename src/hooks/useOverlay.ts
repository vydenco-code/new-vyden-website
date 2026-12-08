import { useEffect } from 'react';

type LenisControl = { stop?: () => void; start?: () => void };

export function useOverlay(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;

    const prevDocOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const lenis = (window as unknown as { __lenis?: LenisControl }).__lenis;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    lenis?.stop?.();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevDocOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenis?.start?.();
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen, onClose]);
}
