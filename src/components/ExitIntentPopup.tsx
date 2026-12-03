import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check } from 'lucide-react';
import { useInquiry } from '../inquiry';
import { SITE } from '../data/site';
import { useOverlay } from '../hooks/useOverlay';
import { useCopy } from '../hooks/useCopy';

export default function ExitIntentPopup() {
  const openInquiry = useInquiry();
  const { copiedKey, copy } = useCopy();
  const [isOpen, setIsOpen] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    if (hasTriggered) return;
    if (document.querySelector('[role="dialog"]')) return;
    if (e.clientY <= 0) {
      setIsOpen(true);
      setHasTriggered(true);
      try {
        localStorage.setItem('vyden-exit-popup', '1');
      } catch {}
    }
  }, [hasTriggered]);

  useEffect(() => {
    try {
      if (localStorage.getItem('vyden-exit-popup') === '1') {
        setHasTriggered(true);
        return;
      }
    } catch {}
    let armed = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, 15000);
    const onLeave = (e: MouseEvent) => {
      if (!armed) return;
      handleMouseLeave(e);
    };
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [handleMouseLeave]);

  const close = useCallback(() => setIsOpen(false), []);
  useOverlay(isOpen, close);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="exit-intent-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          onClick={close}
        >
          <div className="absolute inset-0 bg-navy-deep/90 backdrop-blur-md" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Free Marketing Audit"
            tabIndex={-1}
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative bg-white rounded-sm shadow-2xl p-8 md:p-10 max-w-md w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 text-slate-400 hover:text-navy-deep transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <p className="text-[0.65rem] uppercase tracking-[0.22em] text-slate-400 mb-3">Before You Go</p>
            <h3 className="font-serif text-3xl text-navy-deep mb-3">Have a project in mind?</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-light mb-7">
              Share what you're working on and our team will get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                close();
                openInquiry();
              }}
              className="inline-flex items-center gap-2.5 bg-navy-deep text-white px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] hover:bg-navy-mid transition-colors cursor-pointer"
            >
              Schedule a Callback
            </button>
            <div className="mt-5 text-xs text-slate-400">
              Or call{' '}
              <button
                type="button"
                onClick={() => copy('exit-phone', SITE.phoneDisplay)}
                className="inline-flex items-center gap-1 text-navy-deep font-medium hover:underline cursor-pointer"
              >
                {SITE.phoneDisplay}
                {copiedKey === 'exit-phone' ? <Check size={12} className="text-gold" /> : <Copy size={11} className="text-slate-400" />}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}