import laptopOpenPhoto from '@/assets/images/cutouts/laptop-open-cutout.webp';
import laptopCarbonPhoto from '@/assets/images/cutouts/laptop-carbon-cutout.webp';
import laptopUltrabookPhoto from '@/assets/images/cutouts/laptop-surface-cutout.webp';
import desktopWorkstationPhoto from '@/assets/images/cutouts/desktop-tower-cutout.webp';
import monitorProPhoto from '@/assets/images/cutouts/monitor-display-cutout.webp';
import gpuWorkstationPhoto from '@/assets/images/cutouts/gpu-rtx-cutout.webp';
import ramModulePhoto from '@/assets/images/cutouts/ram-ddr4-cutout.webp';
import ssdNvmePhoto from '@/assets/images/cutouts/ssd-nvme-cutout.webp';
import keyboardMechPhoto from '@/assets/images/cutouts/keyboard-cutout.webp';
import mouseMxPhoto from '@/assets/images/cutouts/mouse-mx-cutout.webp';
import dockTb4Photo from '@/assets/images/cutouts/dock-tb4-cutout.webp';
import { AVAILABILITY_STATES, PRODUCT_CONDITIONS } from '@/constants/conditions';

/**
 * ISOLATED DEVELOPMENT MOCK DATA (Indian Market INR ₹)
 * -------------------------------------------------------------------------
 * All sample listings, stock counts, and INR prices below are clearly marked
 * development mock fixtures with temporary reference hardware photos.
 * Replaced automatically by live /api/v1/products & /api/v1/categories APIs.
 */
export const MOCK_HOME_CATEGORIES = [
  {
    id: 'cat-laptops',
    slug: 'laptops',
    name: 'Laptops',
    iconKey: 'laptop',
    image: laptopOpenPhoto,
    isCutout: true,
    description: 'Corporate ThinkPad, Latitude, and EliteBook notebooks tested for daily performance.',
    itemCount: 38,
    startingPrice: 16500,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-desktops',
    slug: 'desktops',
    name: 'Desktop Computers',
    iconKey: 'desktop',
    image: desktopWorkstationPhoto,
    isCutout: true,
    description: 'Expandable workstation towers and compact office desktops verified under load.',
    itemCount: 22,
    startingPrice: 14900,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-monitors',
    slug: 'monitors',
    name: 'Monitors',
    iconKey: 'monitor',
    image: monitorProPhoto,
    isCutout: true,
    description: 'FHD, QHD, and 4K IPS displays checked for panel clarity and clean connectivity.',
    itemCount: 29,
    startingPrice: 6500,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-gpus',
    slug: 'graphics-cards',
    name: 'Graphics Cards',
    iconKey: 'gpu',
    image: gpuWorkstationPhoto,
    isCutout: true,
    description: 'Workstation and desktop GPUs verified for thermal stability and sustained output.',
    itemCount: 15,
    startingPrice: 11500,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-peripherals',
    slug: 'keyboards-mouse',
    name: 'Keyboards & Mouse',
    iconKey: 'keyboard',
    image: keyboardMechPhoto,
    isCutout: true,
    description: 'Cleaned, key-tested mechanical keyboards and ergonomic precision mice.',
    itemCount: 44,
    startingPrice: 1250,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-ram-storage',
    slug: 'ram-storage',
    name: 'RAM & Storage',
    iconKey: 'ram',
    image: ramModulePhoto,
    isCutout: true,
    description: 'Memory-tested DDR4/DDR5 sticks alongside SMART-checked NVMe SSDs and HDDs.',
    itemCount: 61,
    startingPrice: 1850,
    isTemporaryPhoto: true,
  },
  {
    id: 'cat-accessories',
    slug: 'accessories',
    name: 'Computer Accessories',
    iconKey: 'accessories',
    image: dockTb4Photo,
    isCutout: true,
    description: 'Thunderbolt docks, USB-C hubs, adapters, cables, and networking essentials.',
    itemCount: 34,
    startingPrice: 990,
    isTemporaryPhoto: true,
  },
];

export const MOCK_FEATURED_PRODUCTS = [
  {
    id: 'tp-x1c-gen8-01',
    sku: 'SZ-LAP-X1CG8',
    brand: 'Lenovo',
    model: 'ThinkPad X1 Carbon Gen 8',
    name: 'Lenovo ThinkPad X1 Carbon — 14" FHD Business Laptop',
    category: 'laptops',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 42500,
    stock: 4,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: laptopCarbonPhoto,
    imageFit: 'contain',
    specs: ['Core i7-10610U', '16GB RAM', '512GB NVMe'],
    isMock: true,
  },
  {
    id: 'lenovo-p520-ws-02',
    sku: 'SZ-DSK-P520WS',
    brand: 'Lenovo',
    model: 'ThinkStation P520 Tower',
    name: 'Lenovo ThinkStation P520 Workstation Desktop PC',
    category: 'desktops',
    condition: PRODUCT_CONDITIONS.GOOD,
    price: 36900,
    stock: 2,
    status: AVAILABILITY_STATES.LOW_STOCK,
    image: desktopWorkstationPhoto,
    imageFit: 'contain',
    specs: ['Xeon W-2135', '32GB ECC RAM', '1TB NVMe'],
    isMock: true,
  },
  {
    id: 'nvidia-rtx-3070-03',
    sku: 'SZ-GPU-RTX3070',
    brand: 'NVIDIA',
    model: 'GeForce RTX Workstation GPU',
    name: 'NVIDIA RTX Series 8GB GDDR6 Desktop Graphics Card',
    category: 'graphics-cards',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 27800,
    stock: 1,
    status: AVAILABILITY_STATES.LOW_STOCK,
    image: gpuWorkstationPhoto,
    isCutout: true,
    imageFit: 'contain',
    specs: ['8GB GDDR6', 'PCIe 4.0', 'Thermal Tested'],
    isMock: true,
  },
  {
    id: 'pro-27qhd-ips-04',
    sku: 'SZ-MON-27QHD',
    brand: 'Pro Display Series',
    model: '27" QHD IPS Studio Monitor',
    name: '27-Inch Slim-Bezel QHD IPS Workstation Monitor',
    category: 'monitors',
    condition: PRODUCT_CONDITIONS.FAIR,
    price: 16800,
    stock: 3,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: monitorProPhoto,
    isCutout: true,
    imageFit: 'contain',
    specs: ['2560×1440 QHD', 'IPS Panel', 'USB-C / DP'],
    isMock: true,
  },
];

export const MOCK_RECENTLY_ADDED_PRODUCTS = [
  {
    id: 'surface-laptop-4-05',
    sku: 'SZ-LAP-SL4I5',
    brand: 'Microsoft',
    model: 'Surface Laptop 4',
    name: 'Microsoft Surface Laptop 4 — 13.5" Aluminum Ultrabook',
    category: 'laptops',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 34900,
    stock: 3,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: laptopUltrabookPhoto,
    imageFit: 'contain',
    specs: ['Core i5-1145G7', '16GB RAM', '256GB SSD'],
    isMock: true,
  },
  {
    id: 'kioxia-nvme-512-06',
    sku: 'SZ-SSD-KX512',
    brand: 'Kioxia',
    model: 'XG Series PCIe Gen4',
    name: 'Kioxia 512GB M.2 2280 PCIe Gen4x4 NVMe SSD',
    category: 'ram-storage',
    condition: PRODUCT_CONDITIONS.EXCELLENT,
    price: 3850,
    stock: 9,
    status: AVAILABILITY_STATES.AVAILABLE,
    image: ssdNvmePhoto,
    imageFit: 'contain',
    specs: ['512GB NVMe', 'PCIe Gen4x4', 'SMART Checked'],
    isMock: true,
  },
  {
    id: 'logitech-mx-3s-07',
    sku: 'SZ-PER-MX3S',
    brand: 'Logitech',
    model: 'MX Master 3S',
    name: 'Logitech MX Master 3S Wireless Ergonomic Mouse',
    category: 'keyboards-mouse',
    condition: PRODUCT_CONDITIONS.GOOD,
    price: 5200,
    stock: 2,
    status: AVAILABILITY_STATES.LOW_STOCK,
    image: mouseMxPhoto,
    imageFit: 'contain',
    specs: ['8000 DPI', 'MagSpeed Wheel', 'USB-C / BT'],
    isMock: true,
  },
  {
    id: 'tb4-aluminum-dock-08',
    sku: 'SZ-ACC-TB4HUB',
    brand: 'SpecZero Accessories',
    model: 'TB4 Aluminum Hub',
    name: 'Brushed Aluminum Thunderbolt 4 Multi-Port Hub Dock',
    category: 'accessories',
    condition: PRODUCT_CONDITIONS.FAIR,
    price: 4950,
    stock: 1,
    status: AVAILABILITY_STATES.LOW_STOCK,
    image: dockTb4Photo,
    isCutout: true,
    imageFit: 'contain',
    specs: ['Thunderbolt 4', '4K Display Out', 'USB-C PD'],
    isMock: true,
  },
];

/**
 * Clearly marked development placeholders — NOT presented as real customer reviews.
 */
export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'placeholder-review-1',
    isPlaceholder: true,
    slotLabel: 'Placeholder Review Slot #1',
    category: 'Business Laptops',
    quote:
      '[Placeholder copy] Verified customer feedback on laptop inspection accuracy, condition grade clarity, and delivery packaging will appear here once live order reviews are collected.',
    authorPlaceholder: 'Customer Name Placeholder',
    rolePlaceholder: 'Verified Buyer · Category Placeholder',
  },
  {
    id: 'placeholder-review-2',
    isPlaceholder: true,
    slotLabel: 'Placeholder Review Slot #2',
    category: 'Components & Upgrades',
    quote:
      '[Placeholder copy] Verified customer feedback on second-hand RAM, SSD, and GPU reliability and transparent grading will populate from the review service once integrated.',
    authorPlaceholder: 'Customer Name Placeholder',
    rolePlaceholder: 'Verified Buyer · Category Placeholder',
  },
  {
    id: 'placeholder-review-3',
    isPlaceholder: true,
    slotLabel: 'Placeholder Review Slot #3',
    category: 'Office Monitors & Gear',
    quote:
      '[Placeholder copy] Verified feedback from individual buyers and small teams purchasing refurbished office setups will be displayed in this layout slot.',
    authorPlaceholder: 'Customer Name Placeholder',
    rolePlaceholder: 'Verified Buyer · Category Placeholder',
  },
];
