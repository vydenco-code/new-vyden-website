import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from '../router';

gsap.registerPlugin(ScrollTrigger);
import { useInquiry } from '../inquiry';
import { SITE } from '../data/site';
import { getPublishedClients } from '../data/clients';
import type { Client } from '../data/clients';
import PageHeader from '../components/PageHeader';
import Spotlight from '../components/Spotlight';
import { useSpotlight } from '../hooks/useSpotlight';
import { usePageMeta } from '../hooks/usePageMeta';

export default function WorkPage() {
  const clients = getPublishedClients();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [navState, setNavState] = useState({ canPrev: false, canNext: true });
  const openInquiry = useInquiry();
  usePageMeta(
    'Our Work',
    'Case studies from Vyden Co. — social media growth, influencer campaigns, brand identity and marketing that drives real footfall.',
    {
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vyden.co.in/' },
              { '@type': 'ListItem', position: 2, name: 'Our Work', item: 'https://www.vyden.co.in/work' },
            ],
          },
          {
            '@type': 'CollectionPage',
            name: 'Vyden Co. Case Studies',
            url: 'https://www.vyden.co.in/work',
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: clients.map((c, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: c.title,
                url: `https://www.vyden.co.in/work/${c.slug}`,
              })),
            },
          },
        ],
      },
    }
  );

  // Floating logo preview chasing the cursor over card titles (desktop).
  const [preview, setPreview] = useState<Client | null>(null);
  const pmx = useMotionValue(0);
  const pmy = useMotionValue(0);
  const psx = useSpring(pmx, { stiffness: 260, damping: 28 });
  const psy = useSpring(pmy, { stiffness: 260, damping: 28 });

  // Always start at the top / first case study (RG Cellulars) when opening /work.
  useLayoutEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    if (railRef.current) railRef.current.scrollLeft = 0;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    gsap.set(track, { x: 0 });
    if (progressRef.current) gsap.set(progressRef.current, { scaleX: 0 });
    setNavState({ canPrev: false, canNext: true });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${distance() + 200}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                gsap.set(progressRef.current, { scaleX: self.progress });
              }
              setNavState((prev) => {
                const canPrev = self.progress > 0.01;
                const canNext = self.progress < 0.99;
                return prev.canPrev === canPrev && prev.canNext === canNext ? prev : { canPrev, canNext };
              });
            },
          },
        });
        stRef.current = tween.scrollTrigger ?? null;
      }, section);
      return () => {
        stRef.current = null;
        ctx.revert();
      };
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, [clients.length]);

  const stepRail = useCallback((dir: -1 | 1) => {
    const st = stRef.current;
    if (window.innerWidth >= 1024 && st) {
      const total = Math.max(1, st.end - st.start);
      const step = total / Math.max(1, clients.length);
      const currentY = window.scrollY;
      // If user hasn't scrolled into the pinned section yet and clicks Next, jump to card 2.
      const base = currentY < st.start ? st.start : currentY;
      const targetY = Math.min(st.end, Math.max(st.start, base + dir * step));
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;
      if (lenis) lenis.scrollTo(targetY, { duration: 0.7 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const rail = railRef.current;
    if (rail) {
      rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.85, 444), behavior: 'smooth' });
    }
  }, [clients.length]);

  return (
    <>
      <PageHeader
        label="Our Work"
        title={<>Brands We've Built<br /><em className="italic text-gold">And Grown.</em></>}
        description="We partner with brands across industries to drive measurable growth, strengthen brand identity, and build high-impact marketing campaigns. Here's a closer look at that work."
      />

      <section
        ref={sectionRef}
        onMouseMove={(e) => {
          pmx.set(e.clientX);
          pmy.set(e.clientY);
        }}
        className="bg-navy-mid py-14 lg:py-24 overflow-hidden lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
      >
        <div className="px-[5%] mb-10 flex items-center justify-between gap-4">
          <p className="text-sm sm:text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em]">
            Selected Work <span className="text-white/30 normal-case tracking-normal font-light">— {clients.length} case studies</span>
          </p>
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-[0.68rem] text-white/40 uppercase tracking-[0.2em] mr-1">
              Scroll or use arrows
            </span>
            <button
              type="button"
              onClick={() => stepRail(-1)}
              disabled={!navState.canPrev}
              aria-label="Previous case study"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-gold hover:text-gold hover:bg-gold/10 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/15 disabled:hover:text-white disabled:hover:bg-white/5"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => stepRail(1)}
              disabled={!navState.canNext}
              aria-label="Next case study"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center hover:border-gold hover:text-gold hover:bg-gold/10 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-white/15 disabled:hover:text-white disabled:hover:bg-white/5"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={(e) => {
            if (window.innerWidth >= 1024) return;
            const el = e.currentTarget;
            const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
            if (progressRef.current && maxScroll > 0) {
              gsap.set(progressRef.current, { scaleX: el.scrollLeft / maxScroll });
            }
            setNavState({
              canPrev: el.scrollLeft > 8,
              canNext: el.scrollLeft < maxScroll - 8,
            });
          }}
          className="overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div ref={trackRef} className="flex gap-6 w-max px-[5%] will-change-transform">
            {clients.map((project, index) => (
              <WorkCard key={project.slug} project={project} index={index} onPreview={setPreview} />
            ))}
            {/* End-of-rail inquiry panel */}
            <div className="w-[min(84vw,420px)] shrink-0 snap-center">
              <div className="h-full min-h-[420px] bg-gold rounded-sm p-9 flex flex-col justify-center relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230d1e33' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
                />
                <p className="relative text-[0.68rem] font-semibold text-navy-deep/70 uppercase tracking-[0.22em] mb-4">Your Turn</p>
                <h3 className="relative font-serif text-3xl lg:text-4xl font-normal text-navy-deep leading-tight mb-4">
                  Your Brand<br />Could Be Next.
                </h3>
                <p className="relative text-[0.85rem] text-navy-deep/70 leading-relaxed font-light mb-8">
                  Liked what you saw? Tell us where your brand stands — we'll sketch where it could go, free.
                </p>
                <button
                  onClick={() => openInquiry()}
                  data-cursor="START"
                  className="relative inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-7 py-3.5 rounded-sm text-[0.78rem] font-semibold uppercase tracking-[0.12em] hover:bg-navy-mid hover:-translate-y-0.5 transition-all cursor-pointer mb-3"
                >
                  <Phone size={16} /> Start Your Story
                </button>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center justify-center gap-1.5 text-[0.72rem] text-navy-deep/70 uppercase tracking-[0.12em] hover:text-navy-deep transition-colors"
                >
                  or WhatsApp us <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Rail progress */}
        <div className="px-[5%] mt-10 hidden lg:block">
          <div className="h-[2px] bg-white/10 overflow-hidden">
            <div ref={progressRef} className="h-full w-full bg-gold origin-left scale-x-0" />
          </div>
        </div>

        {/* Floating logo preview following the cursor over titles (desktop) */}
        <motion.div
          aria-hidden="true"
          style={{ x: psx, y: psy }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block"
        >
          <div style={{ transform: 'translate(28px, -50%)' }}>
            <AnimatePresence>
              {preview && (
                <motion.div
                  key={preview.slug}
                  initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 2 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.22 }}
                  className={`w-64 rounded-sm p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${preview.logoBg === 'dark' ? 'bg-black border border-gold/30' : 'bg-white'}`}
                >
                  {preview.logoUrl ? (
                    <img src={preview.logoUrl} alt="" aria-hidden="true" className="h-16 w-auto object-contain mb-3" loading="lazy" decoding="async" />
                  ) : (
                    <p className="font-serif text-xl font-bold text-navy-deep/30 uppercase mb-3">{preview.logo}</p>
                  )}
                  <p className={`font-serif text-lg leading-snug ${preview.logoBg === 'dark' ? 'text-white' : 'text-navy-deep'}`}>{preview.title}</p>
                  <p className="text-[0.62rem] text-gold font-semibold uppercase tracking-[0.2em] mt-1">{preview.tag}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function WorkCard({ project, index, onPreview }: { project: Client; index: number; onPreview: (c: Client | null) => void }) {
  const { ref, pos, onMouseMove } = useSpotlight<HTMLElement>();

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index, 2) * 0.1 }}
      className="work-card group relative w-[min(84vw,420px)] shrink-0 snap-center"
    >
      <Spotlight x={pos.x} y={pos.y} />
      <Link to={`/work/${project.slug}`} data-cursor="VIEW" className="relative z-10 block h-full bg-white/5 rounded-sm overflow-hidden transition-all hover:bg-white/10 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
        <div className={`h-48 lg:group-hover:h-56 p-6 transition-all duration-500 relative flex items-center justify-center overflow-hidden ${project.logoBg === 'dark' ? 'bg-black' : 'bg-white'}`}>
          {project.logoBg !== 'dark' && (
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>
          )}

          {project.logoUrl ? (
            <img
              src={project.logoUrl}
              alt={`${project.title} Client Logo`}
              className={`max-h-24 w-auto max-w-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110 ${project.logoBg === 'dark' ? '' : 'mix-blend-multiply'}`}
              loading="lazy"
              decoding="async"
              width="200"
              height="96"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 relative z-10">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                <span className="text-slate-300 text-[0.6rem] uppercase tracking-widest font-bold">Logo</span>
              </div>
              <span className="font-serif text-xl font-bold text-navy-deep/20 tracking-tight uppercase">{project.logo}</span>
            </div>
          )}

          {/* glare sweep on hover */}
          <div aria-hidden="true" className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-gold/25 to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold z-20"></div>
        </div>
        <div className="p-6 sm:p-8">
          <span className="inline-block text-[0.65rem] font-semibold text-gold uppercase tracking-[0.2em] mb-3">{project.tag}</span>
          <h3
            className="font-serif text-2xl font-semibold text-white mb-2.5"
            onMouseEnter={() => onPreview(project)}
            onMouseLeave={() => onPreview(null)}
          >
            {project.title}
          </h3>
          <p className="text-[0.82rem] text-white/50 leading-relaxed mb-5 font-light">{project.description}</p>
          <ul className="space-y-2 mb-6">
            {project.results.slice(0, 4).map((result, i) => (
              <li key={i} className="text-[0.78rem] text-white/65 flex items-start gap-2.5 leading-relaxed font-light">
                <span className="text-white/30 flex-shrink-0">—</span>
                {result}
              </li>
            ))}
            {project.results.length > 4 && (
              <li className="text-[0.78rem] text-gold flex items-center gap-2 leading-relaxed font-light pt-1">
                +{project.results.length - 4} more — view details
              </li>
            )}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-gold uppercase tracking-widest font-medium">
            View Case Study <ArrowRight size={13} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
