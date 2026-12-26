'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';

const QUICK_SERVICES = [
  'Website Development',
  'Software Development',
  'Mobile App Development',
  'Flutter App Development',
  'Restaurant Software',
  'CRM / Admin Dashboard',
  'SEO Services',
  'Meta Ads / Google Ads',
  'Digital Marketing',
  'UI/UX Design',
];

const BUDGET_TIERS = [
  'Under ₹10,000',
  '₹10,000 - ₹20,000',
  '₹20,000 - ₹50,000',
  '₹50,000 - ₹1,00,000',
  '₹1,00,000+',
];

const NEXT_STEPS = [
  {
    num: '01',
    title: 'Scope Review',
    desc: 'An engineer reviews your brief within 2 business hours.',
  },
  {
    num: '02',
    title: '15-Min Discovery',
    desc: 'Quick call or WhatsApp chat to clarify features & goals.',
  },
  {
    num: '03',
    title: 'Fixed Quote',
    desc: 'Clear milestone pricing and realistic delivery dates.',
  },
];

function ContactContent() {
  const searchParams = useSearchParams();
  const preSelectedService = searchParams ? searchParams.get('service') || '' : '';
  const preSelectedPackage = searchParams ? searchParams.get('package') || '' : '';
  const preSelectedIndustry = searchParams ? searchParams.get('industry') || '' : '';
  const preSelectedModel = searchParams ? searchParams.get('model') || '' : '';

  const initialService = preSelectedService || preSelectedPackage || 'Website Development';
  const initialMessage = preSelectedPackage
    ? `Enquiring for the ${preSelectedPackage} package.`
    : preSelectedIndustry
      ? `Looking for a custom digital solution for the ${preSelectedIndustry} sector.`
      : preSelectedModel
        ? `Interested in discussing the ${preSelectedModel.replace(/-/g, ' ')} engagement model.`
        : '';

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    businessName: '',
    requiredService: initialService,
    budget: '₹10,000 - ₹20,000',
    message: initialMessage,
  });

  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const serviceOptions = QUICK_SERVICES.includes(formData.requiredService)
    ? QUICK_SERVICES
    : [formData.requiredService, ...QUICK_SERVICES];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText('info@togethertechgroups.in');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const buildWhatsAppUrl = () => {
    const waText = `Hi Together Tech, my name is ${formData.name || 'a client'}. I am enquiring about ${formData.requiredService} (Budget: ${formData.budget}). ${formData.message}`;
    return `https://wa.me/918608193695?text=${encodeURIComponent(waText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.mobile.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('ERROR');
      setErrorMessage('Please fill in all required fields (Name, Mobile, Email, Message).');
      return;
    }

    setStatus('LOADING');
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errorData.error || 'Failed to submit enquiry. Please try again.');
      }

      setStatus('SUCCESS');

      setTimeout(() => {
        window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
      }, 1400);
    } catch (err: unknown) {
      setStatus('ERROR');
      setErrorMessage(
        err instanceof Error ? err.message : 'An error occurred during submission.'
      );
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      {/* ====================================================================
          HERO — PANORAMIC TWILIGHT ROBOT BANNER
         ==================================================================== */}
      <section className="relative bg-[#021B54] text-white overflow-hidden">
        <div className="relative w-full min-h-[380px] sm:min-h-[410px] lg:min-h-[440px] xl:min-h-[470px] flex items-center">
          <img
            src="/images/contact-hero-robot.jpg"
            alt="Contact Together Tech — Friendly AI Assistant on Laptop"
            className="absolute inset-0 w-full h-full object-cover object-[20%_55%] sm:object-[25%_55%] lg:object-center select-none pointer-events-none"
          />

          {/* Balanced Twilight Scrim — keeps left robot & right sunrise crystal clear while giving center text crisp contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#011647]/65 via-[#02216B]/35 to-[#02184C]/55 lg:bg-[radial-gradient(ellipse_at_54%_52%,rgba(1,22,71,0.68)_0%,rgba(2,28,88,0.32)_52%,rgba(2,24,76,0.12)_100%)] pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-24 pb-10 sm:pt-28 sm:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl mx-auto lg:pl-16 text-center space-y-4"
            >
              <div className="inline-flex items-center justify-center gap-3">
                <span className="h-[2px] w-8 bg-[#38BDF8] rounded-full" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-blue-100/95 font-outfit">
                  Start a Conversation
                </span>
                <span className="h-[2px] w-8 bg-[#38BDF8] rounded-full" aria-hidden="true" />
              </div>

              <h1 className="font-neogen text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-black text-white tracking-[-0.025em] leading-[1.08] sm:whitespace-nowrap drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
                Contact Together Tech.
              </h1>

              <p className="text-sm sm:text-base text-blue-50/95 font-outfit leading-relaxed max-w-lg mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                Share your project idea or software requirement — our Chennai engineering team replies within 2 hours with a clear plan and fixed quote.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-blue-100/90 font-outfit">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  2-Hour Response
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  Free Strategy Call
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  Chennai &amp; Pan-India
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          MAIN CONTACT STUDIO — DIRECT CHANNELS + SMART ENQUIRY FORM
         ==================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN (5 cols): Direct Studio Coordinates & Fast Channels */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Dark Executive Contact Card */}
            <div className="relative rounded-3xl bg-[#090D16] text-white p-7 sm:p-8 overflow-hidden shadow-xl border border-white/[0.08]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(21,64,183,0.35),transparent_70%)]"
              />

              <div className="relative z-10 space-y-7">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-[2.5px] w-7 bg-[#F66818] rounded-full" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 font-outfit">
                      Direct Channels
                    </span>
                  </div>
                  <h2 className="font-neogen text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Talk Directly With Our Team.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 font-outfit leading-relaxed">
                    No call centers or ticket queues — speak straight with the engineers building your project.
                  </p>
                </div>

                {/* Contact Rows */}
                <div className="space-y-4 pt-2 border-t border-white/10">
                  {/* Phones */}
                  <div className="flex items-start gap-4 pt-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#1540B7]/25 border border-[#1540B7]/40 flex items-center justify-center text-blue-300 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 font-outfit">
                        Call / Hotline
                      </span>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-white font-outfit">
                        <a href="tel:+918608193695" className="hover:text-[#00C261] transition-colors">
                          +91 8608193695
                        </a>
                        <span className="text-slate-600">/</span>
                        <a href="tel:+919047549682" className="hover:text-[#00C261] transition-colors">
                          +91 9047549682
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email with Copy */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#F66818]/20 border border-[#F66818]/35 flex items-center justify-center text-[#FF8A47] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 font-outfit">
                        Email
                      </span>
                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href="mailto:info@togethertechgroups.in"
                          className="text-sm font-bold text-white hover:text-[#FF8A47] font-outfit transition-colors break-all"
                        >
                          info@togethertechgroups.in
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-semibold text-slate-200 font-outfit transition-colors"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3 h-3 text-[#00C261]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Office Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#00C261]/20 border border-[#00C261]/35 flex items-center justify-center text-[#00E07A] shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 font-outfit">
                        Working Hours
                      </span>
                      <p className="text-sm font-semibold text-white font-outfit">
                        Mon – Sat · 9:30 AM – 7:00 PM IST
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary Instant Action Buttons */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="https://wa.me/918608193695?text=Hi%20Together%20Tech%20Groups,%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-5 rounded-full bg-[#00C261] hover:bg-[#00A853] text-white font-bold text-xs sm:text-sm font-outfit flex items-center justify-center gap-2 shadow-lg shadow-[#00C261]/20 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                  <a
                    href="tel:+918608193695"
                    className="py-3.5 px-5 rounded-full bg-white hover:bg-[#1540B7] text-slate-950 hover:text-white font-bold text-xs sm:text-sm font-outfit flex items-center justify-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Chennai Office Location Card */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#1540B7]/10 flex items-center justify-center text-[#1540B7] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 font-outfit">
                    Chennai Studio
                  </span>
                  <h3 className="font-neogen text-lg font-black text-slate-950">
                    Saidapet, Chennai
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                    VOC Street, Abith Colony, Industrial Area, Saidapet, Chennai, Tamil Nadu
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-xs font-semibold text-slate-500 font-outfit">
                  26+ Projects · 20+ Happy Clients
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=VOC+Street+Abith+Colony+Industrial+Area+Saidapet+Chennai+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1540B7] hover:text-[#F66818] font-outfit transition-colors shrink-0"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Smart Interactive Project Enquiry Studio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-7 sm:p-10 space-y-8">
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-[2.5px] w-8 bg-[#1540B7] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1540B7] font-outfit">
                    Project Brief
                  </span>
                </div>
                <h2 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Tell Us What You Want to Build
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-outfit leading-relaxed">
                  Fill in the brief below — it saves directly to our project desk and opens WhatsApp for instant confirmation.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Interactive Service Chips */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-[0.14em] font-outfit">
                    1. Select Required Service *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((svc) => {
                      const active = formData.requiredService === svc;
                      return (
                        <button
                          key={svc}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, requiredService: svc }))
                          }
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-outfit border transition-all duration-200 ${
                            active
                              ? 'bg-[#1540B7] text-white border-[#1540B7] shadow-sm shadow-[#1540B7]/25'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1540B7]/50 hover:bg-white'
                          }`}
                        >
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Budget Tier Selector */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-[0.14em] font-outfit">
                    2. Estimated Budget *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_TIERS.map((tier) => {
                      const active = formData.budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFormData((prev) => ({ ...prev, budget: tier }))}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-outfit border transition-all duration-200 ${
                            active
                              ? 'bg-slate-950 text-white border-slate-950 shadow-sm'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-white'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Personal & Business Contact Inputs */}
                <div className="space-y-5 pt-2 border-t border-slate-100">
                  <span className="block text-xs font-bold text-slate-800 uppercase tracking-[0.14em] font-outfit">
                    3. Your Contact Details
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 font-outfit"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm font-outfit bg-slate-50/60 focus:bg-white focus:border-[#1540B7] focus:ring-2 focus:ring-[#1540B7]/20 outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-mobile"
                        className="block text-xs font-semibold text-slate-700 font-outfit"
                      >
                        Mobile / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-mobile"
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm font-outfit bg-slate-50/60 focus:bg-white focus:border-[#1540B7] focus:ring-2 focus:ring-[#1540B7]/20 outline-none transition-all"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 font-outfit"
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm font-outfit bg-slate-50/60 focus:bg-white focus:border-[#1540B7] focus:ring-2 focus:ring-[#1540B7]/20 outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-semibold text-slate-700 font-outfit"
                      >
                        Business / Brand Name{' '}
                        <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="contact-business"
                          type="text"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleChange}
                          placeholder="e.g. Apex Industries"
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm font-outfit bg-slate-50/60 focus:bg-white focus:border-[#1540B7] focus:ring-2 focus:ring-[#1540B7]/20 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 font-outfit"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Briefly describe your goals, timeline, features needed (e.g. pages, billing, mobile app, SEO)..."
                      className="w-full p-4 border border-slate-200 rounded-xl text-slate-900 font-medium text-sm font-outfit bg-slate-50/60 focus:bg-white focus:border-[#1540B7] focus:ring-2 focus:ring-[#1540B7]/20 outline-none transition-all resize-y"
                      required
                    />
                  </div>
                </div>

                {/* Status Banners */}
                {status === 'SUCCESS' && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-900">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00C261] shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm font-outfit">
                        <span className="font-bold block">Enquiry saved successfully!</span>
                        <span className="text-emerald-700">
                          Opening WhatsApp to confirm with our team…
                        </span>
                      </div>
                    </div>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#00C261] text-white text-xs font-bold font-outfit shrink-0"
                    >
                      <span>Open WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                {status === 'ERROR' && (
                  <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800 text-xs sm:text-sm font-semibold font-outfit">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'LOADING'}
                    className="group w-full sm:w-auto px-8 py-4 rounded-full bg-[#1540B7] hover:bg-[#0D2E89] disabled:opacity-60 text-white font-bold transition-all duration-300 shadow-lg shadow-[#1540B7]/25 text-sm font-outfit flex items-center justify-center gap-2.5"
                  >
                    {status === 'LOADING' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Saving Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit &amp; Open WhatsApp</span>
                        <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>

                  <Link
                    href="/packages"
                    className="text-xs font-semibold text-slate-500 hover:text-[#1540B7] font-outfit text-center sm:text-right transition-colors"
                  >
                    Want to compare prices first? View Packages →
                  </Link>
                </div>
              </form>
            </div>

            {/* Compact "What Happens Next" 3-Step Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {NEXT_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-1.5"
                >
                  <span className="text-[11px] font-extrabold tabular-nums text-[#1540B7] font-outfit">
                    STEP {step.num}
                  </span>
                  <h3 className="font-neogen text-base font-black text-slate-950">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-outfit leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-[#1540B7] font-outfit font-bold text-sm">
          Loading Contact Studio...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
