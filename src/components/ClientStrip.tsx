import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { getFeaturedClients } from '../data/clients';

export default function ClientStrip() {
  const clients = getFeaturedClients(5);
  const stripRef = useRef<HTMLDivElement>(null);
  const revealed = useInView(stripRef, { once: true, amount: 0.1 });

  return (
    <section className="bg-off-white py-20 px-[5%]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-6 h-[1px] bg-gold"></div>
            <span className="text-[0.7rem] font-medium text-gold uppercase tracking-[0.25em]">Trusted By</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-navy-deep leading-tight tracking-tight">
            Brands That <em className="italic text-navy-mid">Grow With Us</em>
          </h2>
        </div>
        <Link 
          to="/work"
          className="inline-flex items-center gap-2 self-start md:self-auto text-[0.75rem] font-medium uppercase tracking-[0.12em] text-navy-deep border-b border-gold pb-1 hover:text-gold transition-colors"
        >
          See Our Work <ArrowRight size={15} />
        </Link>
      </div>

      <div ref={stripRef} className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-[5%] px-[5%] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
        {clients.map((client, index) => (
          <div key={client.slug} className="w-[62vw] max-w-[230px] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <RevealMask index={index} revealed={revealed}>
              <Link to={`/work/${client.slug}`} data-cursor="VIEW" className="block group">
                <div className={`relative h-28 sm:h-32 p-4 flex items-center justify-center overflow-hidden border transition-all group-hover:-translate-y-1 group-hover:shadow-[0_16px_40px_rgba(13,30,51,0.08)] ${client.logoBg === 'dark' ? 'bg-black border-black group-hover:border-gold/80' : 'bg-white border-slate-100 group-hover:border-gold/60'}`}>
                  {client.logoBg !== 'dark' && (
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                  )}
                    {client.logoUrl ? (
                      <img
                        src={client.logoUrl}
                        alt={`${client.title} Client Logo`}
                        className={`max-h-14 sm:max-h-16 w-auto max-w-full object-contain relative z-10 transition-all duration-500 group-hover:scale-110 ${client.logoBg === 'dark' ? 'opacity-90 group-hover:opacity-100' : 'mix-blend-multiply sm:grayscale sm:opacity-70 group-hover:grayscale-0 group-hover:opacity-100'}`}
                        loading="lazy"
                        decoding="async"
                        width="140"
                        height="56"
                      />
                    ) : (
                    <span className="font-serif text-xl font-bold text-navy-deep/30 tracking-tight uppercase relative z-10">{client.logo}</span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20"></div>
                </div>
                <p className="text-xs sm:text-[0.68rem] text-slate-500 sm:text-slate-400 uppercase tracking-widest mt-3 text-center group-hover:text-gold transition-colors">{client.tag}</p>
              </Link>
            </RevealMask>
          </div>
        ))}
      </div>
      <p className="sm:hidden text-center text-[0.65rem] font-mono text-slate-400 uppercase tracking-[0.2em] mt-4">
        Swipe to see all brands →
      </p>
    </section>
  );
}

// Gold block sweeps across once the strip enters view, avoiding hidden off-screen swipe cards.
function RevealMask({ children, index, revealed }: { children: React.ReactNode; index: number; revealed: boolean }) {
  const delay = Math.min(index, 2) * 0.08;
  return (
    <div className="relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.01, delay: delay + 0.24 }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={revealed ? { scaleX: [0, 1, 1, 0] } : { scaleX: 0 }}
        transition={{ duration: 0.65, delay, ease: 'easeInOut', times: [0, 0.4, 0.6, 1] }}
        className="absolute inset-0 bg-gold z-30 pointer-events-none"
        style={{ transformOrigin: 'left' }}
      />
    </div>
  );
}
