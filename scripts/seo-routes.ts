import fs from 'node:fs/promises';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { getPublishedClients } from '../src/data/clients';
import { servicesData } from '../src/data/services';
import { generalFAQs, serviceFAQs, softwareFAQs } from '../src/data/faqs';

const SITE_ORIGIN = 'https://www.vyden.co.in';

interface RouteSpec {
  routePath: string;
  filePath: string;
  title: string;
  description: string;
  jsonLd: Record<string, unknown>;
  noscriptHtml: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderShell(heading: string, intro: string, bodyHtml: string): string {
  return `<main style="padding:2.5rem 6%;font-family:sans-serif;background:#0d1e33;color:#f5f3ef;min-height:100vh;line-height:1.6;">
        <header style="border-bottom:1px solid rgba(201,169,110,0.3);padding-bottom:1.5rem;margin-bottom:2rem;">
          <p style="color:#c9a96e;text-transform:uppercase;letter-spacing:0.2em;font-size:0.75rem;margin:0 0 0.5rem;">Vyden Co. · Kolkata &amp; Worldwide</p>
          <h1 style="font-size:2rem;margin:0 0 0.75rem;color:#ffffff;">${escapeHtml(heading)}</h1>
          <p style="max-width:46rem;color:#d6dce5;margin:0;">${escapeHtml(intro)}</p>
          <nav style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:1rem;">
            <a href="/" style="color:#c9a96e;">Home</a>
            <a href="/about" style="color:#c9a96e;">About Us</a>
            <a href="/services" style="color:#c9a96e;">Services</a>
            <a href="/software" style="color:#c9a96e;">Custom Software</a>
            <a href="/work" style="color:#c9a96e;">Our Work</a>
            <a href="/contact" style="color:#c9a96e;">Contact Us</a>
          </nav>
        </header>
        ${bodyHtml}
        <footer style="margin-top:2.5rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.12);">
          <p>Kolkata, West Bengal, India · Phone / WhatsApp: <a href="tel:+919903799675" style="color:#c9a96e;">+91 99037 99675</a> · Email: <a href="mailto:vyden.co@gmail.com" style="color:#c9a96e;">vyden.co@gmail.com</a></p>
        </footer>
      </main>`;
}

function buildRoutes(): RouteSpec[] {
  const clients = getPublishedClients();

  const staticPages: RouteSpec[] = [
    {
      routePath: '/about',
      filePath: 'about.html',
      title: 'About Us | Vyden Co.',
      description: 'Learn about Vyden Co. — a team of young, passionate marketers and developers delivering measurable results for brands in Kolkata and globally.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_ORIGIN}/about` },
            ],
          },
          {
            '@type': 'AboutPage',
            name: 'About Vyden Co.',
            url: `${SITE_ORIGIN}/about`,
            about: { '@id': `${SITE_ORIGIN}/#organization` },
          },
        ],
      },
      noscriptHtml: renderShell(
        'About Vyden Co. — The People Behind The Results',
        'Vyden Co. is a Kolkata-based full-service marketing and software solutions agency serving brands across India and globally.',
        `<section><h2>How We Work</h2><p>Discover → Strategize → Create → Execute → Measure → Grow. We pair human creativity with AI and custom software across 13+ core services, 500+ creators, and 150K+ organic reach delivered.</p></section>`
      ),
    },
    {
      routePath: '/services',
      filePath: 'services.html',
      title: 'Our Services | Vyden Co.',
      description: 'Digital marketing, traditional outdoor advertising, WhatsApp automation, web development, e-commerce management, and custom internal software.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_ORIGIN}/services` },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: serviceFAQs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
      noscriptHtml: renderShell(
        'Our Marketing, Creative & Technology Services',
        'Thirteen core services across digital marketing, traditional outdoor advertising, podcast production, and AI automation — plus custom internal software.',
        `<section><h2>Core Services</h2><ul>${servicesData
          .map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.description)}</li>`)
          .join('')}</ul></section>
         <section><h2>Frequently Asked Questions</h2><ul>${serviceFAQs
           .map((f) => `<li><strong>${escapeHtml(f.question)}</strong> ${escapeHtml(f.answer)}</li>`)
           .join('')}</ul></section>`
      ),
    },
    {
      routePath: '/software',
      filePath: 'software.html',
      title: 'Custom Internal Software | Vyden Co.',
      description: 'We design and build custom internal software for businesses — lead-tracking CRMs, inventory systems, WhatsApp dashboards, booking systems and more.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Custom Software', item: `${SITE_ORIGIN}/software` },
            ],
          },
          {
            '@type': 'Service',
            name: 'Custom Internal Software Development',
            serviceType: 'Custom Internal Software, Lead-Tracking CRM, Inventory Systems, WhatsApp Automation Dashboards',
            provider: { '@id': `${SITE_ORIGIN}/#organization` },
            areaServed: 'IN',
            url: `${SITE_ORIGIN}/software`,
          },
          {
            '@type': 'FAQPage',
            mainEntity: softwareFAQs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
      noscriptHtml: renderShell(
        'Custom Internal Software Built for Your Business',
        'Lead-tracking CRMs, inventory systems, WhatsApp automation dashboards, booking portals, and workflow tools designed around how your team works.',
        `<section><h2>Software Questions</h2><ul>${softwareFAQs
          .map((f) => `<li><strong>${escapeHtml(f.question)}</strong> ${escapeHtml(f.answer)}</li>`)
          .join('')}</ul></section>`
      ),
    },
    {
      routePath: '/work',
      filePath: 'work.html',
      title: 'Our Work | Vyden Co.',
      description: 'Case studies from Vyden Co. — social media growth, influencer campaigns, brand identity and marketing that drives real footfall.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${SITE_ORIGIN}/work` },
            ],
          },
          {
            '@type': 'CollectionPage',
            name: 'Vyden Co. Case Studies',
            url: `${SITE_ORIGIN}/work`,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: clients.map((c, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: c.title,
                url: `${SITE_ORIGIN}/work/${c.slug}`,
              })),
            },
          },
        ],
      },
      noscriptHtml: renderShell(
        'Our Work — Client Case Studies',
        'Brands we have helped grow across social media, influencer marketing, WhatsApp automation, and performance campaigns.',
        `<section><h2>Case Studies</h2><ul>${clients
          .map(
            (c) =>
              `<li><a href="/work/${escapeHtml(c.slug)}" style="color:#c9a96e;">${escapeHtml(c.title)}</a> (${escapeHtml(c.tag)}) — ${escapeHtml(c.description)}</li>`
          )
          .join('')}</ul></section>`
      ),
    },
    {
      routePath: '/contact',
      filePath: 'contact.html',
      title: 'Contact Us | Vyden Co.',
      description: 'Call, WhatsApp or email Vyden Co. — a full-service marketing and software agency based in Kolkata, serving clients globally.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${SITE_ORIGIN}/contact` },
            ],
          },
          {
            '@type': 'ContactPage',
            name: 'Contact Vyden Co.',
            url: `${SITE_ORIGIN}/contact`,
            mainEntity: { '@id': `${SITE_ORIGIN}/#business` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: generalFAQs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
      noscriptHtml: renderShell(
        'Contact Vyden Co.',
        'Call +91 99037 99675, WhatsApp, or email vyden.co@gmail.com. Based in Kolkata, India; office hours Mon–Sat 9:00 AM – 6:00 PM IST.',
        `<section><h2>Common Questions</h2><ul>${generalFAQs
          .map((f) => `<li><strong>${escapeHtml(f.question)}</strong> ${escapeHtml(f.answer)}</li>`)
          .join('')}</ul></section>`
      ),
    },
  ];

  const caseStudyPages: RouteSpec[] = clients.map((project) => ({
    routePath: `/work/${project.slug}`,
    filePath: `work/${project.slug}.html`,
    title: `${project.title} — Case Study | Vyden Co.`,
    description: project.description,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${SITE_ORIGIN}/work` },
            { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_ORIGIN}/work/${project.slug}` },
          ],
        },
        {
          '@type': 'CreativeWork',
          name: `${project.title} — ${project.tag}`,
          description: project.description,
          url: `${SITE_ORIGIN}/work/${project.slug}`,
          creator: { '@id': `${SITE_ORIGIN}/#organization` },
        },
      ],
    },
    noscriptHtml: renderShell(
      `${project.title} — Case Study`,
      project.description,
      `<section><h2>Deliverables &amp; Results</h2><ul>${project.results
        .map((r) => `<li>${escapeHtml(r)}</li>`)
        .join('')}</ul></section>`
    ),
  }));

  return [...staticPages, ...caseStudyPages];
}

function applyRouteMeta(template: string, route: RouteSpec): string {
  const canonicalUrl = `${SITE_ORIGIN}${route.routePath}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeUrl = escapeHtml(canonicalUrl);
  const jsonLdScript = `<script id="route-jsonld" type="application/ld+json">${JSON.stringify(route.jsonLd).replaceAll('</script', '<\\/script')}</script>`;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/?>/, () => `<meta name="description" content="${safeDesc}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${safeUrl}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, () => `<meta property="og:url" content="${safeUrl}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, () => `<meta property="og:title" content="${safeTitle}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, () => `<meta property="og:description" content="${safeDesc}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:title" content="${safeTitle}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, () => `<meta name="twitter:description" content="${safeDesc}" />`);
  html = html.replace(/<!--seo-fallback-start-->[\s\S]*?<!--seo-fallback-end-->/, () => `<!--seo-fallback-start-->\n      ${route.noscriptHtml}\n    <!--seo-fallback-end-->`);
  html = html.replace('</head>', () => `  ${jsonLdScript}\n  </head>`);
  return html;
}

export function vydenStaticSeoRoutes(): Plugin {
  let outDir = 'dist';

  return {
    name: 'vyden-static-seo-routes',
    apply: 'build',
    configResolved(config: ResolvedConfig) {
      outDir = config.build.outDir || 'dist';
    },
    async closeBundle() {
      const distRoot = path.resolve(outDir);
      const indexPath = path.join(distRoot, 'index.html');
      const template = await fs.readFile(indexPath, 'utf8');
      const routes = buildRoutes();

      await Promise.all(
        routes.map(async (route) => {
          const targetPath = path.join(distRoot, route.filePath);
          await fs.mkdir(path.dirname(targetPath), { recursive: true });
          await fs.writeFile(targetPath, applyRouteMeta(template, route), 'utf8');
        })
      );
    },
  };
}
