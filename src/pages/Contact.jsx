import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Send,
  AlertCircle,
  Warehouse,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Button, ConfettiButton } from '@/components/buttons';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/card';
import { Checkbox, FormField, Input, Textarea } from '@/components/ui/form-controls';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/sonner';
import { COMPANY, GLOBAL_OFFICES } from '@/data/company';

const GLOBAL_COUNTRY_OPTIONS = [
  'India',
  'Mexico',
  'Ecuador',
  'Dominican Republic',
  'Singapore',
  'Philippines',
  'Guatemala',
  'Bolivia',
  'Colombia',
  'Peru',
  'Chile',
  'Paraguay',
  'Cuba',
  'Trinidad & Tobago',
  'Brazil',
  'Kenya',
  'Uganda',
  'Tanzania',
  'Ghana',
  'Ivory Coast',
  'United Arab Emirates',
  'Iraq',
  'Vietnam',
  'Sri Lanka',
  'Nepal',
  'Bhutan',
  'Uzbekistan',
  'Kyrgyzstan',
  'Tajikistan',
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'Other',
];

const INQUIRY_TYPES = [
  { value: 'distributor', label: 'International Distributor Partnership' },
  { value: 'dossier', label: 'Product Dossier / Quotation Request' },
  { value: 'tender', label: 'Hospital, NGO & Institutional Tender' },
  { value: 'manufacturing', label: 'Manufacturing Collaboration' },
  { value: 'regulatory', label: 'Regulatory & Quality Assurance' },
  { value: 'careers', label: 'Careers & Talent' },
  { value: 'general', label: 'General Corporate Inquiry' },
];

export function Contact() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const confirmationRef = useRef(null);
  const [form, setForm] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    country: 'India',
    inquiryType: searchParams.get('inquiry') || 'distributor',
    productInterest: searchParams.get('product') || '',
    message: searchParams.get('product')
      ? `Requesting product dossier, regulatory availability, and commercial quotation for: ${searchParams.get('product')}.`
      : '',
    consent: false,
  });

  useEffect(() => {
    const product = searchParams.get('product');
    const inquiry = searchParams.get('inquiry');
    if (product || inquiry) {
      setForm((prev) => ({
        ...prev,
        inquiryType: inquiry || prev.inquiryType,
        productInterest: product || prev.productInterest,
        message: product
          ? `Requesting product dossier, regulatory availability, and commercial quotation for: ${product}.`
          : prev.message,
      }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.organization.trim()) nextErrors.organization = 'Please enter your company or organization.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid business email address (e.g., you@company.com).';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief summary of your inquiry (at least 12 characters).';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm that Caritas Healthcare may respond to your inquiry.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success('Inquiry validated', {
      description: `Prepared for routing from ${form.country} (${form.organization}).`,
    });
    setTimeout(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact & Offices"
        title="Connect with our global business teams."
        description="A streamlined B2B inquiry experience covering all Caritas Healthcare markets—no mandatory file uploads or unnecessary personal fields required."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-[var(--color-surface)] py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Streamlined B2B Form */}
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-10 lg:col-span-7">
              {submitted ? (
                <div ref={confirmationRef} className="py-10 text-center" role="status" aria-live="polite">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[var(--radius-circle)] bg-[var(--color-success-soft)] text-[var(--color-success)]">
                    <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[var(--color-primary)]">
                    Inquiry validated and ready for routing
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    Thank you, <strong>{form.fullName}</strong>. This frontend redesign validates
                    inquiries client-side—to send live correspondence directly to Caritas Healthcare,
                    email{' '}
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-semibold text-[var(--color-accent)] underline"
                    >
                      {COMPANY.email}
                    </a>
                    .
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <ConfettiButton
                      label="Send Demo Confirmation"
                      successLabel="Demo Dispatched"
                      loadingSteps={['Packaging Brief…', 'Verifying Market…', 'Finalizing…']}
                    />
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setForm((prev) => ({ ...prev, message: '', productInterest: '', consent: false }));
                      }}
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7 border-b border-[var(--color-border)] pb-5">
                    <h2 className="font-display text-2xl font-bold text-[var(--color-primary)]">
                      Business & Partnership Inquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                      Complete the fields below and our Ahmedabad HQ or nearest subsidiary team will route your request.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="contact-fullName" label="Full Name" required error={errors.fullName}>
                      <Input
                        id="contact-fullName"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-contact-fullName' : undefined}
                        className="field-control"
                      />
                    </FormField>

                    <FormField
                      id="contact-organization"
                      label="Organization / Company"
                      required
                      error={errors.organization}
                    >
                      <Input
                        id="contact-organization"
                        required
                        autoComplete="organization"
                        value={form.organization}
                        onChange={handleChange('organization')}
                        aria-invalid={Boolean(errors.organization)}
                        aria-describedby={errors.organization ? 'error-contact-organization' : undefined}
                        className="field-control"
                      />
                    </FormField>

                    <FormField
                      id="contact-email"
                      label="Business Email"
                      required
                      error={errors.email}
                    >
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-contact-email' : undefined}
                        className="field-control"
                      />
                    </FormField>

                    <FormField id="contact-phone" label="Phone Number (Optional)">
                      <Input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91-79-..."
                        value={form.phone}
                        onChange={handleChange('phone')}
                      />
                    </FormField>

                    <FormField id="contact-country" label="Country / Market">
                      <Select
                        value={form.country}
                        onValueChange={(val) => setForm((prev) => ({ ...prev, country: val }))}
                      >
                        <SelectTrigger id="contact-country">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {GLOBAL_COUNTRY_OPTIONS.map((c) => (
                            <SelectItem key={c} value={c}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField id="contact-inquiryType" label="Inquiry Classification">
                      <Select
                        value={form.inquiryType}
                        onValueChange={(val) => setForm((prev) => ({ ...prev, inquiryType: val }))}
                      >
                        <SelectTrigger id="contact-inquiryType">
                          <SelectValue placeholder="Select classification" />
                        </SelectTrigger>
                        <SelectContent>
                          {INQUIRY_TYPES.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                              {t.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField
                      id="contact-productInterest"
                      label="Product / Therapeutic Area Reference (Optional)"
                      className="sm:col-span-2"
                    >
                      <Input
                        id="contact-productInterest"
                        placeholder="e.g., Meropenem for Injection USP, Cardiology portfolio…"
                        value={form.productInterest}
                        onChange={handleChange('productInterest')}
                      />
                    </FormField>

                    <FormField
                      id="contact-message"
                      label="Inquiry Details"
                      required
                      error={errors.message}
                      className="sm:col-span-2"
                    >
                      <Textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={handleChange('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-contact-message' : undefined}
                        placeholder="Share your target territory, estimated volumes, regulatory questions, or partnership goals."
                        className="field-control"
                      />
                    </FormField>

                    <div className="sm:col-span-2">
                      <div className="flex items-start gap-2.5">
                        <Checkbox
                          id="contact-consent"
                          checked={form.consent}
                          onCheckedChange={(checked) => {
                            setForm((prev) => ({ ...prev, consent: checked === true }));
                            if (errors.consent) {
                              setErrors((prev) => {
                                const copy = { ...prev };
                                delete copy.consent;
                                return copy;
                              });
                            }
                          }}
                          className="mt-0.5"
                        />
                        <label
                          htmlFor="contact-consent"
                          className="text-xs leading-relaxed text-[var(--color-text-secondary)] cursor-pointer"
                        >
                          I confirm that the information provided is accurate and consent to Caritas Healthcare reviewing this business inquiry.
                        </label>
                      </div>
                      {errors.consent && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]">
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          {errors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
                    <span className="text-xs text-[var(--color-text-muted)]">
                      Client-side validated demo · No document upload forced
                    </span>
                    <Button type="submit" variant="primary" size="lg">
                      Submit Inquiry
                      <Send aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct HQ & Contacts Sidebar */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius-xl)] bg-[var(--color-primary)] p-7 text-white shadow-[var(--shadow-md)]">
                <Badge variant="gold">Global Headquarters</Badge>
                <h2 className="mt-4 font-display text-2xl font-bold text-white">{COMPANY.name}</h2>
                <address className="mt-5 space-y-4 text-sm not-italic text-white/80">
                  <div className="flex items-start gap-3">
                    <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                    <a
                      href={COMPANY.hqMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leading-relaxed hover:text-white"
                    >
                      {COMPANY.hqAddress}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                    <a href={COMPANY.phoneHref} className="tabular-nums hover:text-white">
                      {COMPANY.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                    <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                      {COMPANY.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                    <a href={`mailto:${COMPANY.careersEmail}`} className="hover:text-white">
                      {COMPANY.careersEmail} (Careers)
                    </a>
                  </div>
                </address>
              </div>

              <Card className="rounded-[var(--radius-xl)] p-6">
                <h3 className="font-display text-base font-bold text-[var(--color-primary)]">
                  Verified Regional Subsidiaries
                </h3>
                <ul className="mt-4 divide-y divide-[var(--color-border)]">
                  {GLOBAL_OFFICES.slice(1).map((office) => (
                    <li key={office.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--color-primary)]">
                          {office.country}
                        </span>
                        {office.hasWarehouse && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                            <Warehouse aria-hidden="true" className="h-3 w-3" />
                            Warehouse
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-[var(--color-text-secondary)]">
                        {office.entity}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
                        {office.phone && (
                          <a href={office.phoneHref} className="tabular-nums hover:text-[var(--color-primary)]">
                            {office.phone}
                          </a>
                        )}
                        {office.email && (
                          <a href={office.emailHref} className="hover:text-[var(--color-primary)]">
                            {office.email}
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
