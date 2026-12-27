import { useState } from 'react';
import { Check, Edit3, MapPin, Plus, Star, Trash2 } from 'lucide-react';
import { isValidPhone, isValidPincode, normalizeIndianPhone } from '@/utils/authValidation';
import { TextInput } from '@/components/forms/TextInput';
import { SelectDropdown } from '@/components/forms/SelectDropdown';
import { Checkbox } from '@/components/forms/Checkbox';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/feedback/EmptyState';
import { notify } from '@/components/feedback/toast';
import { cn } from '@/utils/cn';

const EMPTY_FORM = {
  label: 'Home',
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
  isDefault: false,
};

const LABEL_OPTIONS = [
  { value: 'Home', label: 'Home' },
  { value: 'Office', label: 'Office' },
  { value: 'Other', label: 'Other' },
];

export function AddressesSection({ addresses = [], customer, onSaveAddresses }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const openAddForm = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      fullName: customer?.fullName || '',
      phone: customer?.phone || '',
      isDefault: addresses.length === 0,
    });
    setErrors({});
    setFormOpen(true);
  };

  const openEditForm = (addr) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label || 'Home',
      fullName: addr.fullName || '',
      phone: addr.phone || '',
      line1: addr.line1 || '',
      line2: addr.line2 || '',
      city: addr.city || '',
      state: addr.state || '',
      pincode: addr.pincode || '',
      isDefault: Boolean(addr.isDefault),
    });
    setErrors({});
    setFormOpen(true);
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Recipient name is required.';
    if (!isValidPhone(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!form.line1.trim()) next.line1 = 'Street address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!isValidPincode(form.pincode)) next.pincode = 'Enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const record = {
      id: editingId || `addr-${Date.now().toString(36)}`,
      label: form.label,
      fullName: form.fullName.trim(),
      phone: normalizeIndianPhone(form.phone),
      line1: form.line1.trim(),
      line2: form.line2.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
      isDefault: Boolean(form.isDefault) || addresses.length === 0,
    };

    let nextList = editingId
      ? addresses.map((a) => (a.id === editingId ? record : a))
      : [...addresses, record];

    if (record.isDefault) {
      nextList = nextList.map((a) => ({ ...a, isDefault: a.id === record.id }));
    } else if (!nextList.some((a) => a.isDefault) && nextList.length > 0) {
      nextList[0] = { ...nextList[0], isDefault: true };
    }

    onSaveAddresses(nextList);
    setFormOpen(false);
    setEditingId(null);
    notify.success(editingId ? 'Address updated.' : 'New delivery address added.');
  };

  const handleDelete = (id) => {
    const remaining = addresses.filter((a) => a.id !== id);
    if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true };
    }
    onSaveAddresses(remaining);
    notify.info('Address deleted.');
  };

  const handleSetDefault = (id) => {
    const updated = addresses.map((a) => ({ ...a, isDefault: a.id === id }));
    onSaveAddresses(updated);
    notify.success('Default delivery address updated.');
  };

  return (
    <section className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            Delivery Locations
          </p>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            Saved Addresses
          </h2>
        </div>

        {!formOpen ? (
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={openAddForm}
          >
            Add Address
          </Button>
        ) : null}
      </div>

      {/* Add / Edit Address Form */}
      {formOpen ? (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-4 rounded-[var(--radius-card)] border border-brand-cobalt-border/45 bg-white/[0.03] p-5 sm:p-6"
        >
          <h3 className="font-[var(--font-display)] text-lg font-bold text-white">
            {editingId ? 'Edit Saved Address' : 'Add New Delivery Address'}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SelectDropdown
              label="Address Type"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              options={LABEL_OPTIONS}
            />
            <TextInput
              label="Recipient Name"
              required
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              error={errors.fullName}
            />
            <TextInput
              label="Mobile Number"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              error={errors.phone}
            />
          </div>

          <TextInput
            label="Address Line 1"
            placeholder="House / Flat / Building, Street"
            required
            value={form.line1}
            onChange={(e) => setForm((p) => ({ ...p, line1: e.target.value }))}
            error={errors.line1}
          />

          <TextInput
            label="Address Line 2 (Optional)"
            placeholder="Landmark, Locality"
            value={form.line2}
            onChange={(e) => setForm((p) => ({ ...p, line2: e.target.value }))}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <TextInput
              label="City"
              required
              value={form.city}
              onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
              error={errors.city}
            />
            <TextInput
              label="State"
              required
              value={form.state}
              onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
              error={errors.state}
            />
            <TextInput
              label="PIN Code"
              placeholder="560001"
              required
              value={form.pincode}
              onChange={(e) => setForm((p) => ({ ...p, pincode: e.target.value }))}
              error={errors.pincode}
            />
          </div>

          <Checkbox
            label="Set as default delivery address"
            checked={form.isDefault}
            onChange={(e) => setForm((p) => ({ ...p, isDefault: e.target.checked }))}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" variant="primary" size="md" leftIcon={<Check className="h-4 w-4" />}>
              {editingId ? 'Update Address' : 'Save Address'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => {
                setFormOpen(false);
                setEditingId(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      {/* Saved Address Cards */}
      {addresses.length === 0 && !formOpen ? (
        <div className="mt-6">
          <EmptyState
            icon={MapPin}
            title="No saved addresses yet"
            description="Add a home or office delivery address for faster hardware checkout."
            actionLabel="Add Address"
            onAction={openAddForm}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className={cn(
                'flex flex-col justify-between rounded-[var(--radius-card)] border p-5 transition-colors',
                addr.isDefault
                  ? 'border-brand-cobalt bg-brand-cobalt-soft/50'
                  : 'border-white/12 bg-white/[0.03]'
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-[var(--radius-badge)] border border-white/18 bg-white/[0.06] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-white">
                    {addr.label}
                  </span>
                  {addr.isDefault ? (
                    <span className="inline-flex items-center gap-1 rounded-[var(--radius-badge)] border border-status-success-border bg-status-success-bg px-2.5 py-0.5 font-mono text-[11px] font-bold text-status-success">
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>Default</span>
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 font-[var(--font-display)] text-lg font-bold text-white">
                  {addr.fullName}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {addr.line1}
                  {addr.line2 ? `, ${addr.line2}` : ''}
                  <br />
                  {addr.city}, {addr.state} — {addr.pincode}
                </p>
                <p className="mt-2 font-mono text-xs text-ink-muted">Phone: +91 {addr.phone}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(addr.id)}
                    className="rounded-[var(--radius-badge)] border border-brand-cobalt-border bg-brand-cobalt-soft px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-cobalt cursor-pointer"
                  >
                    Set Default
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => openEditForm(addr)}
                  className="inline-flex items-center gap-1 rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-brand-cobalt hover:text-white cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(addr.id)}
                  className="inline-flex items-center gap-1 rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-status-error-border hover:text-status-error cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
