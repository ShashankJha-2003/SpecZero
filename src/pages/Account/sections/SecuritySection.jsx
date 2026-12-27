import { useState } from 'react';
import { AlertCircle, CheckCircle2, KeyRound, LogOut, Shield } from 'lucide-react';
import { evaluatePasswordStrength } from '@/utils/authValidation';
import { PasswordStrengthMeter } from '@/components/auth/PasswordStrengthMeter';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { Button } from '@/components/common/Button';
import { notify } from '@/components/feedback/toast';

export function SecuritySection({ isMockAuth = true, onChangePassword, onLogout }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!currentPassword) {
      next.currentPassword = 'Enter your current password.';
    }
    const strength = evaluatePasswordStrength(newPassword);
    if (!newPassword) {
      next.newPassword = 'Enter a new password.';
    } else if (!strength.isAcceptable) {
      next.newPassword =
        'Use at least 8 characters including upper/lowercase letters and a number or symbol.';
    } else if (newPassword === currentPassword) {
      next.newPassword = 'New password must be different from your current password.';
    }

    if (!confirmPassword) {
      next.confirmPassword = 'Confirm your new password.';
    } else if (confirmPassword !== newPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setSuccessMsg('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onChangePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccessMsg('Password updated for your current session.');
      notify.success('Password updated successfully.');
    } catch (err) {
      setFormError(err?.message || 'Unable to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
        <div className="border-b border-white/12 pb-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            <span>Password Management</span>
          </div>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            Change Password
          </h2>
        </div>

        {formError ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-rose-100"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-error" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        ) : null}

        {successMsg ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-success-border bg-status-success-bg px-4 py-3 text-sm text-emerald-100"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-xl space-y-4.5">
          <PasswordInput
            label="Current Password"
            placeholder="Enter current password"
            required
            value={currentPassword}
            onChange={(e) => {
              setCurrentPassword(e.target.value);
              if (errors.currentPassword) setErrors((p) => ({ ...p, currentPassword: '' }));
            }}
            error={errors.currentPassword}
            disabled={submitting}
          />

          <div className="space-y-2.5">
            <PasswordInput
              label="New Password"
              placeholder="Create a strong new password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                if (errors.newPassword) setErrors((p) => ({ ...p, newPassword: '' }));
              }}
              error={errors.newPassword}
              disabled={submitting}
            />
            <PasswordStrengthMeter password={newPassword} />
          </div>

          <PasswordInput
            label="Confirm New Password"
            placeholder="Re-enter new password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: '' }));
            }}
            error={errors.confirmPassword}
            disabled={submitting}
          />

          <Button type="submit" variant="primary" size="md" loading={submitting}>
            Update Password
          </Button>
        </form>
      </section>

      {/* Session & Sign Out Card */}
      <section className="glass-card rounded-[var(--radius-card-lg)] border-status-error-border/35 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>Active Session</span>
            </div>
            <h3 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white">
              Sign Out of SpecZero
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              {isMockAuth
                ? 'Ends your current demo session. Your cart and saved wishlist remain stored for your next sign-in.'
                : 'Sign out safely on this browser.'}
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            leftIcon={<LogOut className="h-4 w-4" />}
            onClick={onLogout}
            className="border-status-error-border/70 text-rose-200 hover:border-status-error hover:bg-status-error-bg hover:text-white"
          >
            Logout
          </Button>
        </div>
      </section>
    </div>
  );
}
