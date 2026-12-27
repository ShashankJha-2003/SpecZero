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
      className="py-18 lg:py-24"
    >
      <div className="container-ironspec">
        <Reveal variant="scale-in">
          <div className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] border-brand-violet-border/60 shadow-[var(--shadow-modal)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-white/10 bg-gradient-to-br from-[#1b2c68]/55 via-[#25175c]/55 to-transparent p-8 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-14">
                <h2
                  id="newsletter-heading"
                  className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
                >
                  Get Restock Alerts
                </h2>
                <p className="text-body-lead mt-4 max-w-2xl font-normal text-ink-secondary">
                  Leave your email and we will let you know when fresh ThinkPads, workstations,
                  monitors, or GPUs come in.
                </p>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-14">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-3.5 sm:flex-row sm:items-start"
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
                    className="sm:shrink-0"
                  >
                    Subscribe
                  </Button>
                </form>

                {statusMessage ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-success-border bg-status-success-bg px-4 py-3 text-sm font-medium text-status-success"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-ink-muted">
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
