import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, MessageSquare, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { SITE } from '../data/site';
import { Link, useRouter } from '../router';
import { useInquiry } from '../inquiry';
import { useOverlay } from '../hooks/useOverlay';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Custom Software', href: '/software' },
  { name: 'Our Work', href: '/work' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { path } = useRouter();
  const openInquiry = useInquiry();
  const drawerTouchY = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);
  useOverlay(isOpen, closeMenu);

  // Close drawer automatically on route changes and when growing to desktop.
  useEffect(() => {
    setIsOpen(false);
  }, [path]);

  useEffect(() => {
    if (!isOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  const isActive = (href: string) =>
    href === '/work' ? path === '/work' || path.startsWith('/work/') : path === href;

  return (
    <>
    <nav className={`fixed top-0 left-0 right-0 z-50 px-[5%] pt-[env(safe-area-inset-top,0px)] transition-all duration-300 flex items-center justify-between ${scrolled ? 'h-[calc(4rem+env(safe-area-inset-top,0px))] bg-white shadow-sm' : 'h-[calc(5rem+env(safe-area-inset-top,0px))] bg-white/80 backdrop-blur-md'}`}>
      <Link to="/" className="flex items-center gap-3 shrink-0" ariaLabel="Vyden Co. Home">
        <img 
          src="/vyden-logo.svg" 
          alt="Vyden Co. Logo" 
          className="h-10 lg:h-12 w-auto"
          width="150"
          height="48"
          decoding="async"
        />
      </Link>

      {/* Desktop Links */}
      <ul className="hidden lg:flex items-center gap-6 xl:gap-9">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link 
              to={link.href} 
              className={`text-[0.8rem] font-normal uppercase tracking-[0.12em] whitespace-nowrap relative group transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4 ${isActive(link.href) ? 'text-gold' : 'text-navy'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-gold transition-all duration-300 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </li>
        ))}
        <li>
          <button 
            onClick={() => openInquiry()}
            aria-label="Inquiry Form"
            className="bg-gold text-navy-deep px-5 xl:px-6 py-2.5 rounded-sm text-[0.8rem] font-semibold uppercase tracking-[0.12em] whitespace-nowrap hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,169,110,0.3)] transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            Get in Touch
          </button>
        </li>
      </ul>

      {/* Mobile / Tablet Toggle */}
      <button
        type="button"
        className="lg:hidden p-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-navy cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

    </nav>

      {/* Mobile Menu — portaled to body with GPU-composited fade/slide (avoids WebKit clip-path & sticky traps) */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              data-lenis-prevent
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 h-[100dvh] z-[110] bg-navy-deep flex flex-col lg:hidden"
            >
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
              <div
                onTouchStart={(e) => {
                  drawerTouchY.current = e.touches[0]?.clientY ?? null;
                }}
                onTouchEnd={(e) => {
                  const startY = drawerTouchY.current;
                  drawerTouchY.current = null;
                  const endY = e.changedTouches[0]?.clientY;
                  if (startY !== null && endY !== undefined && endY - startY < -50) {
                    setIsOpen(false);
                  }
                }}
                className="relative z-10 shrink-0 flex items-center justify-between px-[5%] pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-3 border-b border-white/10 touch-none"
              >
                <p className="font-mono text-[0.62rem] text-white/45 tracking-[0.3em]">VYDEN / MENU</p>
                <button
                  type="button"
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white/75 hover:text-gold transition-colors cursor-pointer"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={26} />
                </button>
              </div>
              <div className="relative z-10 flex-1 overflow-y-auto overscroll-contain px-[7%] py-6 pb-[max(2rem,env(safe-area-inset-bottom,0px))] flex flex-col">
                <nav className="relative flex flex-col gap-1 sm:gap-2 mb-8" aria-label="Mobile">
                  {[...navLinks, { name: 'Contact', href: '/contact' }].map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`group flex items-baseline gap-4 py-2 ${isActive(link.href) ? 'text-gold' : 'text-white'}`}
                      >
                        <span className="font-mono text-[0.62rem] text-white/40 tracking-[0.2em]">0{i + 1}</span>
                        <span className="font-serif text-3xl sm:text-4xl font-light tracking-tight group-hover:text-gold group-hover:translate-x-2 transition-all">
                          {link.name}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="relative mt-auto pt-4"
                >
                  <div className="grid grid-cols-2 gap-2.5 mb-3">
                    <a
                      href={`tel:${SITE.phoneRaw}`}
                      onClick={() => setIsOpen(false)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.04] text-white/90 px-4 py-3 rounded-sm text-xs font-medium uppercase tracking-[0.12em] active:border-gold active:text-gold transition-colors"
                    >
                      <Phone size={15} className="text-gold" /> Call
                    </a>
                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-white/20 bg-white/[0.04] text-white/90 px-4 py-3 rounded-sm text-xs font-medium uppercase tracking-[0.12em] active:border-wa-green transition-colors"
                    >
                      <WhatsAppIcon size={15} className="text-wa-green" /> WhatsApp
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      openInquiry();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gold text-navy-deep px-6 py-4 rounded-sm text-[0.8rem] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    <MessageSquare size={18} /> Get in Touch
                  </button>
                  <p className="text-center font-mono text-[0.6rem] text-white/30 tracking-[0.3em] mt-4">VYDEN CO. — VYDEN YOUR HORIZONS</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
