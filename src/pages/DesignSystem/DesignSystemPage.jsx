import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  Filter,
  Heart,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { BRAND } from '@/constants/brand';
import {
  AVAILABILITY_STATES,
  CONDITION_CONFIG,
  PRODUCT_CONDITIONS,
} from '@/constants/conditions';
import {
  COLOR_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_SCALE,
} from '@/constants/designTokens';

import laptopImg from '@/assets/images/laptop-enterprise.svg';
import gpuImg from '@/assets/images/gpu-workstation.svg';
import monitorImg from '@/assets/images/monitor-pro.svg';
import storageImg from '@/assets/images/components-storage.svg';

import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Logo } from '@/components/navigation/Logo';
import { SearchBar } from '@/components/navigation/SearchBar';
import { CartButton } from '@/components/navigation/CartButton';
import { AccountButton } from '@/components/navigation/AccountButton';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { AvailabilityIndicator } from '@/components/product/AvailabilityIndicator';
import { DiscountLabel } from '@/components/product/DiscountLabel';
import { PriceDisplay } from '@/components/product/PriceDisplay';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryCard } from '@/components/category/CategoryCard';
import { TextInput } from '@/components/forms/TextInput';
import { EmailInput } from '@/components/forms/EmailInput';
import { PasswordInput } from '@/components/forms/PasswordInput';
import { SearchInput } from '@/components/forms/SearchInput';
import { SelectDropdown } from '@/components/forms/SelectDropdown';
import { Checkbox } from '@/components/forms/Checkbox';
import { RadioGroup } from '@/components/forms/RadioButton';
import { Modal } from '@/components/feedback/Modal';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';
import {
  CategoryCardSkeleton,
  ProductCardSkeleton,
} from '@/components/feedback/SkeletonLoader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { notify } from '@/components/feedback/toast';

const SAMPLE_PRODUCTS = [
  {
    id: 'is-tp-t14-g2',
    sku: 'IS-TP-T14G2-048',
    brand: 'Lenovo',
    model: 'ThinkPad T14 Gen 2',
    name: 'ThinkPad T14 Gen 2 Business Laptop — 14" FHD IPS',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 38500,
    originalPrice: 54000,
    stock: 6,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: laptopImg,
    specs: ['i7-1165G7', '16GB DDR4', '512GB NVMe'],
    warranty: '6-Mo Warranty',
  },
  {
    id: 'is-rtx-a4000-16g',
    sku: 'IS-GPU-A4000-011',
    brand: 'NVIDIA',
    model: 'RTX A4000 16GB',
    name: 'RTX A4000 16GB GDDR6 ECC Workstation Graphics Card',
    condition: PRODUCT_CONDITIONS.GOOD,
    price: 49500,
    originalPrice: 68000,
    stock: 1,
    status: AVAILABILITY_STATES.LOW_STOCK,
    image: gpuImg,
    specs: ['16GB GDDR6', 'PCIe 4.0', 'Single-Slot'],
    warranty: '90-Day Warranty',
  },
  {
    id: 'is-dell-u2722d',
    sku: 'IS-MON-U2722-104',
    brand: 'Dell',
    model: 'UltraSharp U2722D',
    name: 'UltraSharp U2722D 27" QHD IPS USB-C Hub Monitor',
    condition: PRODUCT_CONDITIONS.FAIR,
    price: 16800,
    originalPrice: 28500,
    stock: 3,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: monitorImg,
    specs: ['2560×1440', 'IPS 99% sRGB', 'USB-C'],
    warranty: '90-Day Warranty',
  },
  {
    id: 'is-ram-ssd-kit',
    sku: 'IS-MEM-DDR5-029',
    brand: 'Samsung / Crucial',
    model: 'DDR5 + PM9A1 Kit',
    name: '32GB DDR5-4800 Kit + 1TB PM9A1 PCIe 4.0 NVMe Bundle',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 11900,
    originalPrice: 16500,
    stock: 0,
    status: AVAILABILITY_STATES.RESERVED,
    image: storageImg,
    specs: ['32GB DDR5', '1TB Gen4 NVMe', '98% Health'],
    warranty: '6-Mo Warranty',
  },
];

const SAMPLE_ICON_CATEGORIES = [
  { slug: 'laptops', name: 'Laptops', iconKey: 'laptop', itemCount: 42, startingPrice: 16500 },
  { slug: 'desktops', name: 'Desktops', iconKey: 'desktop', itemCount: 19, startingPrice: 14900 },
  { slug: 'monitors', name: 'Monitors', iconKey: 'monitor', itemCount: 31, startingPrice: 6500 },
  { slug: 'graphics-cards', name: 'Graphics Cards', iconKey: 'gpu', itemCount: 14, startingPrice: 11500 },
  { slug: 'ram', name: 'RAM Modules', iconKey: 'ram', itemCount: 54, startingPrice: 1850 },
  { slug: 'networking', name: 'Networking', iconKey: 'networking', itemCount: 23, startingPrice: 2400 },
];

const SAMPLE_IMAGE_CATEGORIES = [
  {
    slug: 'laptops',
    name: 'Business Laptops',
    iconKey: 'laptop',
    image: laptopImg,
    description: 'Corporate-grade ThinkPad, Latitude, and EliteBook units.',
    itemCount: 42,
    startingPrice: 16500,
  },
  {
    slug: 'graphics-cards',
    name: 'Workstation GPUs',
    iconKey: 'gpu',
    image: gpuImg,
    description: 'Thermal-tested professional and gaming graphics cards.',
    itemCount: 14,
    startingPrice: 11500,
  },
  {
    slug: 'monitors',
    name: 'IPS Monitors',
    iconKey: 'monitor',
    image: monitorImg,
    description: 'Dead-pixel inspected QHD and 4K displays.',
    itemCount: 31,
    startingPrice: 6500,
  },
  {
    slug: 'storage',
    name: 'RAM & NVMe Storage',
    iconKey: 'storage',
    image: storageImg,
    description: 'SMART-verified SSDs and MemTest86 certified memory.',
    itemCount: 68,
    startingPrice: 1850,
  },
];

const SECTION_ANCHORS = [
  { id: 'brand', label: 'Brand' },
  { id: 'colors', label: 'Colours' },
  { id: 'typography', label: 'Typography' },
  { id: 'conditions', label: 'Conditions' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'products', label: 'Product Cards' },
  { id: 'categories', label: 'Categories' },
  { id: 'forms', label: 'Forms' },
  { id: 'feedback', label: 'Feedback' },
];

export function DesignSystemPage() {
  const [wishlistedIds, setWishlistedIds] = useState(['is-tp-t14-g2']);
  const [demoCartCount, setDemoCartCount] = useState(2);
  const [searchValue, setSearchValue] = useState('ThinkPad T14');
  const [emailValue, setEmailValue] = useState('procurement@company.com');
  const [passwordValue, setPasswordValue] = useState('SpecZero2026!');
  const [selectedCondition, setSelectedCondition] = useState('Excellent');
  const [selectedCategory, setSelectedCategory] = useState('laptops');
  const [inStockOnly, setInStockOnly] = useState(true);
  const [warrantyChecked, setWarrantyChecked] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleWishlist = (product) => {
    setWishlistedIds((prev) => {
      const exists = prev.includes(product.id);
      notify.info(
        exists
          ? `Removed ${product.brand} ${product.sku} from wishlist.`
          : `Saved ${product.brand} ${product.sku} to wishlist.`
      );
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  };

  const handleAddToCart = (product) => {
    setDemoCartCount((prev) => prev + 1);
    notify.success(`Added ${product.name} (${product.condition}) to cart.`);
  };

  return (
    <div className="pb-20">
      {/* Dev-Only Banner */}
      <div className="band-hero border-b border-white/10 text-white">
        <div className="container-ironspec py-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[var(--radius-badge)] border border-blue-400/30 bg-brand-cobalt/20 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-200">
              PHASE 2 · INTERNAL COMPONENT SHOWCASE
            </span>
            <span className="rounded-[var(--radius-badge)] border border-zinc-700 bg-brand-navy-hover px-2.5 py-0.5 font-mono text-xs text-zinc-300">
              Route: /design-system
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {BRAND.name} Sporty Dark Design System &amp; UI Library
          </h1>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-secondary">
            Dark Navy, Electric Blue, and Violet scroll-responsive visual identity powered by Space
            Grotesk, Inter, Space Mono, and controlled glassmorphism.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {SECTION_ANCHORS.map((anchor) => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                className="rounded-[var(--radius-control)] border border-zinc-700 bg-brand-navy-hover px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-blue-400 hover:text-white transition-colors"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container-ironspec space-y-16 pt-12">
        {/* 1. Brand Identity & Navigation Primitives */}
        <section id="brand" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="01 · Brand Identity & Navigation"
            title="SpecZero Mark, Wordmark & Header Controls"
            description="Brand assets are centralized in src/constants/brand.js and Logo.jsx so the company name, tagline, or mark can be swapped cleanly."
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-white/20 bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Light Surface Lockups
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <Logo theme="light" size="lg" showTagline asLink={false} />
                <Logo theme="light" size="md" asLink={false} />
                <Logo theme="light" size="sm" variant="mark" asLink={false} />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-brand-navy-hover bg-brand-navy p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Dark Steel Navy Lockups
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-6">
                <Logo theme="dark" size="lg" showTagline asLink={false} />
                <Logo theme="dark" size="md" asLink={false} />
                <Logo theme="dark" size="sm" variant="mark" asLink={false} />
              </div>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface p-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Navigation Controls Preview
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-full max-w-xs">
                <SearchBar
                  onSearch={(q) => notify.info(`Search submitted: "${q || 'all products'}"`)}
                />
              </div>
              <CartButton
                count={demoCartCount}
                onClick={() => notify.info(`Cart currently has ${demoCartCount} unit(s).`)}
              />
              <AccountButton isAuthenticated={false} />
              <AccountButton isAuthenticated userName="Alex M." />
            </div>
          </div>
        </section>

        {/* 2. Colour System */}
        <section id="colors" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="02 · Colour Tokens"
            title="SpecZero Enterprise Colour Palette"
            description="All colours are defined as Tailwind v4 @theme CSS tokens in src/index.css for consistent contrast across every component."
          />

          <div className="space-y-6">
            {COLOR_TOKENS.map((group) => (
              <div key={group.group} className="space-y-3">
                <h3 className="text-sm font-semibold text-ink-primary">{group.group}</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {group.tokens.map((item) => (
                    <div
                      key={item.token}
                      className="overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface"
                    >
                      <div
                        className="h-14 w-full border-b border-border-subtle"
                        style={{ backgroundColor: item.hex }}
                      />
                      <div className="p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-ink-primary">
                            {item.name}
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted">{item.hex}</span>
                        </div>
                        <p className="mt-1 font-mono text-[10px] text-brand-cobalt">{item.token}</p>
                        <p className="mt-1 text-xs text-ink-secondary">{item.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Typography & Spacing */}
        <section id="typography" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="03 · Typography & Spacing"
            title="Inter + JetBrains Mono Hierarchy"
            description="High-legibility geometric sans-serif headings and body copy paired with monospaced technical identifiers and tabular numerals."
          />

          <div className="divide-y divide-border-subtle rounded-[var(--radius-card)] border border-border-subtle bg-surface">
            {TYPOGRAPHY_SCALE.map((row, index) => (
              <div
                key={row.name}
                className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 sm:items-center sm:px-6"
              >
                <div className="sm:col-span-4">
                  <p className="text-xs font-semibold text-ink-primary">{row.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {row.size} · {row.weight} · LH {row.lineHeight}
                  </p>
                </div>
                <div className="sm:col-span-8">
                  <p
                    className={
                      index === 0
                        ? 'text-2xl font-bold tracking-[-0.025em] text-ink-primary sm:text-4xl'
                        : index === 1
                          ? 'text-xl font-semibold tracking-[-0.02em] text-ink-primary sm:text-2xl'
                          : index === 2
                            ? 'text-lg font-semibold tracking-[-0.015em] text-ink-primary sm:text-xl'
                            : index === 3
                              ? 'text-base font-semibold text-ink-primary'
                              : index === 4
                                ? 'text-sm text-ink-secondary'
                                : index === 5
                                  ? 'text-xs font-medium uppercase tracking-wider text-ink-muted'
                                  : 'font-mono text-xs font-medium text-brand-navy tabular-nums'
                    }
                  >
                    {row.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SPACING_TOKENS.map((item) => (
              <div
                key={item.name}
                className="rounded-[var(--radius-card)] border border-border-subtle bg-surface p-4"
              >
                <p className="text-xs font-semibold text-ink-primary">{item.name}</p>
                <p className="mt-1 font-mono text-xs text-brand-cobalt">{item.value}</p>
                <p className="mt-1 text-xs text-ink-secondary">{item.usage}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Second-Hand Product Condition System */}
        <section id="conditions" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="04 · Second-Hand Condition & Availability System"
            title="Accessible Condition Grading & Stock States"
            description="Every condition badge pairs colour, a distinct icon, and readable text so grade transparency never relies on colour alone."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {Object.values(CONDITION_CONFIG).map((cond) => (
              <div
                key={cond.key}
                className="flex flex-col justify-between rounded-[var(--radius-card)] border border-border-subtle bg-surface p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <ConditionBadge condition={cond.key} size="md" showGradeCode />
                    <ConditionBadge condition={cond.key} size="sm" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-ink-primary">{cond.shortSummary}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {cond.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface p-5">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Availability Indicators &amp; Pricing Displays
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <AvailabilityIndicator status={AVAILABILITY_STATES.AVAILABLE} stock={8} />
              <AvailabilityIndicator status={AVAILABILITY_STATES.LOW_STOCK} stock={1} />
              <AvailabilityIndicator status={AVAILABILITY_STATES.RESERVED} stock={0} />
              <AvailabilityIndicator status={AVAILABILITY_STATES.SOLD} stock={0} />
              <span className="hidden h-5 w-px bg-border-subtle sm:inline-block" />
              <PriceDisplay price={38500} originalPrice={54000} showDiscount size="md" />
              <DiscountLabel percentage={31} />
            </div>
          </div>
        </section>

        {/* 5. Buttons */}
        <section id="buttons" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="05 · Buttons & Icon Actions"
            title="Button Variants, Sizes & Interactive States"
            description="Consistent 6px architectural radii, crisp focus rings, loading states, and accessible disabled treatments."
          />

          <div className="space-y-5 rounded-[var(--radius-card)] border border-border-subtle bg-surface p-6">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Variants
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" leftIcon={<ShoppingCart className="h-4 w-4" />}>
                  Primary Action
                </Button>
                <Button variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Secondary Navy
                </Button>
                <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
                  Outline Control
                </Button>
                <Button variant="ghost">Ghost Action</Button>
                <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
                  Remove Item
                </Button>
                <Button variant="primary" disabled>
                  Disabled Button
                </Button>
                <Button variant="secondary" loading>
                  Verifying Stock
                </Button>
              </div>
            </div>

            <div className="border-t border-border-subtle pt-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Sizes &amp; Icon Buttons
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small (32px)</Button>
                <Button size="md">Medium (40px)</Button>
                <Button size="lg">Large (44px)</Button>
                <span className="h-6 w-px bg-border-subtle" />
                <IconButton aria-label="Search hardware" variant="default">
                  <Search className="h-4 w-4" />
                </IconButton>
                <IconButton aria-label="Filter results" variant="outline">
                  <SlidersHorizontal className="h-4 w-4" />
                </IconButton>
                <IconButton aria-label="Save item" variant="default" active>
                  <Bookmark className="h-4 w-4" />
                </IconButton>
                <IconButton aria-label="Add item" variant="primary">
                  <Plus className="h-4 w-4" />
                </IconButton>
                <IconButton aria-label="Settings" variant="secondary">
                  <Settings className="h-4 w-4" />
                </IconButton>
                <IconButton aria-label="Disabled icon" variant="default" disabled>
                  <Heart className="h-4 w-4" />
                </IconButton>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Product Cards */}
        <section id="products" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="06 · Product Components"
            title="Refurbished Hardware Product Cards"
            description="Demonstrating Excellent, Good, Fair, Low Stock (Only 1 left), and Reserved states with interactive wishlist toggles and cart actions."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAMPLE_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistedIds.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* 7. Category Cards */}
        <section id="categories" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="07 · Category Components"
            title="Icon & Visual Hardware Category Cards"
            description="Reusable compact icon cards for dense navigation strips and image cards for category discovery grids."
          />

          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_ICON_CATEGORIES.map((category) => (
                <CategoryCard key={category.slug} category={category} variant="icon" />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SAMPLE_IMAGE_CATEGORIES.map((category) => (
                <CategoryCard key={category.slug} category={category} variant="image" />
              ))}
            </div>
          </div>
        </section>

        {/* 8. Form Components */}
        <section id="forms" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="08 · Form Components"
            title="Inputs, Dropdowns, Checkboxes & Radio Groups"
            description="Accessible labelled inputs with helper text, error states, password visibility toggles, and keyboard-friendly controls."
          />

          <div className="grid grid-cols-1 gap-6 rounded-[var(--radius-card)] border border-border-subtle bg-surface p-6 lg:grid-cols-2">
            <div className="space-y-4">
              <TextInput
                label="Full Name / Organization"
                required
                placeholder="e.g., Jordan Reed — Acme IT"
                helperText="Used on invoices and warranty certificates."
              />

              <EmailInput
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
                required
              />

              <PasswordInput
                value={passwordValue}
                onChange={(e) => setPasswordValue(e.target.value)}
                helperText="Minimum 8 characters with letters and numbers."
              />

              <TextInput
                label="Serial / Order Reference (Error State)"
                defaultValue="INVALID-99"
                error="No matching order or serial record was found."
              />
            </div>

            <div className="space-y-4">
              <SearchInput
                label="Catalogue Search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onClear={() => setSearchValue('')}
                helperText="Press Escape or click × to clear."
              />

              <SelectDropdown
                label="Hardware Category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                options={[
                  { value: 'laptops', label: 'Laptops' },
                  { value: 'desktops', label: 'Desktop Computers' },
                  { value: 'monitors', label: 'Monitors' },
                  { value: 'graphics-cards', label: 'Graphics Cards' },
                  { value: 'ram', label: 'RAM Modules' },
                  { value: 'storage', label: 'SSD & HDD Storage' },
                ]}
              />

              <div className="space-y-3 rounded-[var(--radius-control)] border border-border-subtle bg-surface-subtle p-4">
                <Checkbox
                  label="Show in-stock units only"
                  description="Hide reserved and sold second-hand listings."
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
                <Checkbox
                  label="Include 6-month extended hardware warranty"
                  checked={warrantyChecked}
                  onChange={(e) => setWarrantyChecked(e.target.checked)}
                />
                <Checkbox label="Disabled option example" disabled />
              </div>

              <RadioGroup
                legend="Preferred Product Condition"
                name="condition-filter"
                value={selectedCondition}
                onChange={setSelectedCondition}
                options={[
                  {
                    value: 'Excellent',
                    label: 'Excellent (Grade A)',
                    description: 'Near-new cosmetic appearance',
                  },
                  {
                    value: 'Good',
                    label: 'Good (Grade B)',
                    description: 'Light signs of careful prior use',
                  },
                  {
                    value: 'Fair',
                    label: 'Fair (Grade C)',
                    description: 'Visible wear, lowest price, 100% tested',
                  },
                ]}
              />
            </div>
          </div>
        </section>

        {/* 9. Feedback, Modals, Spinners, Skeletons & States */}
        <section id="feedback" className="scroll-mt-20 space-y-6">
          <SectionHeading
            eyebrow="09 · Feedback, Loading & Error States"
            title="Toasts, Modals, Spinners, Skeletons, Empty & Error States"
            description="Every asynchronous or edge-case user state is covered with structured, calm visual feedback."
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface p-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Toast Notifications &amp; Modal Trigger
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Check className="h-3.5 w-3.5" />}
                  onClick={() => notify.success('Item added to your hardware cart.')}
                >
                  Success Toast
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => notify.error('Only 1 unit left in inventory.')}
                >
                  Error Toast
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => notify.warning('Unit reservation expires in 10 minutes.')}
                >
                  Warning Toast
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<Bell className="h-3.5 w-3.5" />}
                  onClick={() => notify.info('Inspection report ready for download.')}
                >
                  Info Toast
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<ShieldCheck className="h-3.5 w-3.5" />}
                  onClick={() => setIsModalOpen(true)}
                >
                  Open Inspection Modal
                </Button>
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border-subtle bg-surface p-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                Loading Spinners
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <LoadingSpinner size="xs" label="Syncing" />
                <LoadingSpinner size="sm" label="Validating stock" />
                <LoadingSpinner size="md" label="Loading catalogue" />
                <LoadingSpinner size="lg" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Skeleton Loaders (Zero Layout Shift)
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ProductCardSkeleton />
              <ProductCardSkeleton />
              <div className="space-y-3 sm:col-span-2">
                <CategoryCardSkeleton />
                <CategoryCardSkeleton />
                <ErrorState
                  variant="inline"
                  title="Inventory sync delayed"
                  message="Showing cached availability. Retry to refresh live stock counts."
                  onRetry={() => notify.info('Retrying stock synchronization...')}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <EmptyState
              title="No matching refurbished units"
              description="No laptops matched your combination of Excellent condition and under ₹25,000. Try widening your price range or condition filter."
              actionLabel="Reset All Filters"
              onAction={() => notify.info('Filters reset.')}
              secondaryActionLabel="Request Hardware Quote"
              onSecondaryAction={() => notify.info('Navigating to enquiry form.')}
            />

            <ErrorState
              title="Unable to reach inventory service"
              message="We could not retrieve live product stock from the API server. Please try again in a moment."
              errorCode="ERR_CATALOG_503"
              onRetry={() => notify.success('Reconnected successfully.')}
              retryLabel="Retry Request"
            />
          </div>
        </section>
      </div>

      {/* Interactive Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="SpecZero Hardware Inspection Standard"
        description="Every second-hand computer and component is individually bench-tested before grading."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={() => {
                setIsModalOpen(false);
                notify.success('Inspection standard acknowledged.');
              }}
            >
              Confirm Standard
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <p className="text-sm text-ink-secondary">
            Before any unit enters stock, our technicians complete diagnostic stress testing and
            assign a transparent cosmetic condition grade:
          </p>
          <div className="space-y-2 rounded-[var(--radius-control)] border border-border-subtle bg-surface-subtle p-3.5">
            {Object.values(CONDITION_CONFIG).map((cond) => (
              <div key={cond.key} className="flex items-start gap-3">
                <ConditionBadge condition={cond.key} size="sm" className="mt-0.5 shrink-0" />
                <p className="text-xs text-ink-secondary">{cond.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
