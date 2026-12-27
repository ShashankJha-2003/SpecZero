import laptopCutout from '@/assets/images/cutouts/laptop-open-cutout.webp';
import desktopWorkstationCutout from '@/assets/images/cutouts/desktop-tower-cutout.webp';
import monitorProPhoto from '@/assets/images/cutouts/monitor-display-cutout.webp';
import gpuWorkstationPhoto from '@/assets/images/cutouts/gpu-rtx-cutout.webp';
import ramModuleCutout from '@/assets/images/cutouts/ram-ddr4-cutout.webp';
import keyboardMechCutout from '@/assets/images/cutouts/keyboard-cutout.webp';
import dockTb4Photo from '@/assets/images/cutouts/dock-tb4-cutout.webp';

export const CATALOGUE_CATEGORIES = [
  {
    id: 'cat-laptops',
    slug: 'laptops',
    name: 'Laptops',
    iconKey: 'laptop',
    image: laptopCutout,
    isCutout: true,
    description:
      'Quality-inspected business, gaming, and mobile workstation laptops checked for battery, display, and thermals.',
    subcategories: [
      { slug: 'business-laptops', name: 'Business Laptops' },
      { slug: 'gaming-laptops', name: 'Gaming Laptops' },
      { slug: 'workstation-laptops', name: 'Workstation Laptops' },
    ],
  },
  {
    id: 'cat-desktops',
    slug: 'desktops',
    name: 'Desktop Computers',
    iconKey: 'desktop',
    image: desktopWorkstationCutout,
    isCutout: true,
    description:
      'Reliable office towers, gaming rigs, and multi-core workstation PCs tested under sustained load.',
    subcategories: [
      { slug: 'office-desktops', name: 'Office Desktops' },
      { slug: 'gaming-desktops', name: 'Gaming Desktops' },
      { slug: 'workstation-pcs', name: 'Workstation PCs' },
    ],
  },
  {
    id: 'cat-monitors',
    slug: 'monitors',
    name: 'Monitors',
    iconKey: 'monitor',
    image: monitorProPhoto,
    isCutout: true,
    description:
      'Full HD, QHD, and 4K professional monitors inspected for brightness uniformity, color accuracy, and ports.',
    subcategories: [
      { slug: 'full-hd', name: 'Full HD' },
      { slug: 'qhd', name: 'QHD' },
      { slug: '4k', name: '4K' },
    ],
  },
  {
    id: 'cat-gpus',
    slug: 'graphics-cards',
    name: 'Graphics Cards',
    iconKey: 'gpu',
    image: gpuWorkstationPhoto,
    isCutout: true,
    description:
      'NVIDIA and AMD discrete desktop and workstation GPUs verified for cooling, fan health, and VRAM stability.',
    subcategories: [
      { slug: 'nvidia', name: 'NVIDIA' },
      { slug: 'amd', name: 'AMD' },
    ],
  },
  {
    id: 'cat-ram-storage',
    slug: 'ram-storage',
    name: 'RAM & Storage',
    iconKey: 'ram',
    image: ramModuleCutout,
    isCutout: true,
    description:
      'Memory-tested DDR4/DDR5 RAM kits alongside SMART-verified NVMe SSDs, SATA SSDs, and enterprise HDDs.',
    subcategories: [
      { slug: 'ram', name: 'RAM' },
      { slug: 'ssd', name: 'SSD' },
      { slug: 'hdd', name: 'HDD' },
    ],
  },
  {
    id: 'cat-peripherals',
    slug: 'keyboards-mouse',
    name: 'Keyboards & Mouse',
    iconKey: 'keyboard',
    image: keyboardMechCutout,
    isCutout: true,
    description:
      'Cleaned, switch-tested mechanical keyboards, precision ergonomic mice, and matched desk combos.',
    subcategories: [
      { slug: 'keyboards', name: 'Keyboards' },
      { slug: 'mouse', name: 'Mouse' },
      { slug: 'combos', name: 'Combos' },
    ],
  },
  {
    id: 'cat-accessories',
    slug: 'accessories',
    name: 'Computer Accessories',
    iconKey: 'accessories',
    image: dockTb4Photo,
    isCutout: true,
    description:
      'Display cables, Thunderbolt and USB-C adapters, docking stations, and workspace essentials.',
    subcategories: [
      { slug: 'cables', name: 'Cables' },
      { slug: 'adapters', name: 'Adapters' },
      { slug: 'peripherals', name: 'Peripherals' },
    ],
  },
];

export const CORE_BRANDS = [
  'Dell',
  'HP',
  'Lenovo',
  'ASUS',
  'Acer',
  'NVIDIA',
  'AMD',
  'Samsung',
];

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'name-asc', label: 'Name: A–Z' },
];

export const AVAILABILITY_FILTER_OPTIONS = [
  { value: 'in_stock', label: 'In Stock', description: '3 or more units ready' },
  { value: 'limited_stock', label: 'Limited Stock', description: '1–2 units remaining' },
  { value: 'out_of_stock', label: 'Out of Stock', description: 'Currently sold or reserved' },
];

export const PAGE_SIZE_OPTIONS = [
  { value: '8', label: '8 per page' },
  { value: '12', label: '12 per page' },
  { value: '16', label: '16 per page' },
];

export const CATALOGUE_PRICE_BOUNDS = {
  MIN: 0,
  MAX: 100000,
  STEP: 500,
};

/**
 * Dynamic specification filter definitions per category/subcategory.
 * Drives the FilterSidebar automatically when the customer switches categories.
 */
export const CATEGORY_SPEC_CONFIG = {
  laptops: [
    { key: 'processor', label: 'Processor' },
    { key: 'ram', label: 'RAM' },
    { key: 'storage', label: 'Storage' },
    { key: 'screenSize', label: 'Screen Size' },
    { key: 'graphics', label: 'Graphics' },
  ],
  desktops: [
    { key: 'processor', label: 'Processor' },
    { key: 'ram', label: 'RAM' },
    { key: 'storage', label: 'Storage' },
    { key: 'graphics', label: 'Graphics Card' },
  ],
  monitors: [
    { key: 'screenSize', label: 'Screen Size' },
    { key: 'resolution', label: 'Resolution' },
    { key: 'panelType', label: 'Panel Type' },
  ],
  'graphics-cards': [
    { key: 'gpuManufacturer', label: 'GPU Manufacturer' },
    { key: 'vram', label: 'VRAM' },
    { key: 'memoryType', label: 'Memory Type' },
  ],
  'ram-storage:ram': [
    { key: 'capacity', label: 'Capacity' },
    { key: 'ddrGeneration', label: 'DDR Generation' },
    { key: 'frequency', label: 'Frequency' },
  ],
  'ram-storage:ssd': [
    { key: 'capacity', label: 'Capacity' },
    { key: 'interface', label: 'Interface' },
    { key: 'formFactor', label: 'Form Factor' },
  ],
  'ram-storage': [
    { key: 'capacity', label: 'Capacity' },
    { key: 'ddrGeneration', label: 'DDR Generation (RAM)' },
    { key: 'frequency', label: 'Frequency (RAM)' },
    { key: 'interface', label: 'Interface (Storage)' },
    { key: 'formFactor', label: 'Form Factor (Storage)' },
  ],
};

export function getSpecFiltersForSelection(categorySlug, subcategorySlug = '') {
  if (!categorySlug) return [];
  const subKey = subcategorySlug ? `${categorySlug}:${subcategorySlug}` : '';
  if (subKey && CATEGORY_SPEC_CONFIG[subKey]) {
    return CATEGORY_SPEC_CONFIG[subKey];
  }
  return CATEGORY_SPEC_CONFIG[categorySlug] || [];
}

export function getCategoryBySlug(slug) {
  return CATALOGUE_CATEGORIES.find((cat) => cat.slug === slug) || null;
}

export function getSubcategoryBySlug(categorySlug, subSlug) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  return category.subcategories.find((sub) => sub.slug === subSlug) || null;
}
