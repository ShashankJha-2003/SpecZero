import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, Mail } from 'lucide-react';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { Logo } from '@/components/navigation/Logo';
import { Modal } from '@/components/feedback/Modal';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';

const PRODUCT_FOOTER_LINKS = [
  { label: 'Laptops', to: `${ROUTES.PRODUCTS}?category=laptops` },
  { label: 'Desktop Computers', to: `${ROUTES.PRODUCTS}?category=desktops` },
  { label: 'Monitors', to: `${ROUTES.PRODUCTS}?category=monitors` },
  { label: 'Keyboards & Mouse', to: `${ROUTES.PRODUCTS}?category=keyboards-mouse` },
  { label: 'RAM & Storage', to: `${ROUTES.PRODUCTS}?category=ram-storage` },
  { label: 'Graphics Cards', to: `${ROUTES.PRODUCTS}?category=graphics-cards` },
  { label: 'Computer Accessories', to: `${ROUTES.PRODUCTS}?category=accessories` },
];

const NAVIGATION_FOOTER_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'All Products', to: ROUTES.PRODUCTS },
  { label: 'Categories', to: ROUTES.CATEGORIES },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'Contact & Enquiries', to: ROUTES.CONTACT },
  { label: 'Shopping Cart', to: ROUTES.CART },
  { label: 'Saved Wishlist', to: ROUTES.WISHLIST },
  { label: 'Orders', to: ROUTES.ORDERS },
  { label: 'Customer Account', to: ROUTES.ACCOUNT },
];

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How SpecZero handles account, cart, and order enquiry information.',
    body: [
      'Customer account details, saved delivery addresses, and order enquiries are used strictly to process orders, check hardware availability, and provide support.',
      'Full published privacy policy details will be updated here prior to live store launch.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    description: 'Hardware grading definitions, stock availability, and order terms.',
    body: [
      'All second-hand computers and components are individually tracked by stock quantity and graded as Excellent (Grade A), Good (Grade B), or Fair (Grade C).',
      'Full store terms, returns, and shipping conditions will be published here prior to launch.',
    ],
  },
};

export function Footer() {
  const [legalModalKey, setLegalModalKey] = useState(null);
  const activeLegal = legalModalKey ? LEGAL_COPY[legalModalKey] : null;

  return (
    <footer className="band-footer relative z-10 border-t border-brand-violet-border/40 text-ink-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cobalt to-brand-violet-electric opacity-80"
      />

      <Reveal threshold={0.05}>
        <div className="container-ironspec py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Company Overview */}
            <div className="space-y-4 lg:col-span-4">
              <Logo theme="dark" size="md" animate={false} />
              <p className="max-w-md text-[16px] leading-relaxed text-ink-secondary">
                Pre-owned laptops, desktops, monitors, graphics cards, and PC components —
                tested in-house and graded honestly.
              </p>
            </div>

            {/* Product Category Links */}
            <div className="lg:col-span-3">
              <h2 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
                Products
              </h2>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {PRODUCT_FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-secondary transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Navigation Links */}
            <div className="lg:col-span-2">
              <h2 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-[16px]">
                {NAVIGATION_FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-secondary transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Contact */}
            <div className="lg:col-span-3">
              <h2 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
                Support
              </h2>
              <ul className="mt-4 space-y-3.5 text-[15px] text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-cobalt-light"
                    aria-hidden="true"
                  />
                  <span>Customer support Monday – Saturday</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-cobalt-light"
                    aria-hidden="true"
                  />
                  <span>Compatibility checks, spec queries &amp; bulk enquiries</span>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <Link
                    to={ROUTES.CONTACT}
                    className="font-semibold text-brand-cyan transition-colors hover:text-white"
                  >
                    Send an Enquiry →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
              <p className="text-[11px] text-ink-muted/85">
                Demonstration storefront — sample INR prices, stock counts, and condition records
                represent preview catalogue data until connected to live backend inventory.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModalKey('privacy')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModalKey('terms')}
                className="transition-colors hover:text-white cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Modal
        isOpen={Boolean(activeLegal)}
        onClose={() => setLegalModalKey(null)}
        title={activeLegal?.title}
        description={activeLegal?.description}
        footer={
          <Button variant="primary" size="sm" onClick={() => setLegalModalKey(null)}>
            Close
          </Button>
        }
      >
        <div className="space-y-3">
          {activeLegal?.body.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-ink-secondary">
              {paragraph}
            </p>
          ))}
        </div>
      </Modal>
    </footer>
  );
}
