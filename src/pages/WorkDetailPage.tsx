import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Phone } from 'lucide-react';
import { Link } from '../router';
import { useInquiry } from '../inquiry';
import { getClientBySlug, getPublishedClients } from '../data/clients';
import SectionHeader from '../components/SectionHeader';
import NotFoundPage from './NotFoundPage';
import { usePageMeta } from '../hooks/usePageMeta';

export default function WorkDetailPage({ slug }: { slug: string }) {
  const openInquiry = useInquiry();
  const project = getClientBySlug(slug);
  const published = getPublishedClients();
  const projectNo = published.findIndex((c) => c.slug === slug);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: unknown, o?: Record<string, unknown>) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [slug]);
  usePageMeta(
    project ? `${project.title} — Case Study` : 'Case Study Not Found',
    project?.description,
    project
      ? {
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vyden.co.in/' },
                  { '@type': 'ListItem', position: 2, name: 'Our Work', item: 'https://www.vyden.co.in/work' },
                  { '@type': 'ListItem', position: 3, name: project.title, item: `https://www.vyden.co.in/work/${project.slug}` },
                ],
              },
              {
                '@type': 'CreativeWork',
                name: `${project.title} — ${project.tag}`,
                description: project.description,
                url: `https://www.vyden.co.in/work/${project.slug}`,
                creator: { '@id': 'https://www.vyden.co.in/#organization' },
              },
            ],
          },
        }
      : { robots: 'noindex, follow' }
  );

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-deep pt-28 pb-14 md:pt-36 md:pb-16 px-[5%] relative overflow-hidden">
        <div className="relative z-10">
          <Link 
            to="/work" 
            className="inline-flex items-center gap-2 text-[0.72rem] text-white/50 uppercase tracking-[0.15em] hover:text-gold transition-colors mb-10"
          >
            <ArrowLeft size={14} /> All Work
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block text-[0.68rem] font-semibold text-gold uppercase tracking-[0.22em] border border-gold/40 rounded-sm px-4 py-1.5 mb-6">{project.tag}</span>
              <p className="font-mono text-[0.65rem] text-white/40 tracking-[0.3em] mb-4">
                PROJECT {String(projectNo + 1).padStart(2, '0')} / {String(published.length).padStart(2, '0')} — CASE STUDY
              </p>
              <h1 className="font-serif text-4xl md:text-6xl font-light text-white leading-tight tracking-tight mb-5">{project.title}</h1>
              <p className="text-lg text-white/65 leading-relaxed max-w-xl font-light">{project.description}</p>

              {project.services && project.services.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-7">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="text-[0.68rem] text-white/70 bg-white/5 border border-white/10 rounded-sm px-3 py-1.5 tracking-wide"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              )}

              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-7 text-[0.75rem] font-medium text-gold uppercase tracking-[0.15em] border-b border-gold/50 pb-1 hover:text-gold-light hover:border-gold-light transition-colors"
                >
                  Visit Brand <ExternalLink size={14} />
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className={`group relative h-44 lg:h-64 p-6 flex items-center justify-center overflow-hidden rounded-sm shadow-2xl ${project.logoBg === 'dark' ? 'bg-black border border-gold/25' : 'bg-white'}`}>
                {project.logoBg !== 'dark' && (
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                )}
                {project.logoUrl ? (
                  <img
                    src={project.logoUrl}
                    alt={`${project.title} Client Logo`}
                    className={`max-h-24 lg:max-h-32 w-auto max-w-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110 ${project.logoBg === 'dark' ? '' : 'mix-blend-multiply'}`}
                    decoding="async"
                    width="256"
                    height="128"
                  />
                ) : (
                  <span className="font-serif text-3xl font-bold text-navy-deep/25 tracking-tight uppercase relative z-10">{project.logo}</span>
                )}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold z-20"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Optional Key Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="bg-white py-12 px-[5%] border-b border-slate-100">
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="border-l-[3px] border-gold pl-5">
                <p className="font-serif text-3xl md:text-4xl font-medium text-navy-deep leading-none mb-1.5">{metric.value}</p>
                <p className="text-[0.7rem] font-semibold text-slate-400 uppercase tracking-[0.18em]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Results */}
      <section className="bg-off-white py-24 px-[5%]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <SectionHeader
              label="What We Delivered"
              title={<>The Work, In <em className="italic text-navy-mid">Detail</em></>}
            />
          </div>

          <div className="space-y-3">
            {project.results.map((result, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="flex items-start gap-4 bg-white border-l-[3px] border-gold p-5 rounded-r-sm shadow-sm"
              >
                <span className="font-serif text-gold font-semibold text-lg leading-none mt-0.5 w-8 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[0.9rem] text-slate-600 leading-relaxed font-light">{result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Next */}
      {published.length > 1 && (
        <section className="bg-white py-12 px-[5%] border-t border-slate-100">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            {(() => {
              const prev = published[projectNo - 1];
              const next = published[projectNo + 1];
              return (
                <>
                  {prev ? (
                    <Link
                      to={`/work/${prev.slug}`}
                      className="group flex items-center gap-3 text-left min-w-0"
                    >
                      <ArrowLeft size={16} className="text-gold shrink-0 transition-transform group-hover:-translate-x-1" />
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-mono text-slate-400 uppercase tracking-widest">Previous</p>
                        <p className="text-sm font-serif text-navy-deep group-hover:text-gold transition-colors truncate">{prev.title}</p>
                      </div>
                    </Link>
                  ) : <span />}
                  {next ? (
                    <Link
                      to={`/work/${next.slug}`}
                      className="group flex items-center gap-3 text-right min-w-0"
                    >
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-mono text-slate-400 uppercase tracking-widest">Next</p>
                        <p className="text-sm font-serif text-navy-deep group-hover:text-gold transition-colors truncate">{next.title}</p>
                      </div>
                      <ArrowRight size={16} className="text-gold shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : <span />}
                </>
              );
            })()}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-navy-deep py-20 px-[5%] text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight tracking-tight mb-4">
          Want Results Like These<br /><em className="italic text-gold">For Your Brand?</em>
        </h2>
        <p className="text-base text-white/50 leading-relaxed max-w-xl mx-auto mb-9 font-light">
          Tell us where your business is today and where you want it to go. We'll show you how we'd get you there.
        </p>
        <button 
          onClick={() => openInquiry()}
          className="inline-flex items-center gap-2.5 bg-gold text-navy-deep px-8 py-4 rounded-sm text-[0.8rem] font-semibold uppercase tracking-[0.12em] hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(201,169,110,0.3)] transition-all cursor-pointer"
        >
          <Phone size={17} />
          Schedule a Callback
        </button>
      </section>
    </>
  );
}
