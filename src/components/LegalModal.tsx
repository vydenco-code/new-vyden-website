import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { getLegalContent } from '../data/legal';
import { useOverlay } from '../hooks/useOverlay';
import { useSheetSwipe } from '../hooks/useSheetSwipe';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: string;
}

export default function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  useOverlay(isOpen, onClose);
  const sheetRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const { handleTouchProps, sheetTouchProps } = useSheetSwipe({
    isOpen,
    onClose,
    sheetRef,
    backdropRef,
    scrollRef: bodyScrollRef,
  });

  const content = getLegalContent(onClose);
  const activeContent = content[type] || { title: 'Legal Information', body: <p>Content not found.</p> };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          key="legal-modal-container" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-10"
        >
          <div
            ref={backdropRef}
            onClick={onClose}
            className="absolute inset-0 bg-navy-deep/80 backdrop-blur-sm touch-none"
          />
          <motion.div
            ref={sheetRef}
            {...sheetTouchProps}
            role="dialog"
            aria-modal="true"
            aria-label="Legal Information"
            tabIndex={-1}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 36 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl bg-white rounded-t-2xl sm:rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[86dvh] sm:max-h-[82dvh]"
          >
            <div {...handleTouchProps} className="touch-none select-none sm:touch-auto">
              <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-off-white" aria-hidden="true">
                <span className="w-11 h-1.5 rounded-full bg-slate-300" />
              </div>
              <div className="px-6 py-4 sm:py-5 flex items-center justify-between bg-off-white border-b border-slate-200/70 shrink-0">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-deep tracking-wide">{activeContent.title}</h3>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-slate-200 rounded-full transition-colors text-navy-deep cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div
              ref={bodyScrollRef}
              data-lenis-prevent
              className="p-5 sm:p-8 overflow-y-auto overscroll-contain custom-scrollbar flex-1 min-h-0"
            >
              {activeContent.body}
            </div>
            <div className="px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] bg-off-white border-t border-slate-200/70 flex justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto bg-navy-deep text-white px-6 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-widest hover:bg-navy-mid transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
