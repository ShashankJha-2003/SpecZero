import { ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { Logo } from '@/components/navigation/Logo';
import { Reveal } from '@/components/common/Reveal';

const ACCOUNT_BENEFITS = [
  {
    icon: ShoppingBag,
    title: 'Synced Cart & Wishlist',
    description:
      'Guest cart items and saved hardware automatically merge into your account on sign-in.',
  },
  {
    icon: Truck,
    title: 'Order Tracking & History',
    description:
      'Review past refurbished purchases, status updates, and saved delivery addresses in one place.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Unit Grading',
    description:
      'Keep track of Grade A, B, and C hardware listings you compare before checking out.',
  },
];

export function AuthShell({
  eyebrow = 'Customer Access',
  title,
  highlight = '',
  description,
  isMock = true,
  children,
}) {
  return (
    <div className="pb-22 pt-10 sm:pt-12 lg:pt-16">
      <div className="container-ironspec">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Sporty Brand & Value Panel (Desktop) */}
          <aside className="glass-card relative hidden flex-col justify-between overflow-hidden rounded-[var(--radius-card-lg)] border-brand-cobalt-border/45 p-9 lg:col-span-5 lg:flex xl:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(52,120,255,0.28),transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(120,70,232,0.26),transparent_70%)]"
            />

            <div className="relative space-y-6">
              <Logo size="md" theme="dark" animate={false} />

              <div>
                <h2 className="font-[var(--font-display)] text-3xl font-bold leading-tight text-white">
                  Built for Smart Hardware Buyers.
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                  Keep your cart, saved wishlist, delivery addresses, and past orders in one
                  place.
                </p>
              </div>

              <ul className="space-y-4 pt-2">
                {ACCOUNT_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border bg-brand-violet-soft text-brand-cyan">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-[var(--font-display)] text-base font-bold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {isMock ? (
              <p className="relative mt-8 border-t border-white/12 pt-4 text-xs leading-relaxed text-ink-muted">
                <strong className="font-semibold text-slate-200">Demo Mode:</strong> Use the
                sample customer account to explore saved addresses, wishlist sync, and order
                history.
              </p>
            ) : null}
          </aside>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <Reveal variant="scale-in" className="h-full">
              <div className="glass-card relative flex h-full flex-col justify-center overflow-hidden rounded-[var(--radius-card-lg)] border-brand-violet-border/55 p-6 sm:p-9 lg:p-11">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-cobalt via-brand-cyan to-brand-violet-electric"
                />

                <div className="mb-7">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
                    {eyebrow}
                  </p>
                  <h1 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {title}{' '}
                    {highlight ? <span className="text-gradient-sport">{highlight}</span> : null}
                  </h1>
                  {description ? (
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                      {description}
                    </p>
                  ) : null}
                </div>

                {children}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
