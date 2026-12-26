import { prisma } from '@/lib/db';
import HomeClient from '@/components/HomeClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website, Software & Mobile App Development Company in Chennai | Together Tech',
  description: 'Together Tech is a Chennai IT company building custom websites (from ₹7,000), ERP/CRM software, Flutter mobile apps, SEO and digital marketing for businesses across India. 26+ projects delivered. Get a free quote.',
  keywords: [
    'website developers in chennai', 'app developers in chennai',
    'best website developers in chennai', 'best app developers in chennai',
    'Website Development Company Chennai', 'Software Development Company Chennai',
    'Mobile App Development Company India', 'Best Web Design Company Chennai',
    'Digital Marketing Agency Chennai', 'SEO Company Chennai',
    'Flutter App Development', 'ERP Software Development India',
    'CRM Software Development', 'Ecommerce Website Development Chennai',
    'Custom Software Development India', 'UI UX Design Company',
    'Branding Agency Chennai', 'Meta Ads Agency India',
    'Google Ads Agency Chennai', 'IT Services Company India',
  ],
  alternates: {
    canonical: 'https://www.togethertechgroups.in',
  },
  openGraph: {
    title: 'Website, Software & Mobile App Development Company in Chennai | Together Tech',
    description: 'Together Tech delivers custom Website Development, Software, Mobile Apps, Digital Marketing, SEO & UI/UX Design for businesses across India. 26+ projects delivered.',
    url: 'https://www.togethertechgroups.in',
    siteName: 'Together Tech',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.togethertechgroups.in/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Together Tech - Software Development, Website Development & Digital Marketing Company',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Together Tech | Software & Website Development Company',
    description: 'Together Tech — Premium software, websites, mobile apps, branding, and digital marketing services across India.',
    images: ['https://www.togethertechgroups.in/images/og-image.jpg'],
  },
};

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

export default async function Home() {
  const services = await prisma.service.findMany({
    where: { status: 'ACTIVE' },
    take: 6,
    orderBy: { createdAt: 'asc' },
  });

  const portfolios = await prisma.portfolio.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { createdAt: 'desc' },
  });

  const packages = await prisma.package.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { price: 'asc' },
  });

  const teamMembers = await prisma.teamMember.findMany({
    where: {
      status: 'ACTIVE',
      NOT: {
        id: 'k-aarsha',
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  const testimonials = await prisma.testimonial.findMany({
    where: { status: 'ACTIVE' },
    take: 3,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <HomeClient
      services={services}
      portfolios={portfolios}
      packages={packages}
      teamMembers={teamMembers}
      testimonials={testimonials}
    />
  );
}
