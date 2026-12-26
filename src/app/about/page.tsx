import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import AboutClient from '@/components/AboutClient';

export const metadata: Metadata = {
  title: 'About Us | Software & Web Development Company in Chennai',
  description: 'Together Tech is a Chennai-based team building custom websites, mobile apps and business software. 26 projects delivered for 20 happy customers, with fixed quotes and full source-code ownership.',
  keywords: [
    'About Together Tech', 'IT Company Chennai', 'Software Company Chennai',
    'Web Development Agency India', 'Tech Company India'
  ],
  alternates: { canonical: 'https://www.togethertechgroups.in/about' },
  openGraph: {
    title: 'About Together Tech | IT Services Company in Chennai',
    description: 'Together Tech is a premium IT services company building websites, mobile apps, and custom software for businesses across India.',
    url: 'https://www.togethertechgroups.in/about',
    siteName: 'Together Tech',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.togethertechgroups.in/images/og-image.jpg', width: 1200, height: 630, alt: 'About Together Tech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Together Tech | IT Services Company in Chennai',
    description: 'Together Tech — Premium software, websites, mobile apps, and digital marketing services.',
    images: ['https://www.togethertechgroups.in/images/og-image.jpg'],
  },
};

export const revalidate = 60;

export default async function AboutPage() {
  let teamMembers: any[] = [];
  try {
    teamMembers = await prisma.teamMember.findMany({
      where: {
        status: 'ACTIVE',
        NOT: {
          id: 'k-aarsha',
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  } catch (err) {
    console.error("Failed to fetch team members:", err);
  }

  return <AboutClient teamMembers={teamMembers} />;
}
