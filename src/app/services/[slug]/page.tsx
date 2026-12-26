import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import ServiceDetailTemplate from '@/components/ServiceDetailTemplate';

// Service FAQ mapping for dynamic SEO & GEO
const SERVICE_FAQS: { [key: string]: { q: string, a: string }[] } = {
  'website-development': [
    { q: 'What types of websites do you build in Chennai?', a: 'We design and build business websites, landing pages, corporate portals, and eCommerce websites with checkout and payment integrations for clients across India.' },
    { q: 'How much does website development cost?', a: 'Our website packages start from ₹7,000 for basic sites. Semi-Custom dynamic sites range from ₹12,000 to ₹15,000, and Fully Custom enterprise portals start from ₹20,000.' },
    { q: 'How long does website development take?', a: 'Basic websites are completed within 5-7 days. Semi-custom websites with admin panels take around 10-15 days. Fully custom platforms take between 20-40 days depending on complexity.' }
  ],
  'software-development': [
    { q: 'What custom software services do you offer?', a: 'We develop custom CRM systems, ERP software, billing software, inventory management tools, and HR management software tailored for startups and businesses.' },
    { q: 'Can you build offline software?', a: 'Yes, we create desktop billing and retail applications that sync offline data to cloud servers in real-time when an active connection is available.' },
    { q: 'Do you build software for startups?', a: 'Absolutely. We specialize in building MVPs, custom automation architectures, and scalable database systems for growing startups.' }
  ],
  'mobile-app-development': [
    { q: 'Which platform is best for mobile apps?', a: 'We recommend Flutter app development because it enables cross-platform compilation for both iOS and Android from a single codebase, reducing development costs.' },
    { q: 'Do you publish apps to the App Store and Google Play?', a: 'Yes, our team handles the entire publishing pipeline including store listings, privacy policies, review cycles, and release configurations.' }
  ],
  'digital-marketing': [
    { q: 'How does digital marketing help my small business?', a: 'Digital marketing raises online visibility, builds brand authority, and drives conversion-focused leads through targeted performance marketing.' },
    { q: 'Which platform is better: Google Ads or Meta Ads?', a: 'Meta Ads (Facebook/Instagram) are excellent for visual interest and direct lead generation, while Google Ads target search queries from users ready to buy.' }
  ],
  'seo-services': [
    { q: 'What is the difference between On-Page and Local SEO?', a: 'On-Page SEO focuses on sitemaps, speed, and schema markup, while Local SEO optimizes your Google Business Profile and keywords for regional queries.' },
    { q: 'How long does it take to rank on Google?', a: 'SEO is a medium-term strategy; you will typically see significant organic search discovery and ranking improvements within 3 to 6 months.' }
  ],
  'seo': [
    { q: 'What is the difference between On-Page and Local SEO?', a: 'On-Page SEO focuses on sitemaps, speed, and schema markup, while Local SEO optimizes your Google Business Profile and keywords for regional queries.' },
    { q: 'How long does it take to rank on Google?', a: 'SEO is a medium-term strategy; you will typically see significant organic search discovery and ranking improvements within 3 to 6 months.' }
  ],
  'meta-ads-management': [
    { q: 'Do you write the ad copy and design the graphics?', a: 'Yes, our team creates high-converting ad copies, design templates, and video assets, while setting up tracking pixels and APIs.' }
  ],
  'meta-google-ads': [
    { q: 'Do you write the ad copy and design the graphics?', a: 'Yes, our team creates high-converting ad copies, design templates, and video assets, while setting up tracking pixels and APIs.' }
  ],
  'ui-ux-design': [
    { q: 'What design tools do you use?', a: 'We use Figma to compile wireframes, user journeys, responsive grids, and interactive prototypes for design approval.' }
  ],
  'branding-graphic-design': [
    { q: 'What does your branding kit include?', a: 'Our branding packages include vector logo files (SVG, AI, EPS), custom typography scales, color palettes, and social media creative templates.' }
  ]
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service) return { title: 'Service Not Found' };
  
  const title = `${service.title} Company in Chennai`;
  const description = `Looking for ${service.title} in Chennai? Together Tech provides professional, affordable ${service.title} and IT Solutions across India.`;
  
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.togethertechgroups.in/services/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.togethertechgroups.in/services/${slug}`,
      siteName: 'Together Tech',
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    }
  };
}

export async function generateStaticParams() {
  const services = await prisma.service.findMany({
    where: { status: 'ACTIVE' },
    select: { slug: true },
  });
  return services.map((service) => ({ slug: service.slug }));
}

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
  });

  if (!service || service.status === 'INACTIVE') {
    notFound();
  }

  // Fetch up to 4 related active services for cross-navigation
  const relatedServices = await prisma.service.findMany({
    where: {
      status: 'ACTIVE',
      slug: { not: service.slug },
    },
    orderBy: { createdAt: 'asc' },
    take: 4,
    select: {
      slug: true,
      title: true,
      shortDescription: true,
    },
  });

  // Process checklist
  const processSteps = [
    { title: '1. Discovery & Wireframing', desc: 'We align on requirements, user flows, and wireframe prototypes.' },
    { title: '2. UI/UX Design Approval', desc: 'Our designers compile Figma assets, color pallets, and layout variables for review.' },
    { title: '3. Technical Development', desc: 'We write fully responsive code, set up secure databases, and connect APIs.' },
    { title: '4. Testing & Optimizations', desc: 'We test load speeds, mobile responsiveness, and clean up meta title structures.' },
    { title: '5. Systems Deployment', desc: 'We hook up client domain systems, run final tests, and hand over access.' }
  ];

  // Specific types for website development
  const websiteTypes = [
    { name: 'Business Website', desc: '5-10 page dynamic layout representing your services and team.' },
    { name: 'Portfolio Website', desc: 'High impact single page layout showcasing client works and images.' },
    { name: 'Photography Website', desc: 'Premium image grid systems with fast loading layouts.' },
    { name: 'E-commerce Website', desc: 'Complete checkout tables, payment routes, and inventory dashboards.' },
    { name: 'Booking Website', desc: 'Automated booking forms, calendar bookings, and client email triggers.' },
    { name: 'Custom Enterprise Suite', desc: 'Custom databases, external API routing, and high availability systems.' }
  ];

  // Specific FAQs for dynamic schema and page content
  const serviceFaqs = SERVICE_FAQS[slug] || [];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://www.togethertechgroups.in/services/${slug}#service`,
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@type": "LocalBusiness",
          "@id": "https://www.togethertechgroups.in/#localbusiness",
          "name": "Together Tech"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://www.togethertechgroups.in/services/${slug}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.togethertechgroups.in"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://www.togethertechgroups.in/services"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": service.title,
            "item": `https://www.togethertechgroups.in/services/${slug}`
          }
        ]
      }
    ]
  };

  if (serviceFaqs.length > 0) {
    serviceSchema["@graph"].push({
      "@type": "FAQPage",
      "@id": `https://www.togethertechgroups.in/services/${slug}#faq`,
      "mainEntity": serviceFaqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    } as any);
  }

  const parsedFeatures = service.features
    ? service.features
        .split(',')
        .map((f: string) => f.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="space-y-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <ServiceDetailTemplate
        service={{
          slug: service.slug,
          title: service.title,
          shortDescription: service.shortDescription,
          fullDescription: service.fullDescription,
          features: parsedFeatures,
        }}
        websiteTypes={service.slug === 'website-development' ? websiteTypes : undefined}
        processSteps={processSteps}
        faqs={serviceFaqs}
        relatedServices={relatedServices}
      />
    </div>
  );
}
