import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Phone, User } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import {
  evaluatePasswordStrength,
  isValidEmail,
  isValidPhone,
} from '@/utils/authValidation';
import { AuthShell } from '@/components/auth/AuthShell';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { TextInput } from '@/components/forms/TextInput';
import { EmailInput } from '@/components/forms/EmailInput';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { Checkbox } from '@/components/forms/Checkbox';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/feedback/Modal';
import { notify } from '@/components/feedback/toast';

export function RegisterPage() {
  const { register, isMockAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  useEffect(() => {
    document.title = 'Create Account | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: '' }));
    }
    if (formError) setFormError('');
  };

  const validate = () => {
    const errors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!isValidEmail(form.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (!isValidPhone(form.phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., 9876543210).';
    }

    const strength = evaluatePasswordStrength(form.password);
    if (!form.password) {
      errors.password = 'Please create a password.';
    } else if (!strength.isAcceptable) {
      errors.password =
        'Use at least 8 characters including upper/lowercase letters and a number or symbol.';
    }

    if (!form.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (!form.acceptTerms) {
      errors.acceptTerms = 'You must accept the Terms & Conditions to create an account.';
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
      const { customer } = await register({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      notify.success(`Account created! Welcome to SpecZero, ${customer.fullName}.`);

      const from = location.state?.from;
      const destination =
        from?.pathname && from.pathname !== ROUTES.REGISTER
          ? `${from.pathname}${from.search || ''}`
          : ROUTES.ACCOUNT;
      navigate(destination, { replace: true });
    } catch (err) {
      if (err?.code === 'DUPLICATE_EMAIL' || err?.status === 409) {
        setFieldErrors((prev) => ({
          ...prev,
          email: err.message || 'This email address is already registered.',
        }));
      } else {
        setFormError(err?.message || 'Unable to complete registration. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="New Customer Account"
      title="Create Your"
      highlight="Account"
      description="Register in under a minute to sync your cart, save hardware wishlists, store delivery addresses, and track orders."
      isMock={isMockAuth}
    >
      {formError ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-error" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4.5">
        <TextInput
          label="Full Name"
          placeholder="e.g., Rohan Verma"
          autoComplete="name"
          required
          leftIcon={<User className="h-4 w-4" />}
          value={form.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
          error={fieldErrors.fullName}
          disabled={submitting}
        />

        <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
          <EmailInput
            label="Email Address"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            error={fieldErrors.email}
            disabled={submitting}
          />

          <TextInput
            label="Phone Number"
            type="tel"
            placeholder="98765 43210"
            autoComplete="tel"
            required
            leftIcon={<Phone className="h-4 w-4" />}
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            error={fieldErrors.phone}
            disabled={submitting}
          />
        </div>

        <div className="space-y-2.5">
          <PasswordInput
            label="Password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            required
            value={form.password}
            onChange={(e) => updateField('password', e.target.value)}
            error={fieldErrors.password}
            disabled={submitting}
          />
          <PasswordStrengthMeter password={form.password} />
        </div>

        <PasswordInput
          label="Confirm Password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          required
          value={form.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
          error={fieldErrors.confirmPassword}
          disabled={submitting}
        />

        <Checkbox
          checked={form.acceptTerms}
          onChange={(e) => updateField('acceptTerms', e.target.checked)}
          error={fieldErrors.acceptTerms}
          disabled={submitting}
          label={
            <span>
              I agree to the SpecZero{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setTermsModalOpen(true);
                }}
                className="font-semibold text-brand-cyan underline hover:text-white cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              .
            </span>
          }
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
          Create Account
        </Button>
      </form>

      <p className="mt-7 border-t border-white/12 pt-5 text-center text-sm text-ink-secondary">
        Already have a SpecZero account?{' '}
        <Link
          to={ROUTES.LOGIN}
          state={location.state}
          className="font-semibold text-brand-cyan transition-colors hover:text-white hover:underline"
        >
          Sign In
        </Link>
      </p>

      <Modal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
        title="Terms & Conditions"
        description="SpecZero customer account and pre-owned hardware terms."
        footer={
          <Button variant="primary" size="sm" onClick={() => setTermsModalOpen(false)}>
            Understood
          </Button>
        }
      >
        <p className="text-sm leading-relaxed text-ink-secondary">
          All pre-owned hardware listings are graded individually as Excellent (Grade A), Good
          (Grade B), or Fair (Grade C) with transparent stock counts. This demo storefront stores
          sample preview activity locally and does not process real payments.
        </p>
      </Modal>
    </AuthShell>
  );
}
