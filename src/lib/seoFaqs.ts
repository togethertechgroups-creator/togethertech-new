export interface FaqItem {
  q: string;
  a: string;
}

/** Shared by the visible FAQ accordion on /packages and its FAQPage JSON-LD. */
export const PRICING_FAQS: FaqItem[] = [
  {
    q: 'Are there any hidden charges after we agree on a package?',
    a: 'No. Every package comes with a written scope document outlining exact pages, features, delivery timelines, and milestone pricing before work starts.',
  },
  {
    q: 'Are domain and hosting costs included in the website package?',
    a: 'We include free 1-year basic hosting support, SSL configuration, and full domain DNS setup. If you need a new custom domain name (.com / .in) or dedicated cloud VPS, we register it directly under your ownership at actual cost.',
  },
  {
    q: 'Can I start with the Basic or Semi-Custom plan and upgrade later?',
    a: 'Yes! Because we engineer every site cleanly in Next.js and Tailwind CSS, you can easily add an admin dashboard, eCommerce checkout, CRM module, or Flutter mobile app later without rebuilding from scratch.',
  },
  {
    q: 'Do you build custom packages for ERP, CRM, POS, or Mobile Apps?',
    a: 'Absolutely. Use our Fully Custom tier or select optional add-ons above, and we will prepare a tailored milestone proposal within 24 hours.',
  },
  {
    q: 'How many design revisions are included?',
    a: 'We include collaborative review checkpoints at both the UI layout stage and the live staging preview stage so every section matches your brand expectations before launch.',
  },
];

/** Shared by the visible FAQ accordion on /services and its FAQPage JSON-LD. */
export const SERVICE_PAGE_FAQS: FaqItem[] = [
  {
    q: 'Do I get 100% ownership of the website, software, and source code?',
    a: 'Yes. Once your project is completed, you own 100% of the custom source code, database, design files, domain, and ad accounts—zero vendor lock-in.',
  },
  {
    q: 'How long does it take to launch a website or custom software?',
    a: 'Business websites typically launch in 5–10 days, dynamic CMS or eCommerce websites take 10–18 days, and custom ERP, CRM, or Flutter mobile apps ship in 3–6 weeks with weekly staging demos.',
  },
  {
    q: 'Can you integrate WhatsApp notifications, GST billing, or Razorpay/UPI?',
    a: 'Yes. We routinely integrate automated WhatsApp API alerts, GST-compliant PDF invoicing, Razorpay/UPI payment gateways, thermal POS printers, and third-party CRM webhooks.',
  },
  {
    q: 'Do you handle domain, hosting, SSL, and business email setup?',
    a: 'Completely. Every web and software project includes free deployment support covering domain DNS routing, SSL security certificates, server setup, and professional email configuration.',
  },
  {
    q: 'Can we start small and add more modules or mobile apps later?',
    a: 'Absolutely. Because we engineer clean, modular architectures in Next.js, Node.js, PostgreSQL, and Flutter, you can launch Phase 1 fast and smoothly extend into mobile apps, ERP modules, or portals later.',
  },
  {
    q: 'How does pricing work—are there surprise charges later?',
    a: 'Never. After a quick discovery call, we send a clear milestone proposal outlining exact deliverables, timelines, and total cost before work begins.',
  },
];

export const faqPageSchema = (url: string, faqs: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbSchema = (crumbs: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.url,
  })),
});
