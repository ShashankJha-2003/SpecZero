import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  CreditCard,
  Info,
  MapPin,
  Package,
  Plus,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { isProductPurchasable, useCart } from '@/hooks/useCart';
import {
  REVERSIBLE_GREY_STYLE,
  REVERSIBLE_WHITE_STYLE,
  useReversibleButtonPair,
} from '@/hooks/useReversibleButtonPair';
import { accountService } from '@/services/accountService';
import { cartService } from '@/services/cartService';
import { orderService } from '@/services/orderService';
import { productService } from '@/services/productService';
import { calculateCartPricing } from '@/utils/cartPricing';
import { formatCurrency } from '@/utils/formatters';
import { isValidPhone, isValidPincode, normalizeIndianPhone } from '@/utils/authValidation';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { TextInput } from '@/components/forms/TextInput';
import { SelectDropdown } from '@/components/forms/SelectDropdown';
import { EmptyCartState } from '@/components/cart/EmptyCartState';
import { notify } from '@/components/feedback/toast';
import { cn } from '@/utils/cn';

const LABEL_OPTIONS = [
  { value: 'Home', label: 'Home' },
  { value: 'Office', label: 'Office' },
  { value: 'Other', label: 'Other' },
];

const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    label: 'Cash / UPI on Delivery',
    description: 'Inspect physical condition at delivery and pay upon receipt.',
    icon: Banknote,
    available: true,
  },
  {
    id: 'online_pending',
    label: 'Online Card / NetBanking / UPI',
    description: 'Activates once backend payment gateway integration is connected.',
    icon: CreditCard,
    available: false,
  },
];

export function CheckoutPage() {
  const { customer } = useAuth();
  const { items, totalItems, clearCart } = useCart();
  const confirmCtaPair = useReversibleButtonPair('checkout-confirm-cta', 'first');

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [addingAddress, setAddingAddress] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [addrErrors, setAddrErrors] = useState({});

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderNotes, setOrderNotes] = useState('');
  const [liveProductsMap, setLiveProductsMap] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const submitLockRef = useRef(false);

  useEffect(() => {
    document.title = confirmedOrder
      ? `Order Confirmed #${confirmedOrder.orderNumber} | SpecZero`
      : 'Checkout | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [confirmedOrder]);

  // Hydrate saved customer addresses
  useEffect(() => {
    if (!customer?.id) return;
    const saved = accountService.getAddresses(customer.id);
    setAddresses(saved);
    const preferred = saved.find((a) => a.isDefault) || saved[0];
    setSelectedAddressId(preferred?.id || '');
    setAddingAddress(saved.length === 0);
    setAddrForm((prev) => ({
      ...prev,
      fullName: prev.fullName || customer.fullName || '',
      phone: prev.phone || customer.phone || '',
    }));
  }, [customer?.id, customer?.fullName, customer?.phone]);

  // Reconcile active cart against latest known inventory before order placement
  const itemIdsKey = useMemo(
    () => [...new Set(items.map((i) => i.id))].sort().join(','),
    [items]
  );

  useEffect(() => {
    if (!itemIdsKey) {
      setLiveProductsMap({});
      return undefined;
    }

    const controller = new AbortController();
    const ids = itemIdsKey.split(',').filter(Boolean);

    productService
      .getProductsByIds(ids, { limit: ids.length, signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted) return;
        const map = {};
        list.forEach((prod) => {
          map[prod.id] = prod;
        });
        setLiveProductsMap(map);
      })
      .catch(() => {
        // Retain snapshot values on transient read failure
      });

    return () => controller.abort();
  }, [itemIdsKey]);

  const reconciledItems = useMemo(() => {
    const liveList = Object.values(liveProductsMap);
    if (liveList.length === 0) {
      return items.map((item) => {
        const purchasable = isProductPurchasable(item);
        const stock = Math.max(0, Number(item.stock) || 0);
        return {
          ...item,
          isUnavailable: !purchasable,
          exceedsStock: purchasable && item.quantity > stock,
        };
      });
    }
    return cartService.reconcileWithInventory(items, liveList);
  }, [items, liveProductsMap]);

  const pricing = useMemo(() => calculateCartPricing(reconciledItems), [reconciledItems]);
  const hasBlockingItems = reconciledItems.some(
    (item) => item.isUnavailable || item.exceedsStock
  );

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) || null,
    [addresses, selectedAddressId]
  );

  const validateAddressForm = () => {
    const next = {};
    if (!addrForm.fullName.trim()) next.fullName = 'Recipient name is required.';
    if (!isValidPhone(addrForm.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!addrForm.line1.trim()) next.line1 = 'Street address is required.';
    if (!addrForm.city.trim()) next.city = 'City is required.';
    if (!addrForm.state.trim()) next.state = 'State is required.';
    if (!isValidPincode(addrForm.pincode)) next.pincode = 'Enter a valid 6-digit PIN code.';
    setAddrErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSaveNewAddress = (event) => {
    event.preventDefault();
    if (!validateAddressForm()) return;

    const record = {
      id: `addr-${Date.now().toString(36)}`,
      label: addrForm.label,
      fullName: addrForm.fullName.trim(),
      phone: normalizeIndianPhone(addrForm.phone),
      line1: addrForm.line1.trim(),
      line2: addrForm.line2.trim(),
      city: addrForm.city.trim(),
      state: addrForm.state.trim(),
      pincode: addrForm.pincode.trim(),
      isDefault: addresses.length === 0,
    };

    const nextList = [...addresses, record];
    setAddresses(nextList);
    if (customer?.id) {
      accountService.saveAddresses(customer.id, nextList);
    }
    setSelectedAddressId(record.id);
    setAddingAddress(false);
    setAddrErrors({});
    setSubmitError('');
    notify.success('Delivery address saved and selected.');
  };

  const handlePlaceOrder = async () => {
    if (submitLockRef.current || submitting) return;
    setSubmitError('');

    if (hasBlockingItems) {
      setSubmitError(
        'One or more items in your cart are unavailable or exceed stock. Return to your cart to update quantities.'
      );
      return;
    }

    if (!selectedAddress) {
      setSubmitError('Please select or save a valid delivery address before placing your order.');
      setAddingAddress(true);
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);

    try {
      const { order } = await orderService.createOrder({
        customerId: customer?.id,
        items: reconciledItems.filter((item) => !item.isUnavailable),
        address: selectedAddress,
        paymentMethod,
        pricing,
        notes: orderNotes,
      });

      setConfirmedOrder(order);
      clearCart({ silent: true });
      notify.success(`Order #${order.orderNumber} recorded!`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      // Preserve cart intact when order creation fails
      setSubmitError(
        err?.message || 'Unable to place your order right now. Your cart has been preserved.'
      );
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  // Order Confirmation State
  if (confirmedOrder) {
    return (
      <div className="pb-22 pt-8 sm:pt-10 lg:pt-12">
        <div className="container-ironspec space-y-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: ROUTES.HOME },
              { label: 'Checkout', to: ROUTES.CHECKOUT },
              { label: `Order #${confirmedOrder.orderNumber}` },
            ]}
          />

          <section
            aria-labelledby="order-confirmed-heading"
            className="glass-card mx-auto max-w-3xl rounded-[var(--radius-card-lg)] border-status-success-border/55 p-7 sm:p-10"
          >
            <div className="flex flex-wrap items-start gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-status-success-border bg-status-success-bg text-status-success">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-status-success">
                  {confirmedOrder.isMock ? 'Demo Order Recorded' : 'Order Confirmed'}
                </p>
                <h1
                  id="order-confirmed-heading"
                  className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl"
                >
                  Thank You, {customer?.fullName?.split(/\s+/)[0] || 'Customer'}!
                </h1>
                <p className="mt-2 text-sm text-ink-secondary sm:text-base">
                  Order <strong className="font-mono text-brand-cyan">#{confirmedOrder.orderNumber}</strong>{' '}
                  has been recorded{confirmedOrder.isMock ? ' locally in demo mode (no payment was charged).' : '.'}
                </p>
              </div>
            </div>

            {confirmedOrder.shippingAddress ? (
              <div className="mt-6 rounded-[var(--radius-card)] border border-white/12 bg-white/[0.03] p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  Delivery Destination
                </p>
                <p className="mt-2 font-display text-base font-bold text-white">
                  {confirmedOrder.shippingAddress.fullName}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">
                  {confirmedOrder.shippingAddress.line1}
                  {confirmedOrder.shippingAddress.line2
                    ? `, ${confirmedOrder.shippingAddress.line2}`
                    : ''}
                  , {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} —{' '}
                  {confirmedOrder.shippingAddress.pincode}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  +91 {confirmedOrder.shippingAddress.phone}
                </p>
              </div>
            ) : null}

            <div className="mt-6 rounded-[var(--radius-card)] border border-white/12 bg-white/[0.03] p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                Items in This Order
              </p>
              <ul className="mt-3 divide-y divide-white/10">
                {confirmedOrder.items?.map((item) => (
                  <li
                    key={`${confirmedOrder.id}-${item.productId}`}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">{item.name}</p>
                      <div className="mt-1 flex items-center gap-2">
                        <ConditionBadge condition={item.condition} size="sm" />
                        <span className="font-mono text-xs text-ink-muted">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-brand-cyan tabular-nums">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-baseline justify-between border-t border-white/15 pt-4">
                <span className="font-display text-base font-bold text-white">
                  Order Total (INR)
                </span>
                <span className="font-display text-2xl font-extrabold text-brand-cyan tabular-nums">
                  {formatCurrency(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div
              {...confirmCtaPair.groupProps}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to={`${ROUTES.ACCOUNT}?tab=orders`}
                {...confirmCtaPair.getInteractionProps('first')}
                onClick={() => confirmCtaPair.commitSelection('first')}
                className={cn(
                  'inline-flex h-12 items-center gap-2 rounded-full px-6 font-sans text-sm font-bold transition-all duration-200',
                  confirmCtaPair.isPrimary('first')
                    ? REVERSIBLE_WHITE_STYLE
                    : REVERSIBLE_GREY_STYLE
                )}
              >
                <Package className="h-4.5 w-4.5" aria-hidden="true" />
                <span>View Order History</span>
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                {...confirmCtaPair.getInteractionProps('second')}
                onClick={() => confirmCtaPair.commitSelection('second')}
                className={cn(
                  'inline-flex h-12 items-center justify-center rounded-full px-6 font-sans text-sm font-bold transition-all duration-200',
                  confirmCtaPair.isPrimary('second')
                    ? REVERSIBLE_WHITE_STYLE
                    : REVERSIBLE_GREY_STYLE
                )}
              >
                Continue Shopping
              </Link>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-clip pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Shopping Cart', to: ROUTES.CART },
            { label: 'Checkout' },
          ]}
        />

        {items.length === 0 ? (
          <EmptyCartState />
        ) : (
          <>
            <header className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-section-heading font-bold text-white">
                    Complete Your <span className="text-gradient-sport">Order</span>
                  </h1>
                  <p className="text-body-copy mt-2 text-ink-secondary">
                    Confirm your delivery address, inspect unit conditions, and place your order.
                  </p>
                </div>

                <Link
                  to={ROUTES.CART}
                  className="inline-flex h-10.5 items-center gap-2 rounded-full border border-white/16 bg-white/[0.04] px-4 text-sm font-semibold text-ink-secondary transition-colors hover:border-brand-cobalt hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Cart ({totalItems})</span>
                </Link>
              </div>
            </header>

            {orderService.isMockMode ? (
              <div
                role="status"
                className="flex items-start gap-3 rounded-[var(--radius-card)] border border-brand-cobalt-border/50 bg-brand-cobalt-soft/55 px-5 py-3.5 text-sm text-slate-200"
              >
                <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>
                  <strong className="text-white">Demo Checkout:</strong> Orders placed here are
                  recorded locally in your browser for demonstration. No live payment is charged.
                </span>
              </div>
            ) : null}

            {submitError ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3.5 text-sm text-rose-100"
              >
                <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-status-error" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            ) : null}

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left Column: Address + Payment + Notes */}
              <div className="space-y-6 lg:col-span-8">
                {/* Step 1: Delivery Address */}
                <section
                  aria-labelledby="checkout-address-heading"
                  className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-brand-cyan">
                          Step 1
                        </p>
                        <h2
                          id="checkout-address-heading"
                          className="font-display text-2xl font-bold text-white"
                        >
                          Delivery Address
                        </h2>
                      </div>
                    </div>

                    {!addingAddress ? (
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Plus className="h-4 w-4" />}
                        onClick={() => setAddingAddress(true)}
                      >
                        Add New Address
                      </Button>
                    ) : null}
                  </div>

                  {addresses.length > 0 ? (
                    <div
                      role="radiogroup"
                      aria-label="Saved delivery addresses"
                      className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      {addresses.map((addr) => {
                        const selected = addr.id === selectedAddressId;
                        return (
                          <button
                            key={addr.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setSelectedAddressId(addr.id);
                              setAddingAddress(false);
                              setSubmitError('');
                            }}
                            className={cn(
                              'flex flex-col items-start rounded-[var(--radius-card)] border p-4.5 text-left transition-all cursor-pointer',
                              selected
                                ? 'border-brand-cyan bg-brand-cobalt-soft/65 shadow-[0_0_22px_-8px_rgba(39,215,255,0.55)]'
                                : 'border-white/12 bg-white/[0.03] hover:border-brand-cobalt/65'
                            )}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="rounded-[var(--radius-badge)] border border-white/18 bg-white/[0.06] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-white">
                                {addr.label}
                              </span>
                              {selected ? (
                                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-brand-cyan">
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Selected</span>
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-2.5 font-display text-base font-bold text-white">
                              {addr.fullName}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                              {addr.line1}
                              {addr.line2 ? `, ${addr.line2}` : ''}
                              <br />
                              {addr.city}, {addr.state} — {addr.pincode}
                            </p>
                            <p className="mt-2 font-mono text-xs text-ink-muted">
                              +91 {addr.phone}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}

                  {addingAddress ? (
                    <form
                      onSubmit={handleSaveNewAddress}
                      noValidate
                      className="mt-5 space-y-4 rounded-[var(--radius-card)] border border-brand-cobalt-border/45 bg-white/[0.03] p-5"
                    >
                      <h3 className="font-display text-lg font-bold text-white">
                        Enter Delivery Address
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <SelectDropdown
                          label="Label"
                          value={addrForm.label}
                          onChange={(e) => setAddrForm((p) => ({ ...p, label: e.target.value }))}
                          options={LABEL_OPTIONS}
                        />
                        <TextInput
                          label="Recipient Name"
                          required
                          value={addrForm.fullName}
                          onChange={(e) => setAddrForm((p) => ({ ...p, fullName: e.target.value }))}
                          error={addrErrors.fullName}
                        />
                        <TextInput
                          label="Mobile Number"
                          type="tel"
                          required
                          value={addrForm.phone}
                          onChange={(e) => setAddrForm((p) => ({ ...p, phone: e.target.value }))}
                          error={addrErrors.phone}
                        />
                      </div>

                      <TextInput
                        label="Address Line 1"
                        placeholder="House / Flat / Building, Street"
                        required
                        value={addrForm.line1}
                        onChange={(e) => setAddrForm((p) => ({ ...p, line1: e.target.value }))}
                        error={addrErrors.line1}
                      />

                      <TextInput
                        label="Address Line 2 (Optional)"
                        placeholder="Landmark, Locality"
                        value={addrForm.line2}
                        onChange={(e) => setAddrForm((p) => ({ ...p, line2: e.target.value }))}
                      />

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <TextInput
                          label="City"
                          required
                          value={addrForm.city}
                          onChange={(e) => setAddrForm((p) => ({ ...p, city: e.target.value }))}
                          error={addrErrors.city}
                        />
                        <TextInput
                          label="State"
                          required
                          value={addrForm.state}
                          onChange={(e) => setAddrForm((p) => ({ ...p, state: e.target.value }))}
                          error={addrErrors.state}
                        />
                        <TextInput
                          label="PIN Code"
                          placeholder="560001"
                          required
                          value={addrForm.pincode}
                          onChange={(e) => setAddrForm((p) => ({ ...p, pincode: e.target.value }))}
                          error={addrErrors.pincode}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Button type="submit" variant="primary" size="md" leftIcon={<Check className="h-4 w-4" />}>
                          Save &amp; Use This Address
                        </Button>
                        {addresses.length > 0 ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="md"
                            onClick={() => setAddingAddress(false)}
                          >
                            Cancel
                          </Button>
                        ) : null}
                      </div>
                    </form>
                  ) : null}
                </section>

                {/* Step 2: Payment Method */}
                <section
                  aria-labelledby="checkout-payment-heading"
                  className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8"
                >
                  <div className="flex items-center gap-2.5 border-b border-white/12 pb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border bg-brand-violet-soft text-brand-cyan">
                      <Banknote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-brand-cyan">
                        Step 2
                      </p>
                      <h2
                        id="checkout-payment-heading"
                        className="font-display text-2xl font-bold text-white"
                      >
                        Payment Method
                      </h2>
                    </div>
                  </div>

                  <div role="radiogroup" aria-label="Payment method" className="mt-5 space-y-3">
                    {PAYMENT_OPTIONS.map((option) => {
                      const IconComponent = option.icon;
                      const selected = paymentMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          disabled={!option.available}
                          aria-checked={selected}
                          onClick={() => option.available && setPaymentMethod(option.id)}
                          className={cn(
                            'flex w-full items-start gap-4 rounded-[var(--radius-card)] border p-4.5 text-left transition-all',
                            !option.available
                              ? 'cursor-not-allowed border-white/10 bg-white/[0.02] opacity-55'
                              : selected
                                ? 'cursor-pointer border-brand-cyan bg-brand-cobalt-soft/65'
                                : 'cursor-pointer border-white/12 bg-white/[0.03] hover:border-brand-cobalt/65'
                          )}
                        >
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] text-brand-cyan">
                            <IconComponent className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-display text-base font-bold text-white">
                                {option.label}
                              </span>
                              {!option.available ? (
                                <span className="rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                                  Backend Required
                                </span>
                              ) : selected ? (
                                <span className="font-mono text-xs font-bold text-brand-cyan">
                                  Selected
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-1 text-sm text-ink-secondary">{option.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="checkout-notes"
                      className="block font-mono text-xs font-bold uppercase tracking-wider text-ink-muted"
                    >
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      id="checkout-notes"
                      rows={2}
                      maxLength={300}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Landmark, preferred delivery window, or packaging note..."
                      className="mt-2 w-full rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-ink-muted focus:border-brand-cobalt focus:bg-[#0b1328] focus:outline-none focus:ring-2 focus:ring-brand-cobalt/30"
                    />
                  </div>
                </section>
              </div>

              {/* Right Column: Live Order Summary & Submit */}
              <aside
                aria-labelledby="checkout-summary-heading"
                className="glass-card rounded-[var(--radius-card-lg)] border-brand-cobalt-border/50 p-6 sm:p-7 lg:sticky lg:top-28 lg:col-span-4"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan">
                      <Receipt className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2
                      id="checkout-summary-heading"
                      className="font-display text-2xl font-bold text-white"
                    >
                      Order Summary
                    </h2>
                  </div>
                  <span className="rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs font-bold text-slate-200 tabular-nums">
                    {pricing.eligibleQuantity} {pricing.eligibleQuantity === 1 ? 'unit' : 'units'}
                  </span>
                </div>

                {/* Compact Item List */}
                <ul className="mt-4 max-h-64 divide-y divide-white/10 overflow-y-auto pr-1">
                  {reconciledItems.map((item) => (
                    <li key={item.id} className="flex items-start justify-between gap-3 py-3 text-sm">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-white">{item.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <ConditionBadge condition={item.condition} size="sm" />
                          <span className="font-mono text-xs text-ink-muted">
                            Qty {item.quantity}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono font-semibold text-slate-100 tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-3 border-t border-white/12 pt-4 text-sm sm:text-base tabular-nums">
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Subtotal</dt>
                    <dd className="font-mono font-semibold text-white">
                      {formatCurrency(pricing.subtotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Shipping</dt>
                    <dd className="font-mono text-slate-200">
                      {pricing.isShippingConfigured
                        ? formatCurrency(pricing.shipping)
                        : 'Calculated at dispatch'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ink-secondary">Taxes</dt>
                    <dd className="font-mono text-slate-200">
                      {pricing.isTaxConfigured ? formatCurrency(pricing.tax) : 'Confirmed on invoice'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
                    <dt className="font-display text-lg font-bold text-white">
                      Grand Total
                    </dt>
                    <dd className="font-display text-2xl font-extrabold text-brand-cyan">
                      {formatCurrency(pricing.grandTotal)}
                    </dd>
                  </div>
                </dl>

                {hasBlockingItems ? (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-[var(--radius-control)] border border-status-warning-border bg-status-warning-bg p-3 text-xs text-amber-100"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-status-warning" aria-hidden="true" />
                    <span>
                      Some cart items are unavailable or exceed stock.{' '}
                      <Link to={ROUTES.CART} className="font-semibold underline">
                        Update cart
                      </Link>
                      .
                    </span>
                  </div>
                ) : null}

                <div className="mt-6">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    magnetic
                    fullWidth
                    loading={submitting}
                    disabled={hasBlockingItems || pricing.eligibleQuantity <= 0 || !selectedAddress}
                    rightIcon={<ArrowRight className="h-5 w-5" />}
                    onClick={handlePlaceOrder}
                  >
                    {orderService.isMockMode ? 'Place Demo Order' : 'Place Order'}
                  </Button>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />
                  <span>Cart items remain preserved automatically if submission fails.</span>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
