import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router';

const chain = [
  { name: 'BRAND', desc: 'Identity and positioning worth remembering.' },
  { name: 'STRATEGY', desc: 'Every move mapped before a rupee is spent.' },
  { name: 'CONTENT', desc: 'Reels, posts and podcasts that earn attention.' },
  { name: 'SOCIAL', desc: 'Distribution across Instagram, Facebook, YouTube.' },
  { name: 'ADS', desc: 'Meta and Google campaigns tuned for return.' },
  { name: 'DATA', desc: 'Tracking, reports and honest numbers.' },
  { name: 'AUDIENCE', desc: 'Creators and communities carrying the message.' },
  { name: 'GROWTH', desc: 'Leads, sales and footfall. The only metric that matters.' },
];

const curvePoints = [
  { x: 20, y: 162, label: 'M1' },
  { x: 105, y: 146 },
  { x: 190, y: 132, label: 'M3' },
  { x: 280, y: 102 },
  { x: 370, y: 82, label: 'M6' },
  { x: 455, y: 52 },
  { x: 535, y: 26, label: 'SCALE' },
];

const linePath = 'M20 162 C65 156, 85 148, 105 146 C145 142, 165 138, 190 132 C235 120, 255 110, 280 102 C325 88, 345 90, 370 82 C415 68, 435 60, 455 52 C490 38, 515 32, 535 26';
const areaPath = `${linePath} L535 182 L20 182 Z`;

export default function GrowthEngine() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.75', 'end 0.65'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    // overflow-x-clip (instead of overflow-hidden) keeps lg:sticky working properly.
    <section id="growth-engine" className="bg-navy-deep py-16 md:py-24 px-[5%] relative overflow-x-clip">
      <div className="absolute inset-0 opacity-[0.035] bg-[linear-gradient(rgba(201,169,110,1)_1px,transparent_1px),linear-gradient(90deg,rgba(201,169,110,1)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        {/* Sticky thesis — glides cleanly alongside steps 01–08 on desktop */}
        <div className="lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-6 h-[1px] bg-gold"></div>
            <span className="text-sm sm:text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em]">The System</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white leading-tight tracking-tight mb-5">
            Growth Is<br />A <em className="italic text-gold">System.</em>
          </h2>
          <p className="text-[0.95rem] text-white/60 leading-relaxed font-light max-w-md mb-8">
            Not luck, not hacks. Eight connected links in a chain — when every link holds,
            the machine produces predictable growth on schedule.
          </p>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm sm:text-[0.75rem] font-medium text-white/80 uppercase tracking-[0.15em] border-b border-white/25 pb-1.5 hover:text-white hover:border-white hover:gap-3.5 transition-all"
          >
            See all services <ArrowRight size={15} />
          </Link>
        </div>

        {/* Right column: aligned 8-step chain + standalone growth curve card */}
        <div>
          {/* Timeline container scoped strictly to the 8 steps so the line stops cleanly at step 08 */}
          <div ref={listRef} className="relative pl-10 md:pl-12">
            {/* Track line centered at x = 12px */}
            <div aria-hidden="true" className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-white/10">
              <motion.div
                style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
                className="h-full w-full bg-gradient-to-b from-gold/70 via-gold to-gold-light origin-top"
              />
            </div>

            <ol className="space-y-4">
              {chain.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={reduce ? false : { opacity: 0.35, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative border border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.04] rounded-sm p-5 md:p-6 transition-colors"
                >
                  {/* Dot centered dead-on the vertical line (pl-10=40px → -28px = 12px; pl-12=48px → -36px = 12px) */}
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    whileInView={{ backgroundColor: '#c9a96e' }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="absolute -left-[28px] md:-left-[36px] top-6 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-navy-deep bg-white/30"
                  />
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-mono text-[0.68rem] text-white/40 tracking-[0.25em]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-xl md:text-2xl text-white font-normal tracking-wide">
                      {link.name}
                    </h3>
                  </div>
                  <p className="text-[0.84rem] text-white/55 font-light leading-relaxed sm:pl-8">
                    {link.desc}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Standalone Output Growth Curve Card — animates reliably when scrolled into view */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border border-white/15 bg-navy-mid/70 rounded-sm p-6 md:p-8 relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="font-mono text-[0.65rem] text-white/50 uppercase tracking-[0.26em]">
                Output — Compounding Growth Curve
              </p>
              <span className="font-mono text-[0.62rem] text-white/35 uppercase tracking-[0.2em]">
                Consistent Execution
              </span>
            </div>

            <svg viewBox="0 0 560 205" className="w-full h-auto overflow-visible" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="vyden-growth-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9a96e" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#c9a96e" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Subtle gridlines */}
              {[182, 142, 102, 62, 26].map((y) => (
                <line key={y} x1="20" y1={y} x2="540" y2={y} stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="3 5" />
              ))}

              {/* Soft gold area under curve */}
              <motion.path
                d={areaPath}
                fill="url(#vyden-growth-fill)"
                initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.45 }}
              />

              {/* Animated gold growth curve */}
              <motion.path
                d={linePath}
                stroke="#e8c98a"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Plotted nodes & axis labels */}
              {curvePoints.map((pt, idx) => (
                <g key={pt.x}>
                  <motion.circle
                    cx={pt.x}
                    cy={pt.y}
                    r={idx === curvePoints.length - 1 ? 5.5 : 3.5}
                    fill={idx === curvePoints.length - 1 ? '#e8c98a' : '#0d1e33'}
                    stroke="#c9a96e"
                    strokeWidth="2"
                    initial={reduce ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.3, delay: 0.2 + idx * 0.14 }}
                  />
                  {pt.label && (
                    <text
                      x={pt.x}
                      y={199}
                      textAnchor={idx === 0 ? 'start' : idx === curvePoints.length - 1 ? 'end' : 'middle'}
                      fill="rgba(255,255,255,0.4)"
                      fontSize="10"
                      fontFamily="monospace"
                      letterSpacing="1.5"
                    >
                      {pt.label}
                    </text>
                  )}
                </g>
              ))}
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-white/10">
              <p className="font-serif text-xl text-gold italic tracking-wide">
                Every link compounds the next.
              </p>
              <span className="font-serif text-lg font-bold text-gold/80 tracking-[0.2em]">VYDEN</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
