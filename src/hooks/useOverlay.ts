import { useEffect } from 'react';

type LenisControl = { stop?: () => void; start?: () => void };

export function useOverlay(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;

    const lenis = (window as unknown as { __lenis?: LenisControl }).__lenis;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    lenis?.stop?.();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start?.();
    };
  }, [isOpen, onClose]);
}
