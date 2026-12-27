export const COLOR_TOKENS = [
  {
    group: 'Core Sporty Navy & Electric Blue',
    tokens: [
      { name: 'Deep Navy', token: '--color-brand-navy', hex: '#080D1B', role: 'Primary deep canvas foundation' },
      { name: 'Midnight Blue', token: '--color-brand-midnight', hex: '#101A35', role: 'Glass card & elevated dark panel surface' },
      { name: 'Royal Blue', token: '--color-brand-royal', hex: '#2146C7', role: 'Deep button & atmospheric gradient base' },
      { name: 'Electric Blue', token: '--color-brand-cobalt', hex: '#3478FF', role: 'Primary CTAs, active nav bars, focus highlights' },
    ],
  },
  {
    group: 'Violet & Cyan Futuristic Accents',
    tokens: [
      { name: 'Deep Violet', token: '--color-brand-violet', hex: '#5426A8', role: 'Secondary CTAs, Why Choose Us atmosphere' },
      { name: 'Electric Violet', token: '--color-brand-violet-electric', hex: '#7846E8', role: 'Ambient glow stops & glass hairline edges' },
      { name: 'Neon Cyan', token: '--color-brand-cyan', hex: '#27D7FF', role: 'Technical eyebrows, price accents, focus rings' },
      { name: 'Primary / Secondary Ink', token: '--color-ink-secondary', hex: '#B7C2D9', role: 'High-contrast light copy paired with #FFFFFF headings' },
    ],
  },
  {
    group: 'Dark-Theme Semantic & Condition Grades',
    tokens: [
      { name: 'Excellent (Grade A)', token: '--color-condition-excellent-text', hex: '#6EE7B7', role: 'Emerald badge on dark translucent green fill' },
      { name: 'Good (Grade B)', token: '--color-condition-good-text', hex: '#93C5FD', role: 'Electric sky badge on deep royal blue fill' },
      { name: 'Fair (Grade C)', token: '--color-condition-fair-text', hex: '#FCD34D', role: 'Amber badge on deep warm bronze fill' },
      { name: 'Error / Sold Out', token: '--color-status-error', hex: '#FB7185', role: 'Validation errors & unavailable states' },
    ],
  },
];

export const TYPOGRAPHY_SCALE = [
  { name: 'Hero Display / H1', size: 'clamp(45px, 5.4vw, 88px)', weight: '700 (Space Grotesk)', lineHeight: '1.00', tracking: '-0.038em', sample: 'POWER YOUR WORLD.' },
  { name: 'Section / H2', size: 'clamp(34px, 3.5vw, 56px)', weight: '700 (Space Grotesk)', lineHeight: '1.08', tracking: '-0.030em', sample: 'Featured Hardware' },
  { name: 'Subheading / H3', size: 'clamp(22px, 1.55vw, 28px)', weight: '700 (Space Grotesk)', lineHeight: '1.24', tracking: '-0.020em', sample: 'Quality-Checked Refurbished Systems' },
  { name: 'Product Title', size: '21px–23px (Space Grotesk)', weight: '700 (Bold)', lineHeight: '1.30', tracking: '-0.020em', sample: 'Lenovo ThinkPad X1 Carbon Gen 8' },
  { name: 'Body Paragraph', size: 'clamp(17px, 1.2vw, 21px)', weight: '400 (Inter)', lineHeight: '1.65', tracking: '0em', sample: 'Discover quality-inspected refurbished computers, workstations and hardware components built for performance.' },
  { name: 'Navigation Link', size: '17px–18px (Inter)', weight: '500–600', lineHeight: '1.40', tracking: '0em', sample: 'Home · Products · Categories · About Us · Contact' },
  { name: 'Technical Label / Specs', size: '13px–15px (Space Mono)', weight: '400–700', lineHeight: '1.40', tracking: '0.06em', sample: 'SKU: SZ-LAP-X1CG8 · ₹42,500 · 16GB RAM · 512GB NVMe', isMono: true },
];

export const SPACING_TOKENS = [
  { name: 'Container Max Width', value: '1480px (.container-ironspec)', usage: 'Expansive desktop layout canvas across all bands' },
  { name: 'Section Vertical Rhythm', value: '80px–112px (py-20 lg:py-26)', usage: 'Generous editorial pacing between visual sections' },
  { name: 'Card Padding', value: '24px–32px (p-6 sm:p-8)', usage: 'Spacious interior hierarchy for glass cards' },
  { name: 'Interactive Motion', value: '220–620ms cubic-bezier(0.22,1,0.36,1)', usage: 'Scroll reveals, 3D card tilt, magnetic CTAs, and cursor halo' },
];
