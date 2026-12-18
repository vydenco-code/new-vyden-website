import { Mail, Phone, MapPin, Globe, Clock, Copy, Check } from 'lucide-react';
import WhatsAppIcon from '../components/icons/WhatsAppIcon';
import InquiryForm from '../components/InquiryForm';
import PageHeader from '../components/PageHeader';
import FAQAccordion from '../components/FAQAccordion';
import { generalFAQs } from '../data/faqs';
import { SITE, socialLinks } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCopy } from '../hooks/useCopy';

export default function ContactPage() {
  const { copiedKey, copy } = useCopy();
  usePageMeta(
    'Contact Us',
    'Call, WhatsApp or email Vyden Co. — a full-service marketing and software agency based in Kolkata, serving clients globally.',
    {
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vyden.co.in/' },
              { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://www.vyden.co.in/contact' },
            ],
          },
          {
            '@type': 'ContactPage',
            name: 'Contact Vyden Co.',
            url: 'https://www.vyden.co.in/contact',
            mainEntity: { '@id': 'https://www.vyden.co.in/#business' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: generalFAQs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ],
      },
    }
  );

  return (
    <>
      <PageHeader
        label="Contact Us"
        title={<>Let's Talk About<br /><em className="italic text-gold">Your Growth.</em></>}
        description="Call, message or fill out the form — whichever suits you. We usually respond within 24–48 hours."
      />

      <section className="bg-off-white py-20 px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
          {/* Contact Info */}
          <div>
            <div className="space-y-4 mb-10">
              <button
                type="button"
                onClick={() => copy('phone', SITE.phoneDisplay)}
                className="w-full text-left flex items-center justify-between gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-xs hover:border-navy-deep/30 transition-colors group cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-sm bg-navy-deep/5 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-navy-deep" />
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-1">Call Us</p>
                    <p className="text-navy-deep text-sm">{SITE.phoneDisplay}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-wider text-slate-400 group-hover:text-navy-deep transition-colors">
                  {copiedKey === 'phone' ? (
                    <span className="inline-flex items-center gap-1 text-navy-deep font-medium">
                      <Check size={14} className="text-gold" /> Copied
                    </span>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </span>
              </button>

              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-xs hover:border-wa-green/50 transition-colors group">
                <div className="w-11 h-11 rounded-sm bg-navy-deep/5 flex items-center justify-center flex-shrink-0 group-hover:bg-wa-green/10 transition-colors">
                  <WhatsAppIcon size={18} className="text-navy-deep group-hover:text-wa-green transition-colors" />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-1">WhatsApp</p>
                  <p className="text-navy-deep text-sm">Message us directly</p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => copy('email', SITE.email)}
                className="w-full text-left flex items-center justify-between gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-xs hover:border-navy-deep/30 transition-colors group cursor-pointer"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-sm bg-navy-deep/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-navy-deep" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-1">Email Us</p>
                    <p className="text-navy-deep text-sm truncate">{SITE.email}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.68rem] uppercase tracking-wider text-slate-400 group-hover:text-navy-deep transition-colors shrink-0">
                  {copiedKey === 'email' ? (
                    <span className="inline-flex items-center gap-1 text-navy-deep font-medium">
                      <Check size={14} className="text-gold" /> Copied
                    </span>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </span>
              </button>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-xs">
                <div className="w-11 h-11 rounded-sm bg-navy-deep/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-navy-deep" />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-1">Based In</p>
                  <p className="text-navy-deep text-sm flex items-center gap-2"><MapPin size={13} /> {SITE.location}</p>
                  <p className="text-navy-deep/60 text-sm mt-1 flex items-center gap-2"><Globe size={13} /> {SITE.scope}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-xs">
                <div className="w-11 h-11 rounded-sm bg-navy-deep/5 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-navy-deep" />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-1">Office Hours</p>
                  <p className="text-navy-deep text-sm">Mon – Sat: 9:00 AM – 6:00 PM</p>
                  <p className="text-navy-deep/60 text-sm mt-1">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-bold mb-4">Connect With Us</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.key}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-11 h-11 border border-slate-200 rounded-sm flex items-center justify-center text-slate-400 transition-all hover:border-gold hover:text-gold hover:bg-gold/5"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-sm shadow-lg p-5 sm:p-8 md:p-12">
            <InquiryForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-off-white px-[5%] pb-16">
        <div className="max-w-6xl mx-auto overflow-hidden rounded-sm border border-slate-200 shadow-sm">
          <iframe
            title="Vyden Co. Location — Kolkata, West Bengal"
            src="https://www.google.com/maps?q=Kolkata%2C+West+Bengal%2C+India&z=12&output=embed"
            width="100%"
            className="h-[260px] sm:h-[350px] w-full block"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <FAQAccordion faqs={generalFAQs} title="Questions You Might Have" />
    </>
  );
}
