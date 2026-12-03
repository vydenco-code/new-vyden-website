import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => {
            const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;
            if (lenis) lenis.scrollTo(0, { offset: 0 });
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Back to top"
          className="fixed bottom-[calc(76px+env(safe-area-inset-bottom,0px))] right-4 z-[45] w-11 h-11 rounded-full border border-white/25 bg-navy-deep/90 backdrop-blur-sm text-white flex items-center justify-center hover:border-gold hover:text-gold transition-colors cursor-pointer lg:bottom-7 lg:left-7 lg:right-auto lg:w-12 lg:h-12 [@media(max-height:460px)_and_(orientation:landscape)]:bottom-4"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
