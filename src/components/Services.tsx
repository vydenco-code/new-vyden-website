import React from 'react';
import { ArrowRight, ExternalLink, Fingerprint, ChevronRight, X } from 'lucide-react';
import { Link } from '../router';
import { useInquiry } from '../inquiry';
import { servicesData } from '../data/services';
import type { Service } from '../data/services';
import Spotlight from './Spotlight';
import { useSpotlight } from '../hooks/useSpotlight';

const relatedMap: Record<string, string[]> = {
  'Social Media Marketing': ['Content Strategy', 'Community Management', 'Social Listening', 'Influencer Outreach'],
  'Google Business & Local SEO': ['Website SEO Audit', 'Content Marketing', 'Local Citations', 'Review Management'],
  'Branding & Public Relations': ['Brand Guidelines', 'Media Kit Design', 'Crisis Communication', 'Thought Leadership'],
  'Podcast Production': ['Podcast Strategy', 'Guest Booking', 'Show Notes & Transcripts', 'Cross-Platform Repurposing'],
  'WhatsApp Automation & AI': ['CRM Integration', 'Lead Scoring', 'Funnel Automation', 'Multi-Agent Workflows'],
  'Web & App Development': ['Landing Pages', 'Web Apps', 'API Development', 'Cloud Hosting & DevOps'],
  'Influencer Marketing': ['Affiliate Programs', 'Brand Ambassadorships', 'Product Seeding', 'Influencer Analytics'],
  'Graphic Design & Creative': ['Motion Graphics', 'UI/UX Design', 'Presentation Design', 'Annual Report Design'],
  'Outdoor Advertising': ['Transit Branding', 'Retail Signage', 'Gantry Advertising', 'Van Branding'],
  'Event Management & Activations': ['Exhibition Stalls', 'Photography & Videography', 'Merchandise', 'Virtual Events'],
  'E-commerce Management': ['Product Photography', 'Catalog Management', 'Inventory Planning', 'Marketplace SEO'],
  'Email & SMS Marketing': ['Landing Page Design', 'A/B Testing', 'Deliverability Optimization', 'Newsletter Design'],
  'Website Chatbots & AI': ['Voice AI Assistants', 'Knowledge Base Setup', 'Multi-Language Bots', 'Analytics Dashboards'],
};

export default function Services() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = React.useState<number | null>(null);
  const openInquiry = useInquiry();

  return (
    <section id="services" className="bg-navy-deep py-24 px-[5%]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 reveal">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-6 h-[1px] bg-gold"></div>
            <span className="text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em]">What We Do</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white leading-tight tracking-tight">
            Marketing, Creative &<br /><em className="italic text-gold">Technology Services</em>
          </h2>
        </div>
        <p className="text-base text-white/50 leading-relaxed max-w-sm font-light">
          <span className="lg:hidden">Tap any card to explore its full scope and inquire.</span>
          <span className="hidden lg:inline">Click or hover Unlock on any card to explore its full scope.</span>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            isActive={pinnedIndex === index || activeIndex === index}
            onToggle={() => {
              const next = pinnedIndex === index ? null : index;
              setPinnedIndex(next);
              setActiveIndex(next);
            }}
            onClose={() => {
              setActiveIndex((cur) => (cur === index && pinnedIndex !== index ? null : cur));
            }}
            onDismiss={() => {
              setPinnedIndex(null);
              setActiveIndex(null);
            }}
          />
        ))}

        {/* Spanning Custom Software card — completes the final row cleanly on sm (2), lg (3), and xl (4) */}
        <div className="sm:col-span-1 lg:col-span-2 xl:col-span-3 min-h-[250px] sm:min-h-[310px] rounded-sm border border-white/15 bg-navy-mid/70 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-5 h-[1px] bg-gold"></div>
              <span className="text-[0.65rem] font-medium text-gold uppercase tracking-[0.22em]">Beyond Marketing</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-tight mb-3">
              Need Custom Internal Software?
            </h3>
            <p className="text-[0.85rem] text-white/60 leading-relaxed font-light mb-6">
              CRMs, inventory trackers, WhatsApp dashboards, booking systems, and custom workflow tools built around the exact way your team works.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-4">
            <Link
              to="/software"
              className="inline-flex items-center gap-2 bg-gold text-navy-deep px-6 py-3 rounded-sm text-[0.75rem] font-semibold uppercase tracking-[0.12em] hover:bg-gold-light transition-colors"
            >
              Explore Custom Software <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => openInquiry('Custom Internal Software')}
              className="inline-flex items-center gap-2 text-[0.72rem] text-white/70 uppercase tracking-[0.14em] hover:text-gold transition-colors cursor-pointer"
            >
              Discuss a Custom Build <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
  index: number;
  isActive: boolean;
  onToggle: () => void;
  onClose: () => void;
  onDismiss: () => void;
}

function ServiceCard({ service, isActive, onToggle, onClose, onDismiss }: ServiceCardProps) {
  const openInquiry = useInquiry();
  const { ref, pos, onMouseMove } = useSpotlight<HTMLDivElement>();
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const related = relatedMap[service.title] || [];

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => onClose(), 200);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseEnter={cancelClose}
        onMouseLeave={() => { if (isActive && window.matchMedia('(min-width: 1024px)').matches) scheduleClose(); }}
        onClick={onToggle}
        className={`group relative rounded-sm transition-all duration-500 ease-out cursor-pointer ${
          isActive
            ? 'z-30 border-gold bg-gradient-to-br from-navy-mid to-navy-light border shadow-[0_16px_60px_rgba(0,0,0,0.5)]'
            : 'z-10 border-white/10 bg-white/5 border hover:border-gold/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
        }`}
      >
        <Spotlight x={pos.x} y={pos.y} />

        {!isActive && (
          <div className="relative z-10 flex flex-col items-center text-center p-6 sm:p-7 min-h-[230px] sm:h-[310px]">
            <h3 className="font-serif text-xl font-semibold text-white mb-2.5 leading-snug sm:min-h-[3.25rem] flex items-center justify-center">
              {service.title}
            </h3>
            <p className="text-[0.82rem] text-white/55 leading-relaxed font-light line-clamp-4">
              {service.description}
            </p>
            <div className="mt-auto pt-4 flex flex-col items-center justify-center select-none">
              <div
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    cancelClose();
                    onToggle();
                  }
                }}
                className="hidden lg:flex relative items-center justify-center w-11 h-11 border-2 border-dashed border-white/30 rounded-full transition-all duration-300 group-hover:border-gold group-hover:scale-110"
              >
                <div className="w-2 h-2 bg-white/30 rounded-full transition-colors duration-300 group-hover:bg-gold"></div>
              </div>
              <span className="hidden lg:block text-[0.6rem] text-white/35 uppercase tracking-widest mt-2 group-hover:text-gold transition-colors">Unlock</span>
              <div className="lg:hidden flex flex-col items-center justify-center text-white/40">
                <Fingerprint size={26} strokeWidth={1.5} className="text-gold/70" />
                <span className="text-[0.6rem] uppercase tracking-widest mt-1.5">Tap to Explore</span>
              </div>
            </div>
          </div>
        )}

        {isActive && (
          <div className="relative z-10 p-7 cursor-default" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={`Close ${service.title}`}
              className="absolute top-3 right-3 min-w-[40px] min-h-[40px] flex items-center justify-center text-white/40 hover:text-gold transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-[1px] bg-gold/50"></div>
              <span className="text-[0.6rem] font-medium text-gold uppercase tracking-[0.2em]">Our Offerings</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-gold mb-4 leading-tight pr-6">{service.title}</h3>

            <ul className="space-y-2 mb-5">
              {service.details.map((detail, i) => (
                <li key={i} className="text-[0.78rem] text-white/70 flex items-start gap-2.5 leading-relaxed font-light">
                  <span className="text-gold mt-1 flex-shrink-0 text-[0.5rem]">&#9670;</span>
                  {detail}
                </li>
              ))}
            </ul>

            {related.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-[1px] flex-1 bg-white/10"></div>
                  <span className="text-[0.58rem] font-medium text-gold/60 uppercase tracking-[0.2em] whitespace-nowrap">What Else We Can Do</span>
                  <div className="h-[1px] flex-1 bg-white/10"></div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {related.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-[0.65rem] text-white/45 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 font-light hover:text-gold hover:border-gold/30 transition-colors cursor-default"
                    >
                      <ChevronRight size={8} className="text-gold/50" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => openInquiry(service.title)}
              data-cursor="START"
              className="w-full inline-flex items-center justify-center gap-2 bg-gold text-navy-deep py-3 rounded-sm text-[0.72rem] font-bold uppercase tracking-widest hover:bg-gold-light transition-colors cursor-pointer"
            >
              Inquire Now <ExternalLink size={12} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
