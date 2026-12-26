import { prisma } from '@/lib/db';
import ServicesTearFlyer from '@/components/ServicesTearFlyer';
import ServicesPaperFold from '@/components/ServicesPaperFold';
import ServicesPageContent from '@/components/ServicesPageContent';
import { SERVICE_PAGE_FAQS, faqPageSchema, breadcrumbSchema } from '@/lib/seoFaqs';

export const metadata = {
  title: 'Website, Software & Mobile App Development Services in Chennai',
  description: 'Custom website development, ERP/CRM software, Flutter mobile apps, SEO, Meta & Google Ads and UI/UX design from Together Tech, Chennai. Fixed quotes, 100% source ownership, free SSL & hosting setup.',
  keywords: [
    'IT Services Company Chennai', 'Website Development Services', 'Software Development Services India',
    'Mobile App Development Services', 'Digital Marketing Services Chennai', 'SEO Services India',
    'UI UX Design Services', 'Branding Services Chennai', 'Meta Ads Services'
  ],
  alternates: { canonical: 'https://www.togethertechgroups.in/services' },
  openGraph: {
    title: 'Website, Software & Mobile App Development Services in Chennai | Together Tech',
    description: 'Together Tech — full-suite IT services: websites, software, mobile apps, SEO, digital marketing, and branding for businesses across India.',
    url: 'https://www.togethertechgroups.in/services',
    siteName: 'Together Tech',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.togethertechgroups.in/images/og-image.jpg', width: 1200, height: 630, alt: 'Together Tech IT Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IT Services | Together Tech',
    description: 'Full-suite IT services — websites, software, apps, SEO & digital marketing.',
    images: ['https://www.togethertechgroups.in/images/og-image.jpg'],
  },
};

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { createdAt: 'asc' },
  });

  return (
    <div className="space-y-0 bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqPageSchema('https://www.togethertechgroups.in/services', SERVICE_PAGE_FAQS),
            breadcrumbSchema([
              { name: 'Home', url: 'https://www.togethertechgroups.in' },
              { name: 'Services', url: 'https://www.togethertechgroups.in/services' },
            ]),
          ]),
        }}
      />
      {/* Sunlit Taped Tear-Off Paper Flyer Hero ("OUR SERVICES — Take What You Need") */}
      <ServicesTearFlyer
        services={services.map((s) => ({
          id: s.id,
          slug: s.slug,
          title: s.title,
          shortDescription: s.shortDescription,
        }))}
      />

      {/* Interactive 3D Origami Paper Fold Service Picker */}
      <ServicesPaperFold />

      {/* Executive Services Sections: Execution Pipeline, Industries, Engagement Models, Guarantees & FAQ */}
      <ServicesPageContent />
    </div>
  );
}
