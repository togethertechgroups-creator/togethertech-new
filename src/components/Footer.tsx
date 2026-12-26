import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';

const FacebookIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Packages', href: '/packages' },
  { label: 'Contact', href: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'Software Development', href: '/services/software-development' },
  { label: 'Mobile App Development', href: '/services/mobile-app-development' },
  { label: 'Flutter App Development', href: '/services/flutter-app-development' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'Digital Marketing & SEO', href: '/services/digital-marketing' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#090D16] text-slate-400 border-t border-white/[0.08] overflow-hidden">
      {/* Subtle Single Royal-Blue Radial Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(21,64,183,0.16),transparent_70%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 lg:pt-20 pb-24 md:pb-10">
        {/* Executive Top Consultation Bar (Border-Bottom Hairline, Zero Clutter) */}
        <div className="pb-12 sm:pb-14 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 text-left max-w-2xl">
            <h2 className="font-outfit font-semibold text-3xl sm:text-4xl lg:text-[42px] text-white tracking-[-0.025em] leading-[1.12]">
              Ready to build something{' '}
              <span className="text-slate-400 font-light">built to last?</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-400 font-outfit leading-relaxed max-w-xl">
              Partner with Together Tech for custom Next.js platforms, ERP &amp; CRM systems, and Flutter apps engineered with precision.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-[#1540B7] text-slate-950 hover:text-white font-semibold text-xs sm:text-sm font-outfit shadow-sm transition-all duration-300"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="https://wa.me/918608193695?text=Hi%20Together%20Tech%20Groups,%20I%20need%20details%20about%20website%20development.%20Please%20contact%20me."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-white/25 text-white font-medium text-xs sm:text-sm font-outfit transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 text-[#00C261]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Clean 4-Column Executive Directory */}
        <div className="py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <Image
                src="/images/logo.webp"
                alt="Together Tech Logo"
                width={64}
                height={56}
                className="w-14 h-12 sm:w-16 sm:h-14 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-neogen text-2xl tracking-tight text-white">
                Together<span className="text-slate-300">Tech</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 font-outfit max-w-xs">
              Full-stack software engineering, custom web architecture, mobile applications, and measurable digital growth from Chennai to businesses worldwide.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { href: 'https://facebook.com/togethertech', label: 'Facebook', Icon: FacebookIcon },
                { href: 'https://twitter.com/togethertech', label: 'X / Twitter', Icon: TwitterIcon },
                { href: 'https://linkedin.com/company/togethertech', label: 'LinkedIn', Icon: LinkedinIcon },
                { href: 'https://www.instagram.com/togethertechofficial', label: 'Instagram', Icon: InstagramIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-white text-slate-400 hover:text-slate-950 border border-white/10 hover:border-white transition-all duration-200 flex items-center justify-center"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300 font-outfit">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm font-outfit">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300 font-outfit">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm font-outfit">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300 font-outfit">
              Contact
            </h3>
            <ul className="space-y-3.5 text-sm font-outfit text-slate-400">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                <div className="flex flex-col space-y-0.5">
                  <a href="tel:+918608193695" className="text-slate-200 hover:text-white font-medium transition-colors">
                    +91 8608193695
                  </a>
                  <a href="tel:+919047549682" className="hover:text-white transition-colors">
                    +91 90475 49682
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <a
                  href="mailto:info@togethertechgroups.in"
                  className="text-slate-200 hover:text-white transition-colors break-all"
                >
                  info@togethertechgroups.in
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  VOC Street, Abith Colony, Industrial Area, Saidapet, Chennai, Tamil Nadu
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Mon – Sat · 09:00 – 20:00 IST</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Bottom Legal & Copyright Baseline */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-outfit">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1">
            <span>© {new Date().getFullYear()} Together Tech Groups. All rights reserved.</span>
            <span className="hidden sm:inline text-white/15">•</span>
            <span>Chennai, India</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-200 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
