import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  isValidNewsletterEmail,
  newsletterService,
} from '@/services/newsletterService';
import { EmailInput } from '@/components/forms/EmailInput';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setStatusMessage('');

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!isValidNewsletterEmail(trimmed)) {
      setError('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setSubmitting(true);
    try {
      const result = await newsletterService.subscribe(trimmed);
      setStatusMessage(result.message);
      setEmail('');
    } catch (err) {
      setError(err?.message || 'Unable to process your request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="py-16 lg:py-20"
    >
      <div className="container-ironspec">
        <Reveal variant="scale-in">
          <div className="relative overflow-hidden rounded-[var(--radius-card-lg)] border border-[#303744]/90 bg-[#0d1017]/95 shadow-[var(--shadow-modal)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3984ff]/45 to-transparent"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-[#303744]/75 bg-gradient-to-br from-[#191d26]/80 via-[#10131a]/65 to-transparent p-7 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-12">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#20c5e8]">
                  Inventory Notifications
                </p>
                <h2
                  id="newsletter-heading"
                  className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#f5f6fa] sm:text-3xl lg:text-[36px] lg:leading-[1.14]"
                >
                  Get Restock Alerts
                </h2>
                <p className="mt-3 max-w-xl font-sans text-[15px] leading-relaxed font-normal text-[#b8c0cc] sm:text-[16px]">
                  Leave your email and we will let you know when fresh ThinkPads, workstations,
                  monitors, or GPUs come in.
                </p>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row sm:items-start"
                >
                  <div className="flex-1">
                    <EmailInput
                      label=""
                      aria-label="Email address for restock alerts"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError('');
                        if (statusMessage) setStatusMessage('');
                      }}
                      error={error}
                      disabled={submitting}
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    magnetic
                    loading={submitting}
                    className="h-11.5 px-6 sm:shrink-0"
                  >
                    Subscribe
                  </Button>
                </form>

                {statusMessage ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3.5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-success-border bg-status-success-bg px-4 py-3 text-sm font-medium text-status-success"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                ) : (
                  <p className="mt-3.5 font-sans text-[13px] text-[#929baa]">
                    No spam — only occasional stock updates. Unsubscribe anytime.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
