import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Free Quote — Website & App Developers in Chennai',
  description: 'Contact Together Tech, Saidapet, Chennai for website, software, mobile app and digital marketing quotes. Call +91 8608193695 / +91 9047549682 or WhatsApp for a free consultation.',
  keywords: [
    'Contact Together Tech', 'website developers Chennai contact', 'get website development quote Chennai',
    'software company Chennai contact', 'app developers Saidapet', 'Digital Marketing Agency Contact Chennai'
  ],
  alternates: { canonical: 'https://www.togethertechgroups.in/contact' },
  openGraph: {
    title: 'Contact Us | Get a Free Quote — Together Tech',
    description: 'Reach out to Together Tech for a free quote on website development, software, mobile apps, SEO & digital marketing services.',
    url: 'https://www.togethertechgroups.in/contact',
    siteName: 'Together Tech',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: 'https://www.togethertechgroups.in/images/og-image.jpg', width: 1200, height: 630, alt: 'Contact Together Tech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Together Tech | Free Quote',
    description: 'Get a free project quote from Together Tech — websites, apps, software, SEO & marketing.',
    images: ['https://www.togethertechgroups.in/images/og-image.jpg'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
