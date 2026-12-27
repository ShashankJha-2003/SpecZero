import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  KeyRound,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { authService } from '@/services/authService';
import { isValidEmail } from '@/utils/authValidation';
import { AuthShell } from '@/components/auth/AuthShell';
import { EmailInput } from '@/components/forms/EmailInput';
import { Button } from '@/components/common/Button';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    document.title = 'Forgot Password | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFieldError('');
    setSubmitError('');

    if (!email.trim()) {
      setFieldError('Please enter your registered email address.');
      return;
    }
    if (!isValidEmail(email)) {
      setFieldError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await authService.requestPasswordReset(email);
      setResult(response);
    } catch (err) {
      setSubmitError(err?.message || 'Unable to process password reset request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Password Recovery"
      title="Forgot Your"
      highlight="Password?"
      description="Enter your registered email address to request a time-limited, single-use password reset token."
      isMock={authService.isMockMode}
    >
      {result ? (
        <div className="space-y-6">
          <div
            role="status"
            className="rounded-[var(--radius-card)] border border-status-success-border bg-status-success-bg/70 p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-status-success"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Reset Request Processed
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-100">
                  {result.message}
                </p>
              </div>
            </div>
          </div>

          {result.isMock ? (
            <div className="rounded-[var(--radius-card)] border border-brand-cobalt-border/60 bg-brand-cobalt-soft/60 p-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Demo Mode Reset Link</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                Email delivery is disabled in demo mode. Use the temporary link below to preview
                the password reset step.
              </p>

              {result.devPreviewToken ? (
                <Link
                  to={`${ROUTES.RESET_PASSWORD}?token=${encodeURIComponent(result.devPreviewToken)}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] px-5 font-sans text-sm font-bold text-[#08090b] shadow-[0_6px_18px_-6px_rgba(255,255,255,0.28)] transition-all hover:brightness-105"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Open Demo Reset Link</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <p className="text-xs text-ink-muted">
                  No demo account matches that email (try{' '}
                  <span className="font-mono text-brand-cyan">demo@speczero.in</span>).
                </p>
              )}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
            <button
              type="button"
              onClick={() => setResult(null)}
              className="text-sm font-semibold text-ink-secondary hover:text-white cursor-pointer"
            >
              Try another email
            </button>
            <Link
              to={ROUTES.LOGIN}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Sign In</span>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {submitError ? (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-rose-100"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-status-error"
                aria-hidden="true"
              />
              <span>{submitError}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <EmailInput
              label="Registered Email Address"
              placeholder="demo@speczero.in"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldError) setFieldError('');
              }}
              error={fieldError}
              disabled={submitting}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              magnetic
              fullWidth
              loading={submitting}
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Request Password Reset
            </Button>
          </form>

          <p className="mt-7 border-t border-white/12 pt-5 text-center text-sm text-ink-secondary">
            Remembered your password?{' '}
            <Link
              to={ROUTES.LOGIN}
              className="font-semibold text-brand-cyan transition-colors hover:text-white hover:underline"
            >
              Back to Sign In
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
