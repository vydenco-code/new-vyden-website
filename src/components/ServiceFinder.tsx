import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  Coffee,
  Compass,
  Crown,
  DraftingCompass,
  Globe,
  Rocket,
  RotateCcw,
  Ruler,
  Send,
  ShoppingBag,
  Store,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from '../router';
import { useInquiry } from '../inquiry';
import { SITE } from '../data/site';
import { getClientBySlug } from '../data/clients';

/* ---------------------------------- data ---------------------------------- */

const goals = [
  { key: 'customers', label: 'More Customers', hint: 'Footfall, leads & sales', icon: Users },
  { key: 'brand', label: 'Stronger Brand', hint: 'Identity, PR & recall', icon: Crown },
  { key: 'automation', label: 'Automate & Save Time', hint: 'WhatsApp, AI & custom tools', icon: Bot },
  { key: 'website', label: 'Website, App or Store', hint: 'Launch, sell & convert online', icon: Globe },
] as const;

const businesses = [
  { key: 'retail', label: 'Retail / Showroom', hint: 'Local buyers & store visits', icon: Store },
  { key: 'boutique', label: 'Boutique / Fashion', hint: 'Collections, festive & D2C', icon: ShoppingBag },
  { key: 'cafe', label: 'Café / Restaurant', hint: 'Tables, reels & local buzz', icon: Coffee },
  { key: 'services', label: 'Services / Clinic', hint: 'Qualified leads & authority', icon: Briefcase },
  { key: 'startup', label: 'Startup / D2C Brand', hint: 'Launch & scale fast', icon: Rocket },
  { key: 'other', label: 'B2B / Other Business', hint: 'Custom marketing & software', icon: Building2 },
] as const;

const timelines = [
  { key: 'asap', label: 'Right Away', hint: 'Ready to start this week', icon: Zap },
  { key: 'month', label: 'This Month', hint: 'Planning a structured rollout', icon: CalendarCheck },
  { key: 'exploring', label: 'Just Exploring', hint: 'Comparing options & ideas', icon: Compass },
] as const;

type GoalKey = (typeof goals)[number]['key'];
type BusinessKey = (typeof businesses)[number]['key'];
type TimelineKey = (typeof timelines)[number]['key'];

interface RecommendedService {
  name: string;
  pillar: 'Digital' | 'Traditional' | 'Software' | 'Creative';
  why: string;
}

interface RolloutPhase {
  phase: string;
  title: string;
  detail: string;
}

interface GrowthPlan {
  headline: string;
  services: RecommendedService[];
  roadmap: RolloutPhase[];
  caseStudySlug: string;
  caseStudyNote: string;
}

const caseStudyByBusiness: Record<BusinessKey, { slug: string; note: string }> = {
  retail: {
    slug: 'rg-cellulars',
    note: 'See how we grew a multi-brand mobile retailer using organic social, influencers, Meta Ads, and WhatsApp automation.',
  },
  boutique: {
    slug: 'vastra-kuttimm',
    note: 'See our work with Vastra Kuttimm — a saree & handloom boutique building a stronger festive and showroom presence.',
  },
  cafe: {
    slug: 'kolkata-filter-fusion',
    note: 'See how Kolkata Filter Fusion achieved 150,000+ organic reach and direct increases in real café footfall.',
  },
  services: {
    slug: 'rg-cellulars',
    note: 'See how WhatsApp lead automation and targeted ads turned daily inquiries into predictable sales.',
  },
  startup: {
    slug: 'realme',
    note: 'See how we executed the West Bengal regional launch for the Realme 16 Pro Series with multi-creator reach.',
  },
  other: {
    slug: 'mobile-station',
    note: 'See how we structure local brand positioning and lead-focused campaigns for growing businesses.',
  },
};

function buildPlan(goal: GoalKey, business: BusinessKey, timeline: TimelineKey): GrowthPlan {
  const caseRef = caseStudyByBusiness[business];

  let headline = 'A full-funnel growth plan';
  let services: RecommendedService[] = [];

  if (goal === 'customers') {
    headline = 'A customer-acquisition engine';
    if (business === 'retail') {
      services = [
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'Local reels and geo-targeted Meta ads tuned for store inquiries and walk-ins.' },
        { name: 'Outdoor Advertising', pillar: 'Traditional', why: 'Hoardings, bannering, and localized leafletting to dominate your store catchment.' },
        { name: 'WhatsApp Automation & AI', pillar: 'Software', why: 'Instant replies, offer broadcasts, and automated lead follow-up so no buyer goes cold.' },
      ];
    } else if (business === 'boutique') {
      services = [
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'Collection reels, festive lookbooks, and targeted Meta ads that bring shoppers in-store and online.' },
        { name: 'Influencer Marketing', pillar: 'Digital', why: 'Curated fashion and lifestyle creators from our 500+ network showcasing your pieces authentically.' },
        { name: 'Google Business & Local SEO', pillar: 'Digital', why: 'Rank on Google Maps when nearby buyers search for boutique and festive wear.' },
      ];
    } else if (business === 'cafe') {
      services = [
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'High-impact video reels and local social campaigns that turn online views into filled tables.' },
        { name: 'Influencer Marketing', pillar: 'Digital', why: 'Local food & lifestyle creators driving genuine discovery and weekend footfall.' },
        { name: 'Graphic Design & Creative', pillar: 'Creative', why: 'Cohesive menu cards, promotional leaflets, and scroll-stopping ad creatives.' },
      ];
    } else if (business === 'services') {
      services = [
        { name: 'Google Business & Local SEO', pillar: 'Digital', why: 'Capture high-intent searchers on Google Search and Maps when they are ready to book.' },
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'Trust-building content paired with lead-generation Meta ads for consistent inquiries.' },
        { name: 'WhatsApp Automation & AI', pillar: 'Software', why: 'Instant inquiry response, appointment reminders, and automated follow-ups.' },
      ];
    } else if (business === 'startup') {
      services = [
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'Performance ads and rapid creative testing built around cost-per-acquisition.' },
        { name: 'Influencer Marketing', pillar: 'Digital', why: 'UGC creators and niche influencers driving social proof and launch velocity.' },
        { name: 'E-commerce Management', pillar: 'Digital', why: 'High-converting Amazon & Flipkart listings, A+ pages, and marketplace ads.' },
      ];
    } else {
      services = [
        { name: 'Google Business & Local SEO', pillar: 'Digital', why: 'Search visibility and Google Ads targeting decision-makers actively looking for your offering.' },
        { name: 'Social Media Marketing', pillar: 'Digital', why: 'Consistent brand presence and targeted lead-generation campaigns.' },
        { name: 'WhatsApp Automation & AI', pillar: 'Software', why: 'Streamlined inquiry capture and CRM-ready follow-up flows.' },
      ];
    }
  } else if (goal === 'brand') {
    headline = 'A brand people remember';
    if (business === 'retail' || business === 'cafe' || business === 'boutique') {
      services = [
        { name: 'Branding & Public Relations', pillar: 'Creative', why: 'Cohesive visual identity, positioning, press coverage, and local PR alignment.' },
        { name: 'Graphic Design & Creative', pillar: 'Creative', why: 'Packaging, store collateral, print ads, and elevated social creatives under one visual language.' },
        {
          name: business === 'retail' ? 'Outdoor Advertising' : 'Event Management & Activations',
          pillar: 'Traditional',
          why: business === 'retail'
            ? 'High-visibility hoardings, signage, and print presence that cement local brand authority.'
            : 'Memorable store launches, pop-ups, and on-ground activations that build word-of-mouth.',
        },
      ];
    } else {
      services = [
        { name: 'Branding & Public Relations', pillar: 'Creative', why: 'Sharp brand identity, positioning, and strategic media outreach for lasting authority.' },
        { name: 'Podcast Production', pillar: 'Creative', why: 'End-to-end audio & video episodes that position founders as trusted voices in their industry.' },
        { name: 'Graphic Design & Creative', pillar: 'Creative', why: 'Consistent design language across digital decks, ads, and marketing collateral.' },
      ];
    }
  } else if (goal === 'automation') {
    headline = 'Operations on autopilot';
    const softwareWhy =
      business === 'retail' || business === 'boutique'
        ? 'Custom inventory tracking, live stock alerts, and a lead CRM built around how your store team works.'
        : business === 'services'
          ? 'Custom booking schedules, client pipelines, and automated follow-up tracking in one clean system.'
          : 'Replace scattered spreadsheets and WhatsApp groups with internal dashboards built around your exact workflow.';
    services = [
      { name: 'WhatsApp Automation & AI', pillar: 'Software', why: '24×7 AI smart replies, automated lead qualification, and broadcast campaigns tied to your pipeline.' },
      { name: 'Custom Internal Software', pillar: 'Software', why: softwareWhy },
      { name: 'Website Chatbots & AI', pillar: 'Software', why: 'An AI assistant trained on your business data to answer questions and capture leads round the clock.' },
    ];
  } else {
    headline = 'A digital storefront built to convert';
    if (business === 'boutique' || business === 'retail' || business === 'startup') {
      services = [
        { name: 'Web & App Development', pillar: 'Software', why: 'Fast, mobile-first website or e-commerce store designed for effortless browsing and checkout.' },
        { name: 'E-commerce Management', pillar: 'Digital', why: 'Optimized marketplace storefronts, product catalogs, and ads on Amazon & Flipkart.' },
        { name: 'Website Chatbots & AI', pillar: 'Software', why: 'Instant product answers and guided WhatsApp/checkout handoffs while shoppers are live.' },
      ];
    } else {
      services = [
        { name: 'Web & App Development', pillar: 'Software', why: 'Custom, fast-loading website or app built around clarity, trust, and lead conversion.' },
        { name: 'Google Business & Local SEO', pillar: 'Digital', why: 'Ensure your new site ranks locally and connects seamlessly with Google Maps & reviews.' },
        { name: 'Website Chatbots & AI', pillar: 'Software', why: 'Capture inquiries and book callbacks automatically, even outside office hours.' },
      ];
    }
  }

  const pace =
    timeline === 'asap'
      ? { p1: 'Week 1', p2: 'Week 2–3', p3: 'Month 2+' }
      : timeline === 'month'
        ? { p1: 'Weeks 1–2', p2: 'Weeks 3–4', p3: 'Month 2+' }
        : { p1: 'Step 01', p2: 'Step 02', p3: 'Step 03' };

  const roadmap: RolloutPhase[] = [
    {
      phase: pace.p1,
      title: 'Audit & Foundation',
      detail: `Align your brand messaging, accounts, and tracking around ${services[0].name}.`,
    },
    {
      phase: pace.p2,
      title: 'Launch Core Channels',
      detail: `Roll out ${services[0].name} paired with ${services[1].name} to build real momentum.`,
    },
    {
      phase: pace.p3,
      title: 'Optimize & Scale',
      detail: `Layer in ${services[2].name} and refine based on real lead, footfall, and sales data.`,
    },
  ];

  return {
    headline,
    services,
    roadmap,
    caseStudySlug: caseRef.slug,
    caseStudyNote: caseRef.note,
  };
}

const stepLabels = ['Goal', 'Business', 'Timeline', 'Your Plan'];

/* -------------------------------- component -------------------------------- */

export default function ServiceFinder() {
  const openInquiry = useInquiry();
  // 0 = Goal, 1 = Business, 2 = Timeline, 3 = Final Plan (instant — no fake loading bar)
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<GoalKey | null>(null);
  const [business, setBusiness] = useState<BusinessKey | null>(null);
  const [timeline, setTimeline] = useState<TimelineKey | null>(null);
  const [flashKey, setFlashKey] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setFlashKey(null);
    setStep(0);
    setGoal(null);
    setBusiness(null);
    setTimeline(null);
  };

  const pick = (key: string, commit: () => void) => {
    setFlashKey(key);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setFlashKey(null);
      commit();
    }, 160);
  };

  const moveFocus = (e: KeyboardEvent<HTMLButtonElement>, index: number, total: number, cols: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % total;
    else if (e.key === 'ArrowLeft') next = (index - 1 + total) % total;
    else if (e.key === 'ArrowDown') next = (index + cols) % total;
    else if (e.key === 'ArrowUp') next = (index - cols + total) % total;
    if (next !== null) {
      e.preventDefault();
      const buttons = e.currentTarget.parentElement?.querySelectorAll('button');
      (buttons?.[next] as HTMLButtonElement | undefined)?.focus();
    }
  };

  const goalLabel = goals.find((g) => g.key === goal)?.label;
  const businessLabel = businesses.find((b) => b.key === business)?.label;
  const timelineLabel = timelines.find((t) => t.key === timeline)?.label;
  const plan = goal && business && timeline ? buildPlan(goal, business, timeline) : null;
  const matchedClient = plan ? getClientBySlug(plan.caseStudySlug) : undefined;

  const briefSummary =
    plan && goalLabel && businessLabel && timelineLabel
      ? `Growth Plan Request — Business: ${businessLabel} | Goal: ${goalLabel} | Timeline: ${timelineLabel}. Recommended mix: ${plan.services.map((s) => s.name).join(', ')}.`
      : '';

  const whatsappText =
    plan && goalLabel && businessLabel && timelineLabel
      ? `Hi Vyden Co.! I tried your Growth Plan Builder:\n• Business: ${businessLabel}\n• Goal: ${goalLabel}\n• Timeline: ${timelineLabel}\n• Suggested Services: ${plan.services.map((s) => s.name).join(', ')}\n\nLet's discuss this plan!`
      : 'Hi Vyden Co., I want to know more!';

  const visualProgressIdx = step;

  const optionCard = (
    code: string,
    key: string,
    label: string,
    hint: string,
    Icon: typeof Users,
    index: number,
    total: number,
    cols: number,
    onPick: () => void
  ) => (
    <motion.button
      key={key}
      type="button"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={() => pick(key, onPick)}
      onKeyDown={(e) => moveFocus(e, index, total, cols)}
      className={`group relative text-left p-5 pt-6 transition-all duration-200 cursor-pointer border outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep ${
        flashKey === key
          ? 'bg-white/15 border-gold scale-[1.01]'
          : 'bg-white/[0.03] border-white/15 hover:border-white/45 hover:bg-white/[0.06] hover:-translate-y-0.5'
      }`}
    >
      <span aria-hidden="true" className="absolute top-1.5 left-1.5 text-white/30 text-xs leading-none">+</span>
      <span aria-hidden="true" className="absolute top-1.5 right-1.5 text-white/30 text-xs leading-none">+</span>
      <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 text-white/30 text-xs leading-none">+</span>
      <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 text-white/30 text-xs leading-none">+</span>
      <span className="absolute top-2 right-5 text-[0.58rem] tracking-[0.2em] text-white/35 font-mono">{code}</span>

      <span className="flex items-start justify-between gap-3 mb-3">
        <span
          className={`w-9 h-9 border flex items-center justify-center transition-colors ${
            flashKey === key ? 'bg-gold text-navy-deep border-gold' : 'border-white/20 text-white/75 group-hover:border-white/50 group-hover:text-white'
          }`}
        >
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <ArrowRight
          size={15}
          className={`mt-1 transition-all duration-200 ${
            flashKey === key ? 'opacity-100 translate-x-0 text-gold' : 'opacity-60 lg:opacity-0 lg:-translate-x-2 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 text-white/70'
          }`}
        />
      </span>
      <span className={`font-serif text-xl transition-colors block mb-1 leading-snug ${flashKey === key ? 'text-gold' : 'text-white'}`}>
        {label}
      </span>
      <span className="text-[0.74rem] text-white/60 font-light">{hint}</span>
    </motion.button>
  );

  const pickChip = (label: string, target: number, title: string) => (
    <button
      type="button"
      onClick={() => setStep(target)}
      title={title}
      className="inline-flex items-center gap-2 text-[0.72rem] font-mono text-white/80 bg-white/[0.05] border border-white/20 px-3.5 py-1.5 hover:border-white/45 transition-colors cursor-pointer"
    >
      <Check size={13} className="text-gold" /> {label} <span className="text-white/45 underline underline-offset-2">change</span>
    </button>
  );

  const backBtn = (target: number) => (
    <button
      type="button"
      onClick={() => setStep(target)}
      className="inline-flex items-center gap-2 text-[0.72rem] font-mono text-white/60 uppercase tracking-[0.15em] hover:text-gold transition-colors cursor-pointer"
    >
      <ArrowLeft size={14} /> Back
    </button>
  );

  return (
    <section id="finder" className="relative py-16 md:py-24 px-[5%] overflow-x-clip bg-navy-deep">
      {/* Blueprint grids: fine + major */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:22px_22px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.085)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.085)_1px,transparent_1px)] bg-[size:110px_110px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-transparent to-navy-deep/70 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header plate */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4 justify-center border border-white/20 px-5 py-2">
            <DraftingCompass size={15} className="text-gold" />
            <span className="text-[0.7rem] font-mono text-white/80 uppercase tracking-[0.25em]">Vyden Growth Blueprint</span>
            <Ruler size={15} className="text-gold" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-white leading-tight tracking-tight">
            Get Your Tailored Growth Plan <em className="italic text-gold-light">in 30 Seconds.</em>
          </h2>
          <p className="text-xs sm:text-[0.78rem] font-mono text-white/55 tracking-[0.16em] mt-3 uppercase">
            3 quick questions · Digital, traditional &amp; software matched to your business
          </p>
        </div>

        {/* Progress rule */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 mb-10">
          {stepLabels.map((label, i) => {
            const done = visualProgressIdx > i;
            const current = visualProgressIdx === i;
            const clickable = i < visualProgressIdx;
            return (
              <button
                key={label}
                type="button"
                disabled={!clickable}
                onClick={() => clickable && setStep(i)}
                title={clickable ? `Back to ${label}` : label}
                className={`group/prog flex flex-col items-center gap-1.5 ${clickable ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span
                  className={`h-[3px] rounded-full transition-all duration-500 ${done || current ? 'w-8 sm:w-12 bg-gold' : 'w-5 sm:w-7 bg-white/20'} ${
                    clickable ? 'group-hover/prog:bg-gold-light' : ''
                  }`}
                />
                <span
                  className={`text-[0.6rem] font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-colors ${
                    current ? 'text-gold' : done ? 'text-white/75 group-hover/prog:text-gold' : 'text-white/40'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-5 items-start">
          {/* Main drafting sheet */}
          <div className="relative bg-white/[0.04] border border-white/20 p-6 sm:p-8 md:p-10 min-h-[420px] backdrop-blur-[1px]">
            <span aria-hidden="true" className="absolute top-2 left-2 text-white/35 text-sm leading-none">+</span>
            <span aria-hidden="true" className="absolute top-2 right-2 text-white/35 text-sm leading-none">+</span>
            <span aria-hidden="true" className="absolute bottom-2 left-2 text-white/35 text-sm leading-none">+</span>
            <span aria-hidden="true" className="absolute bottom-2 right-2 text-white/35 text-sm leading-none">+</span>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="step-0" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.3 }}>
                  <p className="text-[0.68rem] font-mono text-gold uppercase tracking-[0.22em] mb-2">Step 01 of 03</p>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-7">What do you want to achieve first?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {goals.map((g, i) =>
                      optionCard(`01-${i + 1}`, g.key, g.label, g.hint, g.icon, i, goals.length, 2, () => {
                        setGoal(g.key);
                        setStep(1);
                      })
                    )}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="step-1" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.3 }}>
                  <p className="text-[0.68rem] font-mono text-gold uppercase tracking-[0.22em] mb-2">Step 02 of 03</p>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">What kind of business are you growing?</h3>
                  <div className="flex flex-wrap gap-2 mb-6">{goalLabel && pickChip(goalLabel, 0, 'Change goal')}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                    {businesses.map((b, i) =>
                      optionCard(`02-${i + 1}`, b.key, b.label, b.hint, b.icon, i, businesses.length, 2, () => {
                        setBusiness(b.key);
                        setStep(2);
                      })
                    )}
                  </div>
                  {backBtn(0)}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step-2" initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.3 }}>
                  <p className="text-[0.68rem] font-mono text-gold uppercase tracking-[0.22em] mb-2">Step 03 of 03</p>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">When are you looking to start?</h3>
                  <div className="flex flex-wrap gap-2 mb-7">
                    {goalLabel && pickChip(goalLabel, 0, 'Change goal')}
                    {businessLabel && pickChip(businessLabel, 1, 'Change business type')}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {timelines.map((t, i) =>
                      optionCard(`03-${i + 1}`, t.key, t.label, t.hint, t.icon, i, timelines.length, 3, () => {
                        setTimeline(t.key);
                        setStep(3);
                      })
                    )}
                  </div>
                  {backBtn(1)}
                </motion.div>
              )}

              {/* Final tailored plan — shown immediately */}
              {step === 3 && plan && businessLabel && (
                <motion.div key="step-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <p className="text-[0.68rem] font-mono text-white/50 uppercase tracking-[0.24em]">
                      Recommended Mix · {businessLabel}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 text-[0.7rem] font-mono text-white/55 uppercase tracking-[0.14em] hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw size={13} /> Start Over
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl md:text-4xl text-white mb-6 leading-tight">
                    {plan.headline} <em className="italic text-gold">for your {businessLabel.toLowerCase()}.</em>
                  </h3>

                  {/* Recommended services tailored to Goal + Business Type */}
                  <div className="space-y-3 mb-7">
                    {plan.services.map((service, i) => (
                      <motion.button
                        key={service.name}
                        type="button"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.06 + i * 0.07 }}
                        onClick={() => openInquiry(service.name, briefSummary)}
                        className="group w-full text-left border border-white/15 bg-white/[0.03] p-4 sm:p-5 hover:border-white/40 hover:bg-white/[0.06] transition-all cursor-pointer"
                      >
                        <span className="flex items-center justify-between gap-3 mb-1.5">
                          <span className="font-mono text-[0.62rem] tracking-[0.2em] text-white/45">
                            0{i + 1} · {service.pillar.toUpperCase()}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[0.62rem] text-white/45 group-hover:text-white transition-colors uppercase tracking-widest">
                            Inquire <ArrowRight size={11} />
                          </span>
                        </span>
                        <span className="font-serif text-xl text-white block leading-snug mb-1.5">
                          {service.name}
                        </span>
                        <span className="text-[0.8rem] text-white/65 font-light leading-relaxed block">
                          {service.why}
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Practical 3-Phase Rollout Roadmap */}
                  <div className="mb-7">
                    <p className="font-mono text-[0.62rem] text-white/45 uppercase tracking-[0.24em] mb-3">
                      Suggested Rollout
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {plan.roadmap.map((r) => (
                        <div key={r.title} className="border border-white/12 bg-navy-mid/50 p-4">
                          <p className="font-mono text-[0.6rem] text-white/50 uppercase tracking-[0.2em] mb-1">{r.phase}</p>
                          <p className="font-serif text-base text-white mb-1">{r.title}</p>
                          <p className="text-[0.74rem] text-white/55 font-light leading-relaxed">{r.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real matching Vyden Case Study proof */}
                  {matchedClient && (
                    <Link
                      to={`/work/${matchedClient.slug}`}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/15 bg-white/[0.03] hover:border-white/35 p-4 sm:p-5 mb-7 transition-colors"
                    >
                      <div>
                        <p className="font-mono text-[0.6rem] text-white/50 uppercase tracking-[0.22em] mb-1">
                          Relevant Work · {matchedClient.title}
                        </p>
                        <p className="text-[0.8rem] text-white/75 font-light leading-relaxed">
                          {plan.caseStudyNote}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-mono text-white/80 group-hover:text-white uppercase tracking-[0.16em] shrink-0 group-hover:translate-x-1 transition-all">
                        View Case Study <ArrowRight size={13} />
                      </span>
                    </Link>
                  )}

                  {/* Actions — pre-fills InquiryModal with their entire quiz brief */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => openInquiry(plan.services[0].name, briefSummary)}
                      data-cursor="START"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gold text-navy-deep px-7 py-3.5 rounded-sm text-[0.78rem] font-semibold uppercase tracking-[0.12em] hover:bg-gold-light hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      Get This Plan <ArrowRight size={15} />
                    </button>
                    <a
                      href={`${SITE.whatsappUrl}?text=${encodeURIComponent(whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[0.74rem] font-mono text-white/65 uppercase tracking-[0.14em] hover:text-white transition-colors py-2"
                    >
                      <Send size={14} /> Send on WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel: Live Growth Brief (compact bar on mobile/tablet, sticky sidebar on desktop) */}
          <aside className="bg-navy-mid/75 border border-white/15 p-5 lg:p-6 lg:sticky lg:top-28">
            <div className="flex items-center justify-between gap-3 mb-3 lg:block lg:mb-5">
              <p className="font-mono text-[0.65rem] text-white/50 uppercase tracking-[0.25em] lg:mb-1">Your Brief</p>
              <span className="lg:hidden inline-flex items-center gap-1.5 font-mono text-[0.6rem] text-white/45 tracking-[0.15em]">
                <span className={`w-1.5 h-1.5 rounded-full ${step >= 3 ? 'bg-gold' : 'bg-white/30'}`} />
                {step >= 3 ? 'READY' : `0${step + 1}/03`}
              </span>
              <p className="hidden lg:block text-[0.74rem] text-white/45 font-light">
                Updates as you select — carried into your inquiry automatically.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:block lg:space-y-4 font-mono text-[0.7rem] lg:text-[0.74rem]">
              {[
                { n: '01', k: 'GOAL', v: goalLabel },
                { n: '02', k: 'BUSINESS', v: businessLabel },
                { n: '03', k: 'TIMELINE', v: timelineLabel },
              ].map((row) => (
                <div key={row.n} className="lg:border-b lg:border-white/10 lg:pb-3">
                  <p className="text-white/40 tracking-[0.18em] text-[0.58rem] lg:text-[0.6rem] mb-1">
                    {row.n} · {row.k}
                  </p>
                  <AnimatePresence mode="wait">
                    {row.v ? (
                      <motion.p
                        key={row.v}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.22 }}
                        className="text-white leading-snug"
                      >
                        ✓ {row.v}
                      </motion.p>
                    ) : (
                      <motion.p key="blank" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-white/25">
                        —
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <div className="hidden lg:flex mt-5 items-center gap-2 font-mono text-[0.62rem] text-white/45 tracking-[0.15em]">
              <span className={`w-1.5 h-1.5 rounded-full ${step >= 3 ? 'bg-gold' : 'bg-white/30'}`} />
              {step >= 3 ? 'PLAN READY' : `STEP 0${step + 1} OF 03`}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
