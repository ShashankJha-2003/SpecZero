import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  KeyRound,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import {
  REVERSIBLE_GREY_STYLE,
  REVERSIBLE_WHITE_STYLE,
  useReversibleButtonPair,
} from '@/hooks/useReversibleButtonPair';
import { cn } from '@/utils/cn';
import { authService } from '@/services/authService';
import { evaluatePasswordStrength } from '@/utils/authValidation';
import { AuthShell } from '@/components/auth/AuthShell';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';
import { notify } from '@/components/feedback/toast';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const expiredCtaPair = useReversibleButtonPair('reset-expired-cta', 'first');

  const [tokenState, setTokenState] = useState({
    checking: true,
    valid: false,
    message: '',
  });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    document.title = 'Reset Password | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  useEffect(() => {
    let active = true;
    setTokenState({ checking: true, valid: false, message: '' });

    authService.validateResetToken(token).then((res) => {
      if (!active) return;
      setTokenState({
        checking: false,
        valid: Boolean(res.valid),
        message: res.message || '',
      });
    });

    return () => {
      active = false;
    };
  }, [token]);

  const validate = () => {
    const errors = {};
    const strength = evaluatePasswordStrength(newPassword);

    if (!newPassword) {
      errors.newPassword = 'Please enter a new password.';
    } else if (!strength.isAcceptable) {
      errors.newPassword =
        'Use at least 8 characters including upper/lowercase letters and a number or symbol.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password.';
    } else if (confirmPassword !== newPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await authService.confirmPasswordReset({ token, newPassword });
      setCompleted(true);
      notify.success('Password reset complete. You can now sign in with your new password.');
    } catch (err) {
      setSubmitError(err?.message || 'Unable to reset password. Request a new reset link.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Security Recovery"
      title="Set New"
      highlight="Password"
      description="Choose a strong new password to regain secure access to your SpecZero account."
      isMock={authService.isMockMode}
    >
      {tokenState.checking ? (
        <div className="py-10">
          <LoadingSpinner centered label="Validating reset token..." />
        </div>
      ) : completed ? (
        <div className="space-y-6">
          <div
            role="status"
            className="rounded-[var(--radius-card)] border border-status-success-border bg-status-success-bg/70 p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-status-success"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Password Updated Successfully
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-emerald-100">
                  Your single-use reset token has been invalidated. Sign in using your newly
                  configured password.
                </p>
              </div>
            </div>
          </div>

          <Link
            to={ROUTES.LOGIN}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] font-sans text-base font-bold text-[#08090b] shadow-[0_8px_24px_-6px_rgba(255,255,255,0.28)] transition-all hover:brightness-105"
          >
            <span>Proceed to Sign In</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      ) : !tokenState.valid ? (
        <div className="space-y-6">
          <div
            role="alert"
            className="rounded-[var(--radius-card)] border border-status-error-border bg-status-error-bg/70 p-6"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-6 w-6 shrink-0 text-status-error"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Invalid or Expired Reset Link
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-rose-100">
                  {tokenState.message ||
                    'This password reset link is invalid, expired, or has already been used.'}
                </p>
              </div>
            </div>
          </div>

          <div {...expiredCtaPair.groupProps} className="flex flex-col gap-3 sm:flex-row">
            <Link
              to={ROUTES.FORGOT_PASSWORD}
              {...expiredCtaPair.getInteractionProps('first')}
              onClick={() => expiredCtaPair.commitSelection('first')}
              className={cn(
                'inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-control)] px-5 font-sans text-sm font-bold transition-all duration-200',
                expiredCtaPair.isPrimary('first')
                  ? REVERSIBLE_WHITE_STYLE
                  : REVERSIBLE_GREY_STYLE
              )}
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Request New Reset Link</span>
            </Link>
            <Link
              to={ROUTES.LOGIN}
              {...expiredCtaPair.getInteractionProps('second')}
              onClick={() => expiredCtaPair.commitSelection('second')}
              className={cn(
                'inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] px-5 font-sans text-sm font-bold transition-all duration-200',
                expiredCtaPair.isPrimary('second')
                  ? REVERSIBLE_WHITE_STYLE
                  : REVERSIBLE_GREY_STYLE
              )}
            >
              Sign In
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
            <div className="space-y-2.5">
              <PasswordInput
                label="New Password"
                placeholder="Enter a strong new password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (fieldErrors.newPassword) setFieldErrors((p) => ({ ...p, newPassword: '' }));
                }}
                error={fieldErrors.newPassword}
                disabled={submitting}
              />
              <PasswordStrengthMeter password={newPassword} />
            </div>

            <PasswordInput
              label="Confirm New Password"
              placeholder="Re-enter your new password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) {
                  setFieldErrors((p) => ({ ...p, confirmPassword: '' }));
                }
              }}
              error={fieldErrors.confirmPassword}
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
              Update Password
            </Button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
