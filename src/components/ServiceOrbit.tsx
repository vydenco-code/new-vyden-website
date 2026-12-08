import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '../router';
import { useInquiry } from '../inquiry';
import { servicesData } from '../data/services';

// Featured 9 core crafts orbiting the Vyden mark. Drag to spin, hover or click to inspect.
const SHORT = ['SOCIAL', 'SEO / MAPS', 'BRAND & PR', 'PODCAST', 'WHATSAPP', 'WEB & APP', 'CREATORS', 'DESIGN', 'OUTDOOR'];
const orbitServices = servicesData.slice(0, 9).map((s, i) => ({
  title: s.title,
  description: s.description,
  details: s.details.slice(0, 3),
  short: SHORT[i] ?? s.title.toUpperCase(),
}));
const N = orbitServices.length;

export default function ServiceOrbit() {
  const openInquiry = useInquiry();
  const boxRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardTouchRef = useRef<{ x: number; y: number } | null>(null);
  const didMountRef = useRef(false);
  const [active, setActive] = useState(0);

  // Mutable loop state — keeps animation at 60fps without React re-renders.
  const loop = useRef({
    angle: -Math.PI / 2,
    vel: 0,
    dragging: false,
    lastX: 0,
    inside: false,
    visible: true,
    speed: 0.0022,
    active: 0,
    raf: 0,
  });
  loop.current.active = active;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const S = loop.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const place = () => {
      // Pure percentage math matches the CSS ellipse (left-1/2 top-1/2 w-[78%] h-[70%])
      // identically at every viewport size — never breaks on resize or hidden→block toggles.
      for (let i = 0; i < N; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;
        const a = S.angle + (i * Math.PI * 2) / N;
        const depth = (Math.sin(a) + 1) / 2; // 0 back → 1 front
        const xPct = 50 + Math.cos(a) * 39;
        const yPct = 50 + Math.sin(a) * 35;

        const isActive = S.active === i;
        const scale = isActive ? 1.08 : 0.84 + depth * 0.2;
        el.style.left = `${xPct.toFixed(3)}%`;
        el.style.top = `${yPct.toFixed(3)}%`;
        el.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = isActive ? '1' : (0.65 + depth * 0.3).toFixed(2);
        el.style.zIndex = isActive ? '35' : String(10 + Math.round(depth * 10));
      }
    };

    place();

    if (reduced) {
      return;
    }

    const tick = () => {
      if (!S.dragging) {
        // Smoothly pause when hovering inside so clicking any service feels effortless.
        const target = S.inside ? 0 : 0.0022;
        S.speed += (target - S.speed) * 0.08;
        S.angle += S.speed + S.vel;
        S.vel *= 0.93;
      }
      place();
      if (S.visible) {
        S.raf = requestAnimationFrame(tick);
      }
    };
    S.raf = requestAnimationFrame(tick);

    // Pause the loop while offscreen.
    const section = box.closest('section');
    const vis = new IntersectionObserver(
      ([entry]) => {
        const was = S.visible;
        S.visible = entry.isIntersecting;
        if (S.visible && !was) {
          cancelAnimationFrame(S.raf);
          S.raf = requestAnimationFrame(tick);
        }
      },
      { rootMargin: '120px' }
    );
    S.visible = true;
    if (section) vis.observe(section);

    const onDown = (e: PointerEvent) => {
      // Allow clean clicks on buttons without hijacking drag unless moved.
      S.dragging = true;
      S.lastX = e.clientX;
      S.vel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!S.dragging) return;
      const dx = e.clientX - S.lastX;
      S.lastX = e.clientX;
      const da = dx / Math.max(160, (box.clientWidth || 480) * 0.42);
      S.angle += da;
      S.vel = S.vel * 0.7 + da * 0.3;
    };
    const onUp = () => {
      S.dragging = false;
    };
    const onEnter = () => {
      S.inside = true;
    };
    const onLeave = () => {
      S.inside = false;
    };

    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointerenter', onEnter);
    box.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    return () => {
      cancelAnimationFrame(S.raf);
      vis.disconnect();
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('pointerenter', onEnter);
      box.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const current = orbitServices[active];
  const stepService = (dir: -1 | 1) => setActive((a) => (a + dir + N) % N);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (window.innerWidth < 640) {
      tabRefs.current[active]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [active]);

  return (
    <section id="orbit" className="bg-navy-deep py-20 lg:py-24 px-[5%] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(201,169,110,1)_1px,transparent_1px),linear-gradient(90deg,rgba(201,169,110,1)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-3 mb-4 justify-center">
            <div className="w-6 h-[1px] bg-gold"></div>
            <span className="text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em]">What We Do</span>
            <div className="w-6 h-[1px] bg-gold"></div>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white leading-tight tracking-tight">
            The Service <em className="italic text-gold">Orbit.</em>
          </h2>
          <p className="text-xs sm:text-[0.68rem] font-mono text-white/45 uppercase tracking-[0.24em] mt-3">
            <span className="sm:hidden">Featured 9 of 13 · Tap to explore</span>
            <span className="hidden sm:inline">Featured 9 of 13 · Drag to spin · Click or hover to inspect</span>
          </p>
        </div>

        {/* Mobile-native horizontal snap selector (< 640px) — replaces cramped bubble orbit */}
        <div className="sm:hidden mb-6 -mx-[5%] px-[5%] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-2 w-max pb-1" role="tablist" aria-label="Featured services">
            {orbitServices.map((s, i) => {
              const isSelected = active === i;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(i)}
                  className={`snap-start shrink-0 px-4 py-2.5 rounded-sm border text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-gold text-navy-deep border-gold font-semibold'
                      : 'bg-white/[0.04] text-white/75 border-white/15 active:border-white/40'
                  }`}
                >
                  <span className={`font-mono text-[0.62rem] mr-1.5 ${isSelected ? 'text-navy-deep/70' : 'text-white/40'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Side-by-side on desktop; Orbit visible on tablet/desktop (sm+) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
          {/* Left: Orbit field (sm+) */}
          <div
            ref={boxRef}
            role="listbox"
            aria-label="Services orbit — use left and right arrow keys to browse"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') stepService(1);
              else if (e.key === 'ArrowLeft') stepService(-1);
            }}
            className="hidden sm:block relative mx-auto w-full max-w-[540px] h-[390px] lg:h-[430px] cursor-grab active:cursor-grabbing select-none outline-none"
            style={{ touchAction: 'pan-y' }}
          >
            {/* Exact ellipse rings matching rx = 39% (w-78%) and ry = 35% (h-70%) */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[70%] rounded-[50%] border border-white/15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[70%] rounded-[50%] border border-white/[0.07] scale-[1.12] pointer-events-none"
            />

            {/* Center VYDEN mark */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-20">
              <img
                src="/vyden-v-gold.svg"
                alt=""
                aria-hidden="true"
                className="h-11 sm:h-12 w-auto mx-auto mb-1.5 opacity-95"
                width="64"
                height="48"
                decoding="async"
              />
              <p className="font-serif text-white tracking-[0.35em] text-xs sm:text-sm">VYDEN</p>
              <p className="font-mono text-[0.62rem] text-gold tracking-[0.25em] mt-0.5">
                {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
              </p>
            </div>

            {orbitServices.map((s, i) => {
              const isSelected = active === i;
              return (
                <button
                  key={s.title}
                  type="button"
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-label={s.title}
                  role="option"
                  aria-selected={isSelected}
                  data-cursor="EXPLORE"
                  className={`absolute left-0 top-0 w-[82px] h-[82px] sm:w-[94px] sm:h-[94px] rounded-full backdrop-blur-md border flex flex-col items-center justify-center gap-0.5 transition-colors duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-gold will-change-transform ${
                    isSelected
                      ? 'bg-navy-light border-gold'
                      : 'bg-navy-mid/90 border-white/20 hover:border-white/45'
                  }`}
                >
                  <span className={`font-mono text-[0.65rem] tracking-[0.2em] ${isSelected ? 'text-gold' : 'text-white/45'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`font-sans text-[0.62rem] sm:text-[0.66rem] font-semibold tracking-[0.1em] uppercase leading-tight px-1.5 text-center ${isSelected ? 'text-white' : 'text-white/90'}`}>
                    {s.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Clean editorial detail card (supports horizontal swipe on touch screens) */}
          <div
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) cardTouchRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = cardTouchRef.current;
              cardTouchRef.current = null;
              const t = e.changedTouches[0];
              if (!start || !t) return;
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                stepService(dx < 0 ? 1 : -1);
              }
            }}
            className="relative bg-navy-mid/75 border border-white/15 rounded-sm p-7 sm:p-9 backdrop-blur-md overflow-hidden min-h-[340px] flex flex-col justify-between"
            aria-live="polite"
          >
            {/* Card Header with Prev/Next controls */}
            <div className="relative z-10 flex items-center justify-between gap-4 mb-5">
              <p className="font-mono text-[0.68rem] text-white/45 uppercase tracking-[0.28em]">
                {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepService(-1)}
                  aria-label="Previous service"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/15 bg-white/5 text-white/75 flex items-center justify-center hover:border-white/40 hover:text-white transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => stepService(1)}
                  aria-label="Next service"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/15 bg-white/5 text-white/75 flex items-center justify-center hover:border-white/40 hover:text-white transition-all cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight mb-3">
                    {current.title}
                  </h3>
                  <p className="text-[0.9rem] text-white/60 font-light leading-relaxed mb-6">
                    {current.description}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {current.details.map((d) => (
                      <li key={d} className="text-[0.8rem] text-white/75 font-light flex items-start gap-2.5 leading-snug">
                        <span className="text-white/35 flex-shrink-0">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => openInquiry(current.title)}
                  data-cursor="START"
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 bg-gold text-navy-deep px-6 py-3 rounded-sm text-[0.76rem] font-semibold uppercase tracking-[0.12em] hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(201,169,110,0.3)] transition-all cursor-pointer"
                >
                  Explore {current.short} <ArrowRight size={15} />
                </button>
                <Link
                  to="/services"
                  className="text-xs sm:text-[0.74rem] text-white/55 uppercase tracking-[0.16em] hover:text-gold transition-colors py-2"
                >
                  All 13 services →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
