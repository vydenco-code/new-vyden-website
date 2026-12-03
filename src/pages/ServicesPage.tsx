import Services from '../components/Services';
import CTA from '../components/CTA';
import FAQAccordion from '../components/FAQAccordion';
import { serviceFAQs } from '../data/faqs';
import PageHeader from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ServicesPage() {
  usePageMeta('Our Services', 'Digital marketing, traditional outdoor advertising, WhatsApp automation, web development, e-commerce management, and custom internal software.');

  return (
    <>
      <PageHeader
        label="Our Services"
        title={<>Everything Your Brand Needs.<br /><em className="italic text-gold">Nothing It Doesn't.</em></>}
        description="Thirteen core services across digital marketing, traditional advertising, and AI automation — plus custom internal software built around the way your team works."
      />
      <Services />
      <CTA />
      <FAQAccordion faqs={serviceFAQs} title="Quick Answers" />
    </>
  );
}
