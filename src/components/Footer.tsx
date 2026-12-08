import { motion } from 'motion/react';
import { ArrowUpRight, Phone, Mail, MapPin, Globe, Copy, Check } from 'lucide-react';
import { Link } from '../router';
import { useInquiry } from '../inquiry';
import { SITE, socialLinks } from '../data/site';
import { useCopy } from '../hooks/useCopy';

interface FooterProps {
  onOpenLegal: (type: string) => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const openInquiry = useInquiry();
  const { copiedKey, copy } = useCopy();
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { name: 'Privacy Policy' },
    { name: 'Terms of Service' },
    { name: 'Cookie Policy' },
    { name: 'Disclaimer' },
    { name: 'Sitemap' },
  ];

  return (
    <footer className="bg-[#070f1a] pt-16 pb-12 md:pt-20 md:pb-20 px-[5%] border-t border-gold/15">
      {/* Giant CTA */}
      <div className="max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em] block mb-4">Have a project in mind?</span>
          <button
            onClick={() => openInquiry()}
            data-cursor="START"
            className="group text-left font-serif text-4xl sm:text-5xl md:text-6xl font-light text-white leading-[1.05] tracking-tight cursor-pointer"
          >
            Let's build it{' '}
            <span className="italic text-gold inline-flex items-center gap-3">
              together
              <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-gold/50 group-hover:bg-gold group-hover:text-navy-deep text-gold transition-all duration-300 group-hover:rotate-45">
                <ArrowUpRight size={26} />
              </span>
            </span>
          </button>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14 mb-16">
        <div className="footer-brand">
          <span className="font-serif text-2xl font-bold text-white tracking-wider block mb-5">Vyden Co.</span>
          <p className="text-sm sm:text-[0.83rem] text-white/40 leading-relaxed font-light mb-7 max-w-md">
            Vyden Co. is a <strong className="text-gold font-normal">full-service marketing & software solutions company</strong>, serving ambitious brands worldwide. We build brands, drive performance, and shape futures with digital, traditional and custom software execution.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a 
                key={social.label}
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 border border-white/10 rounded-sm flex items-center justify-center text-white/50 transition-all hover:border-gold hover:text-gold hover:bg-gold/5"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4 className="font-serif text-base font-semibold text-white mb-5 tracking-wide">Services</h4>
          <ul className="grid grid-cols-2 sm:grid-cols-2 md:block gap-x-4 gap-y-1.5 md:space-y-2.5">
            {[
              'Social Media Marketing', 'Google Business & SEO', 'Branding & PR',
              'Podcast Production', 'WhatsApp Automation', 'Web & App Development',
              'Influencer Marketing', 'Graphic Design', 'Outdoor Advertising',
              'Event Management', 'E-commerce Management', 'Email & SMS Marketing',
              'Website Chatbots & AI'
            ].map((item) => (
              <li key={item}>
                <Link to="/services" className="text-xs sm:text-sm md:text-[0.8rem] text-white/40 hover:text-gold transition-colors font-light py-1 inline-block">{item}</Link>
              </li>
            ))}
            <li>
              <Link to="/software" className="text-xs sm:text-sm md:text-[0.8rem] text-gold/80 hover:text-gold transition-colors font-light py-1 inline-block">Custom Internal Software</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="font-serif text-base font-semibold text-white mb-5 tracking-wide">Company</h4>
          <ul className="space-y-2.5">
            {[
              { name: 'About Us', href: '/about' },
              { name: 'Our Vision', href: '/about#vision' },
              { name: 'Custom Software', href: '/software' },
              { name: 'Our Work', href: '/work' },
              { name: 'Contact Us', href: '/contact' },
            ].map((item) => (
              <li key={item.name}>
                <Link to={item.href} className="text-sm sm:text-[0.8rem] text-white/40 hover:text-gold transition-colors font-light py-1 inline-block">{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="font-serif text-base font-semibold text-white mb-5 tracking-wide">Get in Touch</h4>
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => copy('phone', SITE.phoneDisplay)}
              className="flex items-center gap-3 group cursor-pointer text-left"
              title="Click to copy phone number"
            >
              <Phone size={15} className="text-white/45 group-hover:text-white transition-colors flex-shrink-0" />
              <span className="text-sm sm:text-[0.8rem] text-white/55 group-hover:text-white transition-colors font-light">{SITE.phoneDisplay}</span>
              {copiedKey === 'phone' ? (
                <span className="inline-flex items-center gap-1 text-[0.65rem] text-gold uppercase tracking-wider">
                  <Check size={12} /> Copied
                </span>
              ) : (
                <Copy size={12} className="text-white/20 group-hover:text-white/60 transition-colors" />
              )}
            </button>
            <button
              type="button"
              onClick={() => copy('email', SITE.email)}
              className="flex items-center gap-3 group cursor-pointer text-left"
              title="Click to copy email address"
            >
              <Mail size={15} className="text-white/45 group-hover:text-white transition-colors flex-shrink-0" />
              <span className="text-[0.8rem] text-white/55 group-hover:text-white transition-colors font-light">{SITE.email}</span>
              {copiedKey === 'email' ? (
                <span className="inline-flex items-center gap-1 text-[0.65rem] text-gold uppercase tracking-wider">
                  <Check size={12} /> Copied
                </span>
              ) : (
                <Copy size={12} className="text-white/20 group-hover:text-white/60 transition-colors" />
              )}
            </button>
            <div className="flex items-start gap-3">
              <MapPin size={15} className="text-white/40 mt-0.5 flex-shrink-0" />
              <span className="text-[0.8rem] text-white/40 font-light">{SITE.location}</span>
            </div>
            <div className="flex items-start gap-3">
              <Globe size={15} className="text-white/40 mt-0.5 flex-shrink-0" />
              <span className="text-[0.8rem] text-white/40 font-light">{SITE.scope}</span>
            </div>
          </div>
          <button 
            onClick={() => openInquiry()}
            className="mt-7 inline-flex items-center gap-2 bg-gold text-navy-deep px-5 py-3 rounded-sm text-[0.72rem] font-semibold uppercase tracking-widest hover:bg-gold-light transition-colors cursor-pointer"
          >
            <Phone size={14} />
            Schedule a Callback
          </button>
        </div>
      </div>

      <hr className="border-white/5 mb-10 max-w-7xl mx-auto" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-center md:text-left md:pr-16">
        <div className="order-2 md:order-1 flex items-center h-full">
          <p className="text-[0.75rem] text-white/55 font-light leading-none flex items-center gap-2">
            © {currentYear} Vyden Co. All rights reserved. · India
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center md:justify-end items-center gap-x-6 gap-y-3 order-1 md:order-2 h-full">
          {legalLinks.map((item) => (
            <button 
              key={item.name} 
              onClick={() => onOpenLegal(item.name)} 
              className="text-[0.72rem] text-white/55 hover:text-gold transition-colors cursor-pointer leading-none py-2 px-1 md:py-0 md:px-0"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
