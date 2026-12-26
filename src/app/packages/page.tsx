import { prisma } from '@/lib/db';
import PackagesPageClient from '@/components/PackagesPageClient';
import { PRICING_FAQS, faqPageSchema, breadcrumbSchema } from '@/lib/seoFaqs';

export const metadata = {
  title: 'Website Development Cost in Chennai | Packages from ₹7,000',
  description:
    'Transparent website development pricing in Chennai: Basic ₹7,000, Semi-Custom ₹12,000, Fully Custom from ₹20,000. Compare features, delivery time and get a fixed-milestone quote.',
  keywords: [
    'Website Development Cost India',
    'Web Development Pricing Chennai',
    'Affordable Website Development',
    'Website Packages India',
    'IT Services Pricing',
  ],
  alternates: { canonical: 'https://www.togethertechgroups.in/packages' },
  openGraph: {
    title: 'Website Development Cost in Chennai | Packages from ₹7,000 | Together Tech',
    description:
      'Plans starting from ₹7,000. Compare website development packages and choose the right plan for your business.',
    url: 'https://www.togethertechgroups.in/packages',
    siteName: 'Together Tech',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.togethertechgroups.in/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Together Tech Pricing Packages',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Development Pricing | Together Tech',
    description: 'Transparent website development packages starting from ₹7,000.',
    images: ['https://www.togethertechgroups.in/images/og-image.jpg'],
  },
};

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

export default async function PackagesPage() {
  const packages = await prisma.package.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { createdAt: 'asc' },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqPageSchema('https://www.togethertechgroups.in/packages', PRICING_FAQS),
            breadcrumbSchema([
              { name: 'Home', url: 'https://www.togethertechgroups.in' },
              { name: 'Packages', url: 'https://www.togethertechgroups.in/packages' },
            ]),
          ]),
        }}
      />
      <PackagesPageClient
        packages={packages.map((p) => ({
          id: p.id,
          packageName: p.packageName,
          price: p.price,
          description: p.description,
          features: p.features,
          isRecommended: p.isRecommended,
        }))}
      />
    </>
  );
}
