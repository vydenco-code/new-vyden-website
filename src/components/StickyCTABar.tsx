import { Phone, Briefcase, MessageSquare } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { Link, useRouter } from '../router';
import { useInquiry } from '../inquiry';
import { SITE } from '../data/site';

export default function StickyCTABar() {
  const openInquiry = useInquiry();
  const { path } = useRouter();

  return (
    <nav
      aria-label="Quick actions"
      className="lg:hidden [@media(max-height:460px)_and_(orientation:landscape)]:hidden fixed bottom-0 left-0 right-0 z-[45] bg-navy-deep/95 backdrop-blur-md border-t border-white/10 shadow-[0_-4px_24px_rgba(0,0,0,0.35)] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-4 items-center px-2 py-1.5">
        <a
          href={`tel:${SITE.phoneRaw}`}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1 text-white/80 active:text-gold active:scale-95 transition-all"
        >
          <Phone size={19} className="text-white/90" />
          <span className="text-[0.62rem] uppercase tracking-wider font-medium">Call</span>
        </a>
        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] flex flex-col items-center justify-center gap-1 text-white/80 active:text-wa-green active:scale-95 transition-all"
        >
          <WhatsAppIcon size={19} className="text-wa-green" />
          <span className="text-[0.62rem] uppercase tracking-wider font-medium">WhatsApp</span>
        </a>
        <Link
          to="/work"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-1 active:scale-95 transition-all ${
            path === '/work' || path.startsWith('/work/') ? 'text-gold' : 'text-white/80 active:text-gold'
          }`}
        >
          <Briefcase size={19} />
          <span className="text-[0.62rem] uppercase tracking-wider font-medium">Work</span>
        </Link>
        <button
          type="button"
          onClick={() => openInquiry()}
          className="min-h-[48px] flex flex-col items-center justify-center gap-1 text-gold active:opacity-80 active:scale-95 transition-all cursor-pointer"
        >
          <MessageSquare size={19} />
          <span className="text-[0.62rem] uppercase tracking-wider font-semibold">Inquire</span>
        </button>
      </div>
    </nav>
  );
}
