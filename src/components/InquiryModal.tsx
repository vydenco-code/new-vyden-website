import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, Copy, Check, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import InquiryForm from './InquiryForm';
import { SITE, socialLinks } from '../data/site';
import { useOverlay } from '../hooks/useOverlay';
import { useSheetSwipe } from '../hooks/useSheetSwipe';
import { useCopy } from '../hooks/useCopy';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultRequirements?: string;
}

export default function InquiryModal({ isOpen, onClose, defaultService = '', defaultRequirements = '' }: InquiryModalProps) {
  useOverlay(isOpen, onClose);
  const { copiedKey, copy } = useCopy();
  const contactSocials = socialLinks.filter((s) => s.key !== 'whatsapp');
  const scrollRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const { handleTouchProps, sheetTouchProps } = useSheetSwipe({
    isOpen,
    onClose,
    sheetRef: scrollRef,
    backdropRef,
    scrollRef,
  });

  useEffect(() => {
    if (!isOpen) return;
    const id = requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div
            ref={backdropRef}
            onClick={onClose}
            className="absolute inset-0 bg-navy-deep/90 backdrop-blur-md touch-none"
          />

          <motion.div
            ref={scrollRef}
            {...sheetTouchProps}
            role="dialog"
            aria-modal="true"
            aria-label="Project Inquiry"
            tabIndex={-1}
            data-lenis-prevent
            initial={{ y: 40, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl bg-white rounded-t-2xl sm:rounded-sm shadow-2xl overflow-y-auto md:overflow-hidden overscroll-contain flex flex-col md:flex-row max-h-[92dvh]"
          >
            {/* Left Pane: Clean editorial dark panel */}
            <div className="bg-navy-deep text-white md:w-[41%] relative overflow-hidden shrink-0 order-2 md:order-1">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"
              />

              <div className="relative z-10 p-6 lg:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] md:pb-6 lg:pb-8 h-full flex flex-col justify-between gap-6">
                <div>
                  <p className="text-[0.65rem] font-medium text-white/45 uppercase tracking-[0.22em] mb-3">
                    Contact
                  </p>

                  <h2 className="font-serif text-2xl lg:text-3xl mb-3 leading-tight">
                    Let's shape the <em className="italic text-gold">future</em> together.
                  </h2>
                  <p className="text-white/60 text-xs lg:text-[0.83rem] leading-relaxed mb-6 font-light">
                    Digital marketing, traditional campaigns, or custom internal software — reach out directly or share your brief.
                  </p>

                  {/* Click-to-copy Email & Phone + WhatsApp */}
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => copy('email', SITE.email)}
                      className="w-full text-left flex items-center justify-between gap-3 p-2.5 -mx-2.5 rounded-sm border border-transparent hover:border-white/15 hover:bg-white/[0.04] transition-all group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                          <Mail size={15} className="text-white/75" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[0.58rem] uppercase tracking-widest text-white/40 font-semibold mb-0.5">Email Us</p>
                          <p className="text-sm text-white/90 truncate">{SITE.email}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-wider shrink-0 text-white/40 group-hover:text-white/80 transition-colors">
                        {copiedKey === 'email' ? (
                          <span className="inline-flex items-center gap-1 text-gold">
                            <Check size={13} /> Copied
                          </span>
                        ) : (
                          <Copy size={13} />
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => copy('phone', SITE.phoneDisplay)}
                      className="w-full text-left flex items-center justify-between gap-3 p-2.5 -mx-2.5 rounded-sm border border-transparent hover:border-white/15 hover:bg-white/[0.04] transition-all group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                          <Phone size={15} className="text-white/75" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[0.58rem] uppercase tracking-widest text-white/40 font-semibold mb-0.5">Call Us</p>
                          <p className="text-sm text-white/90">{SITE.phoneDisplay}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-wider shrink-0 text-white/40 group-hover:text-white/80 transition-colors">
                        {copiedKey === 'phone' ? (
                          <span className="inline-flex items-center gap-1 text-gold">
                            <Check size={13} /> Copied
                          </span>
                        ) : (
                          <Copy size={13} />
                        )}
                      </span>
                    </button>

                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-2.5 -mx-2.5 rounded-sm border border-transparent hover:border-white/15 hover:bg-white/[0.04] transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                          <WhatsAppIcon size={15} className="text-wa-green" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[0.58rem] uppercase tracking-widest text-white/40 font-semibold mb-0.5">WhatsApp</p>
                          <p className="text-sm text-white/90 group-hover:text-white transition-colors">Message us directly</p>
                        </div>
                      </div>
                      <ArrowUpRight size={14} className="text-white/35 group-hover:text-white/80 shrink-0 transition-colors" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-[0.58rem] uppercase tracking-widest text-white/40 font-semibold mb-2.5">Connect With Us</p>
                  <div className="flex gap-2.5">
                    {contactSocials.map((social) => (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-white/70 hover:bg-white hover:text-navy-deep hover:border-white transition-all"
                        aria-label={social.label}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pane: Form (appears FIRST on mobile bottom sheet) */}
            <div className="md:w-[59%] bg-white relative flex flex-col order-1 md:order-2">
              {/* Sticky mobile header bar so handle and Close remain reachable when scrolled */}
              <div
                {...handleTouchProps}
                className="sticky top-0 z-20 min-h-[44px] md:min-h-0 bg-white/95 backdrop-blur-xs md:static md:bg-transparent flex items-center justify-center md:block pt-2.5 pb-1 md:p-0 touch-none select-none md:touch-auto"
              >
                <span className="sm:hidden w-11 h-1.5 rounded-full bg-slate-300" aria-hidden="true" />
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-1.5 right-3 md:top-5 md:right-5 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-navy-deep hover:bg-slate-100 transition-colors z-10 rounded-full cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div data-lenis-prevent className="flex-grow p-5 sm:p-6 lg:p-8 md:overflow-y-auto overscroll-contain custom-scrollbar">
                <InquiryForm
                  defaultService={defaultService}
                  defaultRequirements={defaultRequirements}
                  onDone={onClose}
                  compact
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
