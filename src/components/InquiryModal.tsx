import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import InquiryForm from './InquiryForm';
import { SITE, socialLinks } from '../data/site';
import { useOverlay } from '../hooks/useOverlay';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function InquiryModal({ isOpen, onClose, defaultService = '' }: InquiryModalProps) {
  useOverlay(isOpen, onClose);
  const contactSocials = socialLinks.filter((s) => s.key !== 'whatsapp');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          key="inquiry-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-navy-deep/90 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-5xl bg-white rounded-sm shadow-2xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row max-h-[92dvh]"
          >
            {/* Left Pane: Contact Info & Socials (Premium Dark) */}
            <div className="bg-navy-deep text-white md:w-[40%] relative overflow-hidden shrink-0">
              {/* Decorative background element */}
              <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute -top-[20%] -right-[20%] w-[70%] h-[70%] rounded-full bg-gold blur-[120px]" />
                <div className="absolute -bottom-[20%] -left-[20%] w-[70%] h-[70%] rounded-full bg-gold blur-[120px] opacity-50" />
              </div>

              <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col justify-between gap-6">
                <div>
                  <h2 className="font-serif text-2xl lg:text-3xl mb-3 leading-tight">
                    Let's shape the <em className="italic text-gold">future</em> together.
                  </h2>
                  <p className="text-white/60 text-xs lg:text-sm leading-relaxed mb-6">
                    Whether you're looking to rebrand, launch a new campaign, or scale your digital presence, our team is ready to turn your vision into reality.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-gold group-hover:bg-gold/10 transition-all">
                        <Mail size={16} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-widest text-white/40 font-bold mb-0.5">Email Us</p>
                        <a href={`mailto:${SITE.email}`} className="text-sm hover:text-gold transition-colors">{SITE.email}</a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3.5 group">
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-gold group-hover:bg-gold/10 transition-all">
                        <Phone size={16} className="text-gold" />
                      </div>
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-widest text-white/40 font-bold mb-0.5">Call Us</p>
                        <a href={`tel:${SITE.phoneRaw}`} className="text-sm hover:text-gold transition-colors">{SITE.phoneDisplay}</a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 group">
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-wa-green group-hover:bg-wa-green/10 transition-all">
                        <WhatsAppIcon size={16} className="text-wa-green" />
                      </div>
                      <div>
                        <p className="text-[0.6rem] uppercase tracking-widest text-white/40 font-bold mb-0.5">WhatsApp</p>
                        <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-wa-green transition-colors">Chat with us instantly</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[0.6rem] uppercase tracking-widest text-white/40 font-bold mb-3">Connect With Us</p>
                  <div className="flex gap-2.5">
                    {contactSocials.map((social) => (
                      <a key={social.key} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-gold hover:text-navy-deep hover:border-gold transition-all" aria-label={social.label}>
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pane: Form */}
            <div className="md:w-[60%] bg-white relative flex flex-col">
              <button 
                onClick={onClose}
                className="absolute top-3.5 right-3.5 lg:top-5 lg:right-5 p-2 text-slate-400 hover:text-navy-deep transition-colors z-10 bg-white/80 backdrop-blur-sm rounded-full cursor-pointer"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>

              <div className="flex-grow p-6 lg:p-8 md:overflow-y-auto custom-scrollbar">
                <InquiryForm defaultService={defaultService} compact />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
