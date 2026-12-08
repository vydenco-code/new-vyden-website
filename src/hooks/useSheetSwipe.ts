import { useEffect, useRef } from 'react';
import type { RefObject, TouchEvent } from 'react';

interface UseSheetSwipeOptions {
  isOpen: boolean;
  onClose: () => void;
  sheetRef: RefObject<HTMLDivElement | null>;
  backdropRef?: RefObject<HTMLDivElement | null>;
  scrollRef?: RefObject<HTMLDivElement | null>;
}

const isMobileSheet = () => typeof window !== 'undefined' && window.innerWidth < 640;

/**
 * Enables native pull-down-to-dismiss on mobile bottom sheets without blocking
 * inner vertical scrolling when content is scrolled past the top edge.
 */
export function useSheetSwipe({
  isOpen,
  onClose,
  sheetRef,
  backdropRef,
  scrollRef,
}: UseSheetSwipeOptions) {
  const drag = useRef({
    active: false,
    fromHandle: false,
    lockedDirection: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    dy: 0,
    lastStartEvent: null as Event | null,
  });
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetStyles = () => {
    const sheet = sheetRef.current;
    const backdrop = backdropRef?.current;
    const overlay = sheet?.parentElement ?? null;
    if (sheet) {
      sheet.style.transform = '';
      sheet.style.transition = '';
      sheet.style.visibility = '';
      sheet.style.pointerEvents = '';
    }
    if (backdrop) {
      backdrop.style.opacity = '';
      backdrop.style.transition = '';
      backdrop.style.visibility = '';
      backdrop.style.pointerEvents = '';
    }
    if (overlay) {
      overlay.style.visibility = '';
      overlay.style.pointerEvents = '';
    }
  };

  useEffect(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    drag.current.active = false;
    drag.current.lockedDirection = false;
    drag.current.dy = 0;

    // Only reset inline drag styles when opening. Clearing translateY(100%) on close
    // causes a split-second white flash while AnimatePresence finishes unmounting.
    if (isOpen) {
      resetStyles();
    }

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    };
  }, [isOpen]);

  const beginTouch = (e: TouchEvent<HTMLDivElement>, fromHandle: boolean) => {
    if (fromHandle) {
      drag.current.lastStartEvent = e.nativeEvent;
    } else if (drag.current.lastStartEvent === e.nativeEvent) {
      return;
    }

    if (!isOpen || !isMobileSheet() || e.touches.length !== 1) return;

    const target = e.target as HTMLElement | null;
    if (fromHandle && target?.closest('button, a, input, select, textarea')) return;
    if (!fromHandle && target?.closest('input, textarea, select')) return;
    if (!fromHandle && scrollRef?.current && scrollRef.current.scrollTop > 2) return;

    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }

    drag.current.active = true;
    drag.current.fromHandle = fromHandle;
    drag.current.lockedDirection = false;
    drag.current.startX = e.touches[0].clientX;
    drag.current.startY = e.touches[0].clientY;
    drag.current.startTime = performance.now();
    drag.current.dy = 0;
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const s = drag.current;
    if (!s.active || e.touches.length !== 1) return;

    const dx = e.touches[0].clientX - s.startX;
    const dy = e.touches[0].clientY - s.startY;

    if (!s.lockedDirection) {
      if (Math.abs(dy) <= 6 && Math.abs(dx) <= 6) return;
      if (!s.fromHandle && scrollRef?.current && scrollRef.current.scrollTop > 2) {
        s.active = false;
        return;
      }
      if (dy > 6 && Math.abs(dy) > Math.abs(dx)) {
        s.lockedDirection = true;
      } else {
        s.active = false;
        return;
      }
    }

    const clampedDy = Math.max(0, dy);
    s.dy = clampedDy;

    if (sheetRef.current) {
      sheetRef.current.style.transition = 'none';
      sheetRef.current.style.transform = `translateY(${clampedDy}px)`;
    }
    if (backdropRef?.current) {
      backdropRef.current.style.transition = 'none';
      backdropRef.current.style.opacity = String(Math.max(0.15, 1 - clampedDy / 360));
    }
  };

  const finishTouch = () => {
    const s = drag.current;
    if (!s.active) return;

    const dy = s.dy;
    const elapsed = Math.max(1, performance.now() - s.startTime);
    const velocity = dy / elapsed;

    s.active = false;
    s.lockedDirection = false;
    s.dy = 0;

    if (dy <= 0) {
      resetStyles();
      return;
    }

    if (dy > 90 || (dy > 35 && velocity > 0.45)) {
      if (sheetRef.current) {
        sheetRef.current.style.transition = 'transform 180ms ease-out';
        sheetRef.current.style.transform = 'translateY(100%)';
      }
      if (backdropRef?.current) {
        backdropRef.current.style.transition = 'opacity 180ms ease-out';
        backdropRef.current.style.opacity = '0';
      }
      closeTimerRef.current = setTimeout(() => {
        const sheet = sheetRef.current;
        const backdrop = backdropRef?.current;
        const overlay = sheet?.parentElement ?? null;
        if (sheet) {
          sheet.style.visibility = 'hidden';
          sheet.style.pointerEvents = 'none';
        }
        if (backdrop) {
          backdrop.style.visibility = 'hidden';
          backdrop.style.pointerEvents = 'none';
        }
        if (overlay) {
          overlay.style.visibility = 'hidden';
          overlay.style.pointerEvents = 'none';
        }
        onClose();
      }, 180);
    } else {
      if (sheetRef.current) {
        sheetRef.current.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        sheetRef.current.style.transform = 'translateY(0)';
      }
      if (backdropRef?.current) {
        backdropRef.current.style.transition = 'opacity 220ms ease-out';
        backdropRef.current.style.opacity = '1';
      }
      snapTimerRef.current = setTimeout(() => {
        resetStyles();
      }, 220);
    }
  };

  return {
    handleTouchProps: {
      onTouchStart: (e: TouchEvent<HTMLDivElement>) => beginTouch(e, true),
    },
    sheetTouchProps: {
      onTouchStart: (e: TouchEvent<HTMLDivElement>) => beginTouch(e, false),
      onTouchMove,
      onTouchEnd: finishTouch,
      onTouchCancel: finishTouch,
    },
  };
}
