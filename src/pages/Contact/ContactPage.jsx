import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MessageSquare, Send } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import apiClient from '@/services/apiClient';
import { isValidEmail, isValidPhone } from '@/utils/authValidation';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { TextInput } from '@/components/forms/TextInput';
import { EmailInput } from '@/components/forms/EmailInput';
import { SelectDropdown } from '@/components/forms/SelectDropdown';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

const TOPIC_OPTIONS = [
  { value: 'compatibility', label: 'RAM / SSD / GPU Compatibility Check' },
  { value: 'product_condition', label: 'Unit Condition & Spec Question' },
  { value: 'bulk_office', label: 'Bulk Office / Studio Enquiry' },
  { value: 'order_support', label: 'Existing Order Assistance' },
  { value: 'general', label: 'General Question' },
];

export function ContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: 'compatibility',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const submitLockRef = useRef(false);

  useEffect(() => {
    document.title = 'Contact & Enquiries | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your name.';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !isValidPhone(form.phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (or leave blank).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please describe what hardware or question you need help with (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLockRef.current || submitting) return;
    setSubmitError('');
    setConfirmation('');
    if (!validate()) return;

    submitLockRef.current = true;
    setSubmitting(true);

    try {
      if (USE_MOCK_API) {
        setConfirmation(
          'Your enquiry passed validation. Live CRM lead submission (POST /api/v1/leads) will activate once the backend API is connected.'
        );
      } else {
        await apiClient.post('/leads', {
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          inquiryType: form.topic,
          message: form.message.trim(),
          source: 'customer_website_contact',
        });
        setConfirmation('Your enquiry has been sent. Our team will follow up by email.');
      }

      setForm({
        fullName: '',
        email: '',
        phone: '',
        topic: 'compatibility',
        message: '',
      });
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit your enquiry right now. Please try again.');
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-x-clip pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Contact & Enquiries' },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal variant="slide-left" className="space-y-6 lg:col-span-5">
            <div className="glass-card rounded-[var(--radius-card-lg)] p-7 sm:p-8">
              <h1 className="text-section-heading font-extrabold text-white">
                Talk to <span className="text-gradient-sport">SpecZero</span>
              </h1>
              <p className="text-body-copy mt-3 text-ink-secondary">
                Not sure whether a DDR4 module fits your laptop, which GPU clears your power
                supply, or need multiple ThinkPads for a team? Send us your question.
              </p>

              <ul className="mt-7 space-y-4 border-t border-white/12 pt-6 text-sm text-ink-secondary">
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>Support hours: Monday – Saturday</span>
                </li>
                <li className="flex items-start gap-3">
                  <MessageSquare
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-cobalt-light"
                    aria-hidden="true"
                  />
                  <span>Pre-purchase spec verification, condition photos &amp; upgrade advice</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-cobalt-light" aria-hidden="true" />
                  <span>Direct store email &amp; phone details publish here at store launch</span>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal variant="slide-right" className="lg:col-span-7">
            <section
              aria-labelledby="contact-form-heading"
              className="glass-card rounded-[var(--radius-card-lg)] p-7 sm:p-9"
            >
              <h2
                id="contact-form-heading"
                className="font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
              >
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Share the model number or SKU you are looking at for the fastest answer.
              </p>

              {submitError ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-error" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              ) : null}

              {confirmation ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-success-border bg-status-success-bg px-4 py-3.5 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-status-success" aria-hidden="true" />
                  <span>{confirmation}</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <TextInput
                    label="Full Name"
                    placeholder="Your name"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    error={errors.fullName}
                    disabled={submitting}
                  />
                  <EmailInput
                    label="Email Address"
                    placeholder="you@example.com"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    error={errors.email}
                    disabled={submitting}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <TextInput
                    label="Phone Number (Optional)"
                    type="tel"
                    placeholder="98765 43210"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    error={errors.phone}
                    disabled={submitting}
                  />
                  <SelectDropdown
                    label="Enquiry Topic"
                    value={form.topic}
                    onChange={(e) => updateField('topic', e.target.value)}
                    options={TOPIC_OPTIONS}
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-ink-secondary"
                  >
                    Message <span className="text-status-error">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    disabled={submitting}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us the laptop/component model, your software workload, or quantity needed..."
                    className="mt-1.5 w-full rounded-[var(--radius-control)] border border-white/15 bg-white/[0.06] px-4 py-3 text-[15px] text-white placeholder:text-ink-muted transition-all focus:border-brand-cobalt focus:bg-[#0b1328]/95 focus:outline-none focus:ring-2 focus:ring-brand-cobalt/30"
                  />
                  {errors.message ? (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-status-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  magnetic
                  loading={submitting}
                  rightIcon={<Send className="h-4.5 w-4.5" />}
                >
                  Submit Enquiry
                </Button>
              </form>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
