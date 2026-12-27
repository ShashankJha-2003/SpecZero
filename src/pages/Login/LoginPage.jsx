import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Info, Sparkles } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { MOCK_DEMO_ACCOUNT } from '@/services/authService';
import { isValidEmail } from '@/utils/authValidation';
import { AuthShell } from '@/components/auth/AuthShell';
import { EmailInput } from '@/components/forms/EmailInput';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { Checkbox } from '@/components/forms/Checkbox';
import { Button } from '@/components/common/Button';
import { notify } from '@/components/feedback/toast';

export function LoginPage() {
  const { login, isMockAuth, clearExpiredNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectFrom = location.state?.from;
  const expiredFlag = Boolean(location.state?.expired);

  useEffect(() => {
    document.title = 'Sign In | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  const validate = () => {
    const errors = {};
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Please enter your password.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { customer } = await login({ email, password, rememberMe });
      clearExpiredNotice();
      notify.success(`Welcome back, ${customer.fullName || customer.email}!`);

      const destination =
        redirectFrom?.pathname && redirectFrom.pathname !== ROUTES.LOGIN
          ? `${redirectFrom.pathname}${redirectFrom.search || ''}`
          : ROUTES.ACCOUNT;
      navigate(destination, { replace: true });
    } catch (err) {
      setFormError(err?.message || 'Unable to sign in. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFillDemo = () => {
    setEmail(MOCK_DEMO_ACCOUNT.email);
    setPassword(MOCK_DEMO_ACCOUNT.demoHintPassword);
    setFieldErrors({});
    setFormError('');
  };

  return (
    <AuthShell
      eyebrow="Customer Sign In"
      title="Welcome"
      highlight="Back"
      description="Sign in to access your SpecZero dashboard, order tracking, saved addresses, and synced hardware wishlist."
      isMock={isMockAuth}
    >
      {/* Contextual Redirect / Session Expiration Notice */}
      {expiredFlag ? (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-warning-border bg-status-warning-bg px-4 py-3 text-sm text-amber-100"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-status-warning" aria-hidden="true" />
          <span>Your session expired. Sign in again to continue where you left off.</span>
        </div>
      ) : redirectFrom?.pathname ? (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-4 py-3 text-sm text-slate-100"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
          <span>Please sign in to access your customer account area.</span>
        </div>
      ) : null}

      {/* Form-Level Error Banner */}
      {formError ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-error" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <EmailInput
          label="Email Address"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
          }}
          error={fieldErrors.email}
          disabled={submitting}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
          }}
          error={fieldErrors.password}
          disabled={submitting}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
          <Checkbox
            label="Remember Me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            disabled={submitting}
          />

          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-sm font-semibold text-brand-cyan transition-colors hover:text-white hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          magnetic
          fullWidth
          loading={submitting}
          rightIcon={<ArrowRight className="h-5 w-5" />}
        >
          Sign In
        </Button>
      </form>

      {/* Clear Demo Login Helper */}
      {isMockAuth ? (
        <div className="mt-6 rounded-[var(--radius-control)] border border-brand-violet-border/50 bg-white/[0.03] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo Account</span>
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Sign in with <span className="font-mono text-slate-200">{MOCK_DEMO_ACCOUNT.email}</span> to preview orders and checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="rounded-full border border-brand-cobalt-border bg-brand-cobalt-soft px-4 py-2 font-[var(--font-display)] text-xs font-semibold text-white transition-colors hover:bg-brand-cobalt cursor-pointer"
            >
              Fill Demo Login
            </button>
          </div>
        </div>
      ) : null}

      <p className="mt-7 border-t border-white/12 pt-5 text-center text-sm text-ink-secondary">
        New to SpecZero?{' '}
        <Link
          to={ROUTES.REGISTER}
          state={location.state}
          className="font-semibold text-brand-cyan transition-colors hover:text-white hover:underline"
        >
          Create Account
        </Link>
      </p>
    </AuthShell>
  );
}
