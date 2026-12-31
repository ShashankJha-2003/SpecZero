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
    <footer className="band-footer relative z-10 border-t border-[#303744]/80 text-[#b8c0cc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3984ff]/35 to-transparent"
      />

      <Reveal threshold={0.05}>
        <div className="container-ironspec py-14 lg:py-18">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand & Company Overview */}
            <div className="space-y-4 lg:col-span-4 lg:pr-6">
              <Logo theme="dark" size="md" animate={false} />
              <p className="max-w-sm font-sans text-[14.5px] leading-relaxed text-[#929baa]">
                Pre-owned laptops, desktops, monitors, graphics cards, and PC components —
                tested in-house and graded honestly.
              </p>
            </div>

            {/* Product Category Links */}
            <div className="lg:col-span-3">
              <h2 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#929baa]">
                Products
              </h2>
              <ul className="mt-4 space-y-2.5 font-sans text-[14.5px]">
                {PRODUCT_FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block text-[#b8c0cc] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Navigation Links */}
            <div className="lg:col-span-2">
              <h2 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#929baa]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 font-sans text-[14.5px]">
                {NAVIGATION_FOOTER_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block text-[#b8c0cc] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Contact */}
            <div className="lg:col-span-3">
              <h2 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#929baa]">
                Support
              </h2>
              <ul className="mt-4 space-y-3.5 font-sans text-[14.5px] text-[#b8c0cc]">
                <li className="flex items-start gap-2.5">
                  <Clock
                    strokeWidth={1.75}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3984ff]"
                    aria-hidden="true"
                  />
                  <span>Customer support Monday – Saturday</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    strokeWidth={1.75}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3984ff]"
                    aria-hidden="true"
                  />
                  <span>Compatibility checks, spec queries &amp; bulk enquiries</span>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <Globe
                    strokeWidth={1.75}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#20c5e8]"
                    aria-hidden="true"
                  />
                  <Link
                    to={ROUTES.CONTACT}
                    className="font-semibold text-[#20c5e8] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
                  >
                    Send an Enquiry →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Bar */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#929baa] sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-[#b8c0cc]">
                © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
              </p>
              <p className="text-[11.5px] text-[#737d8d]">
                Demonstration storefront — sample INR prices, stock counts, and condition records
                represent preview catalogue data until connected to live backend inventory.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModalKey('privacy')}
                className="text-[#929baa] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModalKey('terms')}
                className="text-[#929baa] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] cursor-pointer"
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
