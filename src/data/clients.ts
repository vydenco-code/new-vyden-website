export interface ClientMetric {
  value: string;
  label: string;
}

export interface Client {
  slug: string;
  logo: string;
  logoUrl: string | null;
  logoBg?: 'light' | 'dark';
  tag: string;
  title: string;
  description: string;
  results: string[];
  services?: string[];
  metrics?: ClientMetric[];
  website?: string;
  featured?: boolean;
  draft?: boolean;
}

export const clientsData: Client[] = [
  {
    slug: 'rg-cellulars',
    logo: 'RG Cellulars',
    logoUrl: '/rg logo - Edited.svg',
    tag: 'Multi-Brand Mobile Retail',
    title: 'RG Cellulars',
    description:
      'A multi-brand mobile retail business competing in a high-pressure market where digital presence directly drives in-store sales and footfall.',
    services: [
      'Social Media Marketing',
      'Branding & PR',
      'Influencer Marketing',
      'WhatsApp Automation & AI',
      'Meta Ads'
    ],
    results: [
      'Social Media Growth via Organic Marketing Strategies',
      'Complete Social Media Page Management',
      'Brand Identity Refreshment and Visual Enhancement',
      'Influencer Marketing for Local Reach Expansion',
      'WhatsApp Automation for Lead Handling',
      'Meta Ads for Targeted Sales Growth'
    ],
    featured: true
  },
  {
    slug: 'realme',
    logo: 'realme',
    logoUrl: '/Realme_logo.svg',
    tag: 'Global Smartphone Brand',
    title: 'Realme',
    description:
      'Regional launch campaign for the Realme 16 Pro Series across West Bengal — requiring high-impact awareness and maximum sales velocity at launch.',
    services: [
      'Regional Launch Strategy',
      'Influencer Marketing',
      'Digital Awareness'
    ],
    results: [
      'Regional Launch Strategy Execution Across West Bengal',
      'Mega Influencer Marketing Campaign',
      'High-Reach Digital Awareness Campaign',
      'Coordinated Multi-Creator Promotions'
    ],
    featured: true
  },
  {
    slug: 'kolkata-filter-fusion',
    logo: 'KFF',
    logoUrl: '/kff logo.svg',
    tag: 'Café Brand',
    title: 'Kolkata Filter Fusion',
    description:
      'A modern café brand focused on youth appeal and aesthetic dining — with the goal of converting online engagement into real physical footfall.',
    services: [
      'Social Media Marketing',
      'Video Content Production',
      'Graphic Design & Print'
    ],
    metrics: [
      { value: '150K+', label: 'Organic Reach' }
    ],
    results: [
      'Initial Social Media Boost Strategy',
      'High-Quality Video Content Production',
      '150,000+ Organic Reach Achieved',
      'Direct Increase in Real Café Footfall',
      'Menu Card Design & Promotional Leaflet Design'
    ],
    featured: true
  },
  {
    slug: 'mobile-station',
    logo: 'Mobile Station',
    logoUrl: '/clients/mobile-station/logo.png',
    tag: 'Mobile Retail · Howrah',
    title: 'Mobile Station Enterprises',
    description:
      'A Howrah-based mobile retail company building stronger local visibility, customer trust, and consistent digital inquiries across smartphones and accessories.',
    services: [
      'Social Media Marketing',
      'Local Brand Positioning',
      'Performance Marketing'
    ],
    results: [
      'Digital Presence & Social Media Strategy for Mobile Retail in Howrah',
      'Consistent Brand Communication & Creative Direction',
      'Local Reach & Store-Focused Promotional Campaigns',
      'Lead-Focused Digital Marketing Execution'
    ],
    featured: true
  },
  {
    slug: 'vastra-kuttimm',
    logo: 'Vastra Kuttimm',
    logoUrl: '/clients/vastra-kuttimm/logo.jpeg',
    tag: 'Saree & Handloom Boutique',
    title: 'Vastra Kuttimm',
    website: 'https://www.vastrakuttimm.co.in/',
    description:
      'A saree and handloom boutique showcasing traditional craftsmanship and festive collections — focused on building an elevated digital identity that brings shoppers in-store and online.',
    services: [
      'Social Media Marketing',
      'Creative Content & Visual Branding',
      'Festive Campaign Promotion'
    ],
    results: [
      'Brand-Aligned Social Media Presence for Saree & Handloom Collections',
      'Visual Storytelling & Showcase Creative Production',
      'Seasonal & Festive Promotional Campaign Support',
      'Audience Engagement Focused on Store Visits & Online Inquiries'
    ],
    featured: true
  }
];

export function getPublishedClients(): Client[] {
  return clientsData.filter((c) => !c.draft);
}

export function getFeaturedClients(limit = 5): Client[] {
  const published = getPublishedClients();
  const featured = published.filter((c) => c.featured !== false);
  return (featured.length > 0 ? featured : published).slice(0, limit);
}

export function getClientBySlug(slug: string): Client | undefined {
  return clientsData.find((c) => c.slug === slug && !c.draft);
}
