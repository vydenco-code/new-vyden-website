import Story from '../components/Story';
import AboutProcess from '../components/AboutProcess';
import HumanAI from '../components/HumanAI';
import Vision from '../components/Vision';
import TeamValues from '../components/TeamValues';
import CTA from '../components/CTA';
import PageHeader from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about Vyden Co. — a team of young, passionate marketers and developers delivering measurable results for brands in Kolkata and globally.',
    {
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vyden.co.in/' },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.vyden.co.in/about' },
            ],
          },
          {
            '@type': 'AboutPage',
            name: 'About Vyden Co.',
            url: 'https://www.vyden.co.in/about',
            about: { '@id': 'https://www.vyden.co.in/#organization' },
          },
        ],
      },
    }
  );

  return (
    <>
      <PageHeader
        label="About Vyden Co."
        title={<>The People Behind<br /><em className="italic text-gold">The Results.</em></>}
      />
      <Story staticMode />
      <AboutProcess />
      <HumanAI />
      <Vision />
      <TeamValues />
      <CTA />
    </>
  );
}
