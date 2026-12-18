import { useState, useEffect, useId } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { SITE } from '../data/site';
import { trackLead } from '../lib/analytics';

interface InquiryFormProps {
  defaultService?: string;
  defaultRequirements?: string;
  onDone?: () => void;
  compact?: boolean;
}

const serviceGroups: { label: string; items: string[] }[] = [
  {
    label: 'Digital Marketing',
    items: [
      'Social Media Marketing',
      'Google Business & Local SEO',
      'Influencer Marketing',
      'E-commerce Management',
      'Email & SMS Marketing',
    ],
  },
  {
    label: 'Branding, Creative & Traditional',
    items: [
      'Branding & Public Relations',
      'Graphic Design & Creative',
      'Podcast Production',
      'Outdoor Advertising',
      'Event Management & Activations',
    ],
  },
  {
    label: 'AI & Custom Software',
    items: [
      'WhatsApp Automation & AI',
      'Web & App Development',
      'Website Chatbots & AI',
      'Custom Internal Software',
    ],
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function InquiryForm({
  defaultService = '',
  defaultRequirements = '',
  onDone,
  compact = false,
}: InquiryFormProps) {
  const uid = useId();
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    companyName: '',
    service: '',
    requirements: '',
    // Honeypot — bots fill this, humans never see it
    website: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // When opened with a service or brief pre-selected, fill them in
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      ...(defaultService ? { service: defaultService } : {}),
      ...(defaultRequirements ? { requirements: defaultRequirements } : {}),
    }));
  }, [defaultService, defaultRequirements]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (errorMessage) {
      setErrorMessage('');
      if (status === 'error') setStatus('idle');
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateClientSide = (): string | null => {
    if (formData.fullName.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    const digits = formData.contactNumber.replace(/\D/g, '');
    if (digits.length < 7 || formData.contactNumber.trim().length > 20) {
      return 'Please enter a valid contact number (e.g., +91 98765 43210).';
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!formData.service.trim()) {
      return 'Please choose the service you are interested in.';
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateClientSide();
    if (validationError) {
      setErrorMessage(validationError);
      setStatus('error');
      return;
    }

    setErrorMessage('');
    setStatus('submitting');
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        trackLead(formData.service);
        setStatus('success');
        setFormData({
          fullName: '',
          contactNumber: '',
          email: '',
          companyName: '',
          service: '',
          requirements: '',
          website: '',
        });
      } else {
        const body = await response.json().catch(() => null);
        const firstIssue = body?.issues?.[0];
        if (firstIssue?.path?.[0]) {
          const fieldLabels: Record<string, string> = {
            fullName: 'Full Name',
            contactNumber: 'Contact Number',
            email: 'Email Address',
            service: 'Service',
            requirements: 'Project Goals & Brief',
          };
          const field = fieldLabels[String(firstIssue.path[0])] ?? 'form';
          setErrorMessage(`Please check your ${field} and try again.`);
        } else {
          setErrorMessage(body?.message || 'Unable to send inquiry right now. Please try again or reach us on WhatsApp.');
        }
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network issue — please check your connection or message us directly on WhatsApp.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[360px] text-center py-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-5"
        >
          <CheckCircle2 className="text-navy-deep" size={34} />
        </motion.div>
        <h3 className="font-serif text-3xl text-navy-deep mb-3">Inquiry Received.</h3>
        <p className="text-slate-500 text-sm max-w-md mb-7 leading-relaxed font-light">
          Thank you for reaching out. Our team will review your brief and get back to you within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xs sm:max-w-none">
          <a
            href={SITE.whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-5 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-widest hover:brightness-105 transition-all"
          >
            <WhatsAppIcon size={15} /> Urgent? Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              if (onDone) onDone();
              else setStatus('idle');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center bg-navy-deep text-white px-6 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-widest hover:bg-navy-mid transition-colors cursor-pointer"
          >
            {onDone ? 'Done' : 'Send Another'}
          </button>
        </div>
        {onDone && (
          <p className="sm:hidden text-[0.65rem] text-slate-400 mt-5">Swipe down or tap Done to close</p>
        )}
      </div>
    );
  }

  const inputClass = compact
    ? 'w-full bg-slate-50 border border-slate-200 rounded-sm px-3.5 py-2.5 text-base sm:text-sm text-navy-deep placeholder:text-slate-400 focus:outline-none focus:border-navy-deep focus:bg-white transition-colors'
    : 'w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3.5 text-base sm:text-sm text-navy-deep placeholder:text-slate-400 focus:outline-none focus:border-navy-deep focus:bg-white transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3.5' : 'space-y-6'}>
      <div className={compact ? 'mb-3.5 pr-8' : 'mb-8 pr-8'}>
        <h3 className={compact ? 'font-serif text-2xl text-navy-deep mb-1' : 'font-serif text-2xl md:text-3xl text-navy-deep mb-2'}>
          Project Details
        </h3>
        <p className="text-slate-500 text-xs sm:text-sm">Share a few details below and we’ll come prepared to your call.</p>
      </div>

      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-6'}>
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-fullName`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Full Name *</label>
          <input
            required
            type="text"
            id={`${uid}-fullName`}
            name="fullName"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your Full Name"
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-contactNumber`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Contact Number *</label>
          <input
            required
            type="tel"
            inputMode="tel"
            id={`${uid}-contactNumber`}
            name="contactNumber"
            autoComplete="tel"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputClass}
          />
        </div>
      </div>

      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-6'}>
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-email`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Email Address *</label>
          <input
            required
            type="email"
            inputMode="email"
            id={`${uid}-email`}
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-companyName`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Company Name</label>
          <input
            type="text"
            id={`${uid}-companyName`}
            name="companyName"
            autoComplete="organization"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Your Brand Name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-service`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Service Interested In *</label>
        <div className="relative">
          <select
            required
            id={`${uid}-service`}
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={`${inputClass} appearance-none pr-10 cursor-pointer`}
          >
            <option value="" disabled>Select a service</option>
            {serviceGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </optgroup>
            ))}
            <option value="Other">Other / Full-Service Package</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-3.5 pointer-events-none text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-requirements`} className="text-[0.68rem] font-bold text-navy-deep uppercase tracking-widest">Project Goals &amp; Brief</label>
        <textarea
          id={`${uid}-requirements`}
          name="requirements"
          value={formData.requirements}
          onChange={handleChange}
          rows={compact ? 2 : 4}
          placeholder="Tell us about your brand, goals, and timeline..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Honeypot — hidden from humans, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          type="text"
          id={`${uid}-website`}
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === 'error' && errorMessage && (
        <p role="alert" className="text-red-600 text-xs bg-red-50 px-3.5 py-2.5 rounded-sm border border-red-200">
          {errorMessage}
        </p>
      )}

      <div className={compact ? 'pt-1.5' : 'pt-4'}>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`w-full inline-flex items-center justify-center gap-3 bg-navy-deep text-white px-10 ${compact ? 'py-3' : 'py-4'} rounded-sm text-xs font-semibold uppercase tracking-[0.16em] hover:bg-navy-mid transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Sending...
            </>
          ) : (
            <>
              Submit Inquiry <Send size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
