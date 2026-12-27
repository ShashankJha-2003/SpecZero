import { useEffect, useState } from 'react';
import { AlertCircle, Check, Edit3, Phone, User } from 'lucide-react';
import { isValidEmail, isValidPhone } from '@/utils/authValidation';
import { TextInput } from '@/components/forms/TextInput';
import { EmailInput } from '@/components/forms/EmailInput';
import { Button } from '@/components/common/Button';
import { notify } from '@/components/feedback/toast';

export function ProfileSection({ customer, onUpdateProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: customer?.fullName || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      fullName: customer?.fullName || '',
      email: customer?.email || '',
      phone: customer?.phone || '',
    });
  }, [customer]);

  const handleCancel = () => {
    setForm({
      fullName: customer?.fullName || '',
      email: customer?.email || '',
      phone: customer?.phone || '',
    });
    setErrors({});
    setFormError('');
    setEditing(false);
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(form.phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSaving(true);
    try {
      await onUpdateProfile(form);
      setEditing(false);
      notify.success('Profile details updated.');
    } catch (err) {
      setFormError(err?.message || 'Unable to save profile changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            Personal Details
          </p>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            My Profile
          </h2>
        </div>

        {!editing ? (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Edit3 className="h-4 w-4" />}
            onClick={() => setEditing(true)}
          >
            Edit Profile
          </Button>
        ) : null}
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

      {!editing ? (
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-4.5">
            <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Full Name
            </dt>
            <dd className="mt-1.5 text-lg font-semibold text-white">
              {customer?.fullName || '—'}
            </dd>
          </div>

          <div className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-4.5">
            <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Email Address
            </dt>
            <dd className="mt-1.5 text-lg font-semibold text-white">
              {customer?.email || '—'}
            </dd>
          </div>

          <div className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-4.5 sm:col-span-2">
            <dt className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
              Phone Number
            </dt>
            <dd className="mt-1.5 font-mono text-lg font-semibold text-white">
              {customer?.phone ? `+91 ${customer.phone}` : 'Not provided'}
            </dd>
          </div>
        </dl>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextInput
              label="Full Name"
              required
              leftIcon={<User className="h-4 w-4" />}
              value={form.fullName}
              onChange={(e) => {
                setForm((p) => ({ ...p, fullName: e.target.value }));
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
              }}
              error={errors.fullName}
              disabled={saving}
            />

            <TextInput
              label="Phone Number"
              type="tel"
              required
              leftIcon={<Phone className="h-4 w-4" />}
              value={form.phone}
              onChange={(e) => {
                setForm((p) => ({ ...p, phone: e.target.value }));
                if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
              }}
              error={errors.phone}
              disabled={saving}
            />
          </div>

          <EmailInput
            label="Email Address"
            required
            value={form.email}
            onChange={(e) => {
              setForm((p) => ({ ...p, email: e.target.value }));
              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
            }}
            error={errors.email}
            disabled={saving}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={saving}
              leftIcon={<Check className="h-4 w-4" />}
            >
              Save Changes
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
