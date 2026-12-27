import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';

/**
 * Per-product detailed hardware metadata for development mock records.
 * Keeps presentation components 100% decoupled from product data and ensures
 * category-accurate specs, honest condition reports, and realistic descriptions
 * without fabricated certifications or unsupported warranty promises.
 */
const PRODUCT_DETAIL_OVERRIDES = {
  'tp-x1c-gen8-01': {
    specOverrides: {
      processor: 'Intel Core i7-10610U (4-Core, up to 4.9 GHz vPro)',
      ram: '16GB LPDDR3-2133 (Dual-Channel Soldered)',
      storage: '512GB M.2 PCIe NVMe SSD',
      display: '14" Full HD (1920×1080) IPS Anti-Glare, 400 nits',
      graphics: 'Intel UHD Integrated Graphics',
      operatingSystem: 'Windows 11 Pro (Fresh Clean Install)',
      connectivity: 'Wi-Fi 6 (AX201), Bluetooth 5.1, 2× Thunderbolt 3, 2× USB-A, HDMI',
    },
    highlights: [
      'Lightweight carbon-fiber reinforced lid engineered for daily travel',
      'Dual Thunderbolt 3 ports support external 4K displays and USB-C charging',
      'Backlit ThinkPad spill-resistant keyboard with TrackPoint',
      'Clean Windows 11 Pro setup ready for immediate business productivity',
    ],
    suitability: ['Business & Remote Work', 'Software Development', 'Consulting & Travel'],
  },
  'hp-zbook-fury-03': {
    specOverrides: {
      processor: 'Intel Core i7-10850H (6-Core, 12-Thread, up to 5.1 GHz)',
      ram: '32GB DDR4-2933 (Expandable via 4 SODIMM Slots)',
      storage: '1TB PCIe Gen3 NVMe SSD',
      display: '15.6" Full HD (1920×1080) IPS Anti-Glare',
      graphics: 'NVIDIA Quadro T2000 4GB GDDR6',
      operatingSystem: 'Windows 11 Pro for Workstations',
      connectivity: 'Wi-Fi 6, Bluetooth 5.0, 2× Thunderbolt 3, Mini DP, HDMI, RJ-45 LAN',
    },
    highlights: [
      'Dedicated NVIDIA Quadro workstation GPU for CAD and 3D viewports',
      'Tool-less bottom access for easy RAM and dual-M.2 storage expansion',
      'Full-size numeric keypad with crisp backlit typing feedback',
      'Vapor-chamber thermal architecture tested under sustained workload',
    ],
    suitability: ['CAD & Architecture', 'Video Editing', 'Engineering Workloads'],
  },
  'asus-rog-g14-04': {
    specOverrides: {
      processor: 'AMD Ryzen 7 5800HS (8-Core, 16-Thread, up to 4.4 GHz)',
      ram: '16GB DDR4-3200',
      storage: '1TB PCIe NVMe M.2 SSD',
      display: '14" QHD (2560×1440) IPS High-Refresh 120Hz Panel',
      graphics: 'NVIDIA GeForce RTX 3060 6GB GDDR6',
      operatingSystem: 'Windows 11 Home',
      connectivity: 'Wi-Fi 6, Bluetooth 5.1, 2× USB-C (1× DP/PD), 2× USB-A, HDMI 2.0b',
    },
    highlights: [
      '8-core Ryzen 7 paired with RTX 3060 in a compact 14-inch chassis',
      '120Hz anti-glare display verified free of dead pixels and backlight bleed',
      'Dual-fan cooling system cleaned and thermal performance checked',
      'Fast 1TB NVMe drive accommodates modern games and creative suites',
    ],
    suitability: ['Portable Gaming', '3D & Blender', 'Content Creation'],
  },
  'lenovo-p520-ws-02': {
    specOverrides: {
      processor: 'Intel Xeon W-2135 (6-Core, 12-Thread, 3.7 GHz Base / 4.5 GHz Boost)',
      motherboard: 'Lenovo Intel C422 Workstation System Board (8× DIMM Slots)',
      ram: '32GB DDR4-2666 ECC Registered Memory',
      storage: '1TB M.2 PCIe NVMe SSD + Open 3.5" Drive Bays',
      graphicsCard: 'NVIDIA Quadro P2200 5GB GDDR5X (4× DisplayPort)',
      powerSupply: '690W 80+ Platinum Internal Workstation PSU',
    },
    highlights: [
      'Error-Correcting Code (ECC) memory minimizes crashes during long renders',
      'Modular tool-less Flex chassis makes GPU and drive upgrades effortless',
      'High-efficiency 690W PSU supports higher-wattage discrete GPU upgrades',
      'Dual onboard M.2 NVMe slots plus front-accessible USB 3.1 I/O',
    ],
    suitability: ['3D Rendering & CAD', 'Local AI & Compilation', 'Multi-Monitor Workstations'],
  },
  'asus-strix-g15dk-08': {
    specOverrides: {
      processor: 'AMD Ryzen 7 5800X (8-Core, 16-Thread, up to 4.7 GHz)',
      motherboard: 'ASUS B550 ATX Micro-Tower Gaming Motherboard',
      ram: '16GB (2×8GB) DDR4-3200 Dual-Channel',
      storage: '1TB PCIe NVMe M.2 SSD',
      graphicsCard: 'NVIDIA GeForce RTX 3070 8GB GDDR6',
      powerSupply: '700W 80+ Bronze Power Supply Unit',
    },
    highlights: [
      'Balanced 1440p gaming and video-editing desktop tower',
      'Separated thermal chambers keep CPU and GPU airflow unobstructed',
      'Standard ATX upgradability for additional RAM sticks and storage drives',
      'Stress-tested under sustained GPU and multi-core CPU load',
    ],
    suitability: ['1440p High-FPS Gaming', 'Streaming & Video Editing', 'Creative Studio'],
  },
  'pro-27qhd-ips-04': {
    specOverrides: {
      screenSize: '27" Diagonal Active Matrix',
      resolution: 'QHD (2560×1440) @ 109 PPI',
      refreshRate: '60Hz Native',
      panelType: 'IPS Anti-Glare (178°/178° Viewing Angles)',
      connectivity: '1× DisplayPort 1.4, 1× HDMI 1.4, USB-C Hub, 4× USB-A Downstream',
    },
    highlights: [
      'Sharp 2560×1440 QHD resolution offers generous multitasking screen real estate',
      'Ergonomic stand supports height, tilt, swivel, and 90° vertical pivot',
      'IPS panel delivers consistent viewing angles for coding and spreadsheets',
      'Value-priced Grade C unit with clear cosmetic disclosure on rear housing',
    ],
    suitability: ['Programming & Spreadsheets', 'Dual-Monitor Desk', 'Design & Editing'],
  },
  'samsung-s27a800-10': {
    specOverrides: {
      screenSize: '27" Borderless Flat Display',
      resolution: '4K UHD (3840×2160) @ 163 PPI',
      refreshRate: '60Hz Native',
      panelType: 'IPS with HDR10 Support',
      connectivity: 'USB-C (90W PD), DisplayPort 1.2, HDMI 2.0, USB 3.0 Hub',
    },
    highlights: [
      'Crisp 4K UHD pixel density ideal for sharp typography and high-res timelines',
      'Single-cable USB-C video and laptop charging simplifies desk cabling',
      'Zero dead pixels or panel pressure marks observed during bench check',
      'Height-adjustable pivot stand included with power cable',
    ],
    suitability: ['4K Content Review', 'Software Engineering', 'USB-C Laptop Docking'],
  },
  'nvidia-rtx-3070-03': {
    specOverrides: {
      gpuChipset: 'NVIDIA GA104 (5888 CUDA Cores, Ampere Architecture)',
      vram: '8GB GDDR6 (256-bit Bus)',
      memoryType: 'GDDR6 @ 14 Gbps',
      interface: 'PCI Express 4.0 ×16 (3× DisplayPort 1.4a, 1× HDMI 2.1)',
      powerRequirements: '220W TGP · 650W Recommended System PSU (12-Pin Adapter)',
    },
    highlights: [
      'Flow-through dual-axial Founders Edition cooler cleaned of dust buildup',
      'Hardware ray-tracing and DLSS acceleration for 1440p gaming and Blender',
      'VRAM and core clocks verified stable under continuous thermal load',
      'All four video outputs (3× DP, 1× HDMI 2.1) checked for clean signal',
    ],
    suitability: ['1440p Gaming', 'GPU Rendering & Blender', 'Desktop Workstation Upgrade'],
  },
  'nvidia-rtx-a4000-13': {
    specOverrides: {
      gpuChipset: 'NVIDIA GA104 Workstation (6144 CUDA Cores, 192 Tensor Cores)',
      vram: '16GB GDDR6 with ECC',
      memoryType: 'GDDR6 ECC (256-bit Bus)',
      interface: 'PCI Express 4.0 ×16 · 4× DisplayPort 1.4a',
      powerRequirements: '140W Max Board Power · Single 6-Pin PCIe Connector',
    },
    highlights: [
      '16GB ECC VRAM handles large AI models, 3D assemblies, and 4K video layers',
      'Compact single-slot blower profile fits dense workstation towers cleanly',
      'Low 140W power draw runs reliably on standard workstation power supplies',
      'Quad DisplayPort 1.4a drives up to four 4K monitors simultaneously',
    ],
    suitability: ['Local AI & ML Inference', 'CAD & Simulation', 'Multi-Display Workstations'],
  },
  'amd-rx6600-15': {
    specOverrides: {
      gpuChipset: 'AMD Navi 23 (1792 Stream Processors, RDNA 2)',
      vram: '8GB GDDR6 (128-bit Bus)',
      memoryType: 'GDDR6 @ 14 Gbps',
      interface: 'PCI Express 4.0 ×8 · 3× DisplayPort 1.4, 1× HDMI 2.1',
      powerRequirements: '132W TBP · Single 8-Pin PCIe Connector (450W+ PSU)',
    },
    highlights: [
      'Low-wattage 132W card suitable for compact and mid-range desktop PSUs',
      'Compact dual-fan shroud fits easily in micro-ATX cases',
      'Checked across sustained 1080p workload testing prior to reservation',
    ],
    suitability: ['1080p Gaming', 'Compact PC Builds', 'Budget GPU Upgrade'],
  },
};

function buildGalleryImages(product) {
  const rawImages = Array.isArray(product.images) && product.images.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  if (rawImages.length === 0) return [];

  const gallery = rawImages.map((src, idx) => ({
    id: `${product.id}-img-${idx}`,
    src,
    alt: `${product.name} — ${idx === 0 ? 'Primary view' : `Alternate view ${idx + 1}`}`,
    label: idx === 0 ? 'Primary View' : `View ${idx + 1}`,
    objectPosition: 'center center',
    previewScale: 1,
    isDetailCrop: false,
  }));

  // Provide focused detail views from the same authentic hardware photo when only 1–2 unique files exist
  const baseSrc = rawImages[0];
  if (gallery.length < 3) {
    gallery.push({
      id: `${product.id}-detail-a`,
      src: baseSrc,
      alt: `${product.name} — Close-up chassis & finish inspection crop`,
      label: 'Detail Crop',
      objectPosition: '32% 45%',
      previewScale: 1.32,
      isDetailCrop: true,
    });
  }
  if (gallery.length < 3) {
    gallery.push({
      id: `${product.id}-detail-b`,
      src: baseSrc,
      alt: `${product.name} — Hardware profile & port-side close-up`,
      label: 'Profile Close-Up',
      objectPosition: '70% 58%',
      previewScale: 1.38,
      isDetailCrop: true,
    });
  }

  return gallery;
}

function buildTechnicalSpecs(product) {
  const s = product.specifications || {};
  const o = PRODUCT_DETAIL_OVERRIDES[product.id]?.specOverrides || {};

  switch (product.category) {
    case 'laptops':
      return [
        { key: 'processor', label: 'Processor', value: o.processor || s.processor || 'Not specified' },
        { key: 'ram', label: 'RAM', value: o.ram || s.ram || 'Not specified' },
        { key: 'storage', label: 'Storage', value: o.storage || s.storage || 'Not specified' },
        {
          key: 'display',
          label: 'Display',
          value: o.display || (s.screenSize ? `${s.screenSize} Anti-Glare Display` : 'Not specified'),
        },
        { key: 'graphics', label: 'Graphics', value: o.graphics || s.graphics || 'Integrated' },
        {
          key: 'operatingSystem',
          label: 'Operating System',
          value: o.operatingSystem || 'Windows 11 Pro (Clean OS Install)',
        },
        {
          key: 'connectivity',
          label: 'Connectivity',
          value: o.connectivity || 'Wi-Fi, Bluetooth, USB-C / USB-A, HDMI',
        },
      ];

    case 'desktops':
      return [
        { key: 'processor', label: 'Processor', value: o.processor || s.processor || 'Not specified' },
        {
          key: 'motherboard',
          label: 'Motherboard',
          value: o.motherboard || `${product.brand} Enterprise Desktop System Board`,
        },
        { key: 'ram', label: 'RAM', value: o.ram || s.ram || 'Not specified' },
        { key: 'storage', label: 'Storage', value: o.storage || s.storage || 'Not specified' },
        {
          key: 'graphicsCard',
          label: 'Graphics Card',
          value: o.graphicsCard || s.graphics || 'Integrated Graphics',
        },
        {
          key: 'powerSupply',
          label: 'Power Supply',
          value: o.powerSupply || 'Internal OEM Efficiency-Rated PSU',
        },
      ];

    case 'monitors':
      return [
        { key: 'screenSize', label: 'Screen Size', value: o.screenSize || s.screenSize || 'Not specified' },
        { key: 'resolution', label: 'Resolution', value: o.resolution || s.resolution || 'Not specified' },
        {
          key: 'refreshRate',
          label: 'Refresh Rate',
          value: o.refreshRate || (product.specs?.some((x) => x.includes('144Hz')) ? '144Hz' : '60Hz Native'),
        },
        { key: 'panelType', label: 'Panel Type', value: o.panelType || s.panelType || 'Not specified' },
        {
          key: 'connectivity',
          label: 'Connectivity',
          value: o.connectivity || 'DisplayPort, HDMI',
        },
      ];

    case 'graphics-cards':
      return [
        {
          key: 'gpuChipset',
          label: 'GPU Chipset',
          value: o.gpuChipset || `${s.gpuManufacturer || product.brand} ${product.model}`,
        },
        { key: 'vram', label: 'VRAM', value: o.vram || s.vram || 'Not specified' },
        { key: 'memoryType', label: 'Memory Type', value: o.memoryType || s.memoryType || 'GDDR6' },
        {
          key: 'interface',
          label: 'Interface',
          value: o.interface || 'PCI Express 4.0 ×16 (DisplayPort / HDMI)',
        },
        {
          key: 'powerRequirements',
          label: 'Power Requirements',
          value: o.powerRequirements || 'External PCIe Power · 550W+ System PSU Recommended',
        },
      ];

    case 'ram-storage':
      if (product.subcategory === 'ram') {
        return [
          { key: 'capacity', label: 'Capacity', value: o.capacity || s.capacity || 'Not specified' },
          {
            key: 'ddrGeneration',
            label: 'DDR Generation',
            value: o.ddrGeneration || s.ddrGeneration || 'Not specified',
          },
          { key: 'frequency', label: 'Frequency', value: o.frequency || s.frequency || 'Not specified' },
          {
            key: 'formFactor',
            label: 'Form Factor',
            value: o.formFactor || '288-Pin Desktop UDIMM',
          },
        ];
      }
      return [
        { key: 'capacity', label: 'Capacity', value: o.capacity || s.capacity || 'Not specified' },
        { key: 'interface', label: 'Interface', value: o.interface || s.interface || 'Not specified' },
        {
          key: 'formFactor',
          label: 'Form Factor',
          value: o.formFactor || s.formFactor || 'Not specified',
        },
      ];

    default:
      return Object.entries(s).map(([key, value]) => ({
        key,
        label: key
          .replace(/([A-Z])/g, ' $1')
          .replace(/^./, (char) => char.toUpperCase()),
        value: String(value),
      }));
  }
}

function buildConditionReport(product) {
  const condition = product.condition || PRODUCT_CONDITIONS.GOOD;
  const meta = CONDITION_CONFIG[condition] || CONDITION_CONFIG[PRODUCT_CONDITIONS.GOOD];

  const isExcellent = condition === PRODUCT_CONDITIONS.EXCELLENT;
  const isFair = condition === PRODUCT_CONDITIONS.FAIR;

  const cosmeticRow = {
    id: 'cosmetic',
    area: 'Cosmetic Condition',
    status: isExcellent ? 'verified' : 'noted',
    statusLabel: isExcellent ? 'Clean Finish' : isFair ? 'Visible Wear Noted' : 'Light Wear Noted',
    detail: isExcellent
      ? 'Clean exterior housing with minimal to no visible marks under normal lighting.'
      : isFair
        ? 'Noticeable exterior scuffs or minor chassis scratches consistent with Grade C value pricing; structurally sound.'
        : 'Minor surface micro-scuffs from previous office usage; no dents or cracks.',
  };

  const checks = [cosmeticRow];

  if (product.category === 'laptops') {
    checks.push(
      {
        id: 'screen',
        area: 'Screen Condition',
        status: isFair ? 'noted' : 'verified',
        statusLabel: isFair ? 'Minor Blemish Noted' : 'Verified Clear',
        detail: isFair
          ? 'Readable panel with faint keyboard imprint visible only when powered off; no dead pixel clusters.'
          : 'Uniform brightness with no dead pixels, pressure spots, or cracks observed.',
      },
      {
        id: 'keyboard',
        area: 'Keyboard Condition',
        status: isExcellent ? 'verified' : 'noted',
        statusLabel: isExcellent ? 'Verified Crisp' : 'Light Key Shine',
        detail: isExcellent
          ? 'All keys register accurately with clean matte keycaps and smooth trackpad response.'
          : 'Every key and trackpad gesture responds accurately; slight cosmetic shine on frequently used keys.',
      },
      {
        id: 'battery',
        area: 'Battery Condition',
        status: isFair ? 'noted' : product.stock === 0 ? 'pending' : 'verified',
        statusLabel: isFair
          ? 'Reduced Capacity Noted'
          : product.stock === 0
            ? 'Not Recorded (Sold Unit)'
            : 'Healthy Charge Retention',
        detail: isFair
          ? 'Holds a working charge suitable for desk use; reduced wear-cycle capacity compared to new battery.'
          : product.stock === 0
            ? 'Final per-unit battery health log is archived after unit dispatch.'
            : 'Tested for stable charging and healthy battery discharge cycle above bench threshold.',
      },
      {
        id: 'ports',
        area: 'Port Functionality',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'USB-C/Thunderbolt, USB-A, display output, audio jack, and charging port verified functional.',
      },
      {
        id: 'connectivity',
        area: 'Connectivity',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Dual-band Wi-Fi and Bluetooth pairing checked for stable signal retention.',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: 'verified',
        statusLabel: 'Bench Checked',
        detail: 'CPU thermals, fan acoustics, RAM diagnostics, and SSD SMART health verified prior to listing.',
      }
    );
  } else if (product.category === 'desktops') {
    checks.push(
      {
        id: 'ports',
        area: 'Port Functionality',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Front and rear USB ports, display outputs, audio jacks, and Gigabit Ethernet tested.',
      },
      {
        id: 'connectivity',
        area: 'Connectivity',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Wired Ethernet link stability verified (wireless adapter noted only when listed in specs).',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: 'verified',
        statusLabel: 'Bench Checked',
        detail: 'PSU voltage stability, cooling fans, memory slots, and storage drive checked under sustained load.',
      }
    );
  } else if (product.category === 'monitors') {
    checks.push(
      {
        id: 'screen',
        area: 'Screen Condition',
        status: isFair ? 'noted' : 'verified',
        statusLabel: isFair ? 'Minor Anti-Glare Mark' : 'Verified Clear',
        detail: isFair
          ? 'Faint hairline mark on anti-glare coat near outer bezel; invisible during normal bright desktop use.'
          : 'Panel inspected across solid RGB/white patterns for uniformity and clean pixel health.',
      },
      {
        id: 'ports',
        area: 'Port Functionality',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'DisplayPort, HDMI, and integrated USB ports (where present) verified for stable signal.',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: 'verified',
        statusLabel: 'Bench Checked',
        detail: 'OSD controls, stand adjustment mechanics, and backlight stability checked.',
      }
    );
  } else if (product.category === 'graphics-cards') {
    checks.push(
      {
        id: 'ports',
        area: 'Port Functionality',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'PCIe gold contacts clean; all DisplayPort and HDMI display outputs tested.',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: product.stock === 0 ? 'pending' : 'verified',
        statusLabel: product.stock === 0 ? 'Archived (Reserved)' : 'Thermal & Load Checked',
        detail:
          product.stock === 0
            ? 'Unit is currently reserved; live bench sheet archived with active order hold.'
            : 'Checked under sustained GPU stress test for temperatures, fan bearings, and artifact-free VRAM.',
      }
    );
  } else if (product.category === 'ram-storage') {
    checks.push(
      {
        id: 'ports',
        area: 'Port / Connector Condition',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Contact pins and connector interface visually inspected and cleaned.',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: 'verified',
        statusLabel: 'Diagnostics Checked',
        detail:
          product.subcategory === 'ram'
            ? 'Passed multi-pass memory diagnostic check with zero reported errors.'
            : 'Securely wiped and verified via SMART health attributes and read/write verification.',
      }
    );
  } else {
    if (product.subcategory === 'keyboards' || product.subcategory === 'combos') {
      checks.push({
        id: 'keyboard',
        area: 'Keyboard / Switch Condition',
        status: 'verified',
        statusLabel: 'Key-Tested',
        detail: 'Cleaned and verified across every key switch actuation with no chatter or stuck keys.',
      });
    }
    checks.push(
      {
        id: 'ports',
        area: 'Port / Cable Integrity',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Connectors, cable strain reliefs, and charging/data ports inspected for tight fit.',
      },
      {
        id: 'connectivity',
        area: 'Connectivity',
        status: 'verified',
        statusLabel: 'Verified',
        detail: 'Wired or wireless pairing checked for reliable host recognition.',
      },
      {
        id: 'functional',
        area: 'Functional Inspection',
        status: 'verified',
        statusLabel: 'Bench Checked',
        detail: 'Sanitized and functionally tested on desktop and laptop host systems.',
      }
    );
  }

  return {
    grade: meta.label,
    gradeCode: meta.gradeCode,
    summary: meta.shortSummary,
    gradeDescription: meta.description,
    recordSource: 'Mock Unit Inspection Record (Replaced by CRM Bench Sheet via API)',
    checks,
  };
}

function buildDescriptionDetails(product) {
  const override = PRODUCT_DETAIL_OVERRIDES[product.id];

  const defaultSuitabilityByCategory = {
    laptops: ['Office & Productivity', 'Remote Work', 'Students & Developers'],
    desktops: ['Office Workstations', 'Multitasking', 'Expandable PC Setups'],
    monitors: ['Dual-Screen Productivity', 'Coding & Documents', 'Home & Studio Desk'],
    'graphics-cards': ['Desktop PC Upgrade', 'Gaming & 3D Rendering', 'Multi-Monitor Output'],
    'ram-storage': ['Laptop / Desktop Upgrade', 'Faster Boot & Multitasking', 'Data Storage'],
    'keyboards-mouse': ['Daily Typing & Coding', 'Ergonomic Desk Setup', 'Office & Study'],
    accessories: ['Single-Cable Desk Setup', 'Display Connectivity', 'Workspace Expansion'],
  };

  const defaultHighlights = [
    `${product.brand} ${product.model} individually inspected and assigned ${product.condition} physical grading`,
    ...(product.specs || []).map((spec) => `Configured with ${spec} for dependable day-to-day performance`),
  ].slice(0, 4);

  return {
    overview: product.description,
    highlights: override?.highlights || defaultHighlights,
    suitability:
      override?.suitability ||
      defaultSuitabilityByCategory[product.category] || ['Everyday Computing'],
    importantNotes: [
      'Stock count reflects individually checked pre-owned units currently available.',
      'Original retail boxes are usually not included; hardware ships in protective anti-static packaging.',
      'Physical condition matches the Grade A, B, or C report listed on this page.',
    ],
  };
}

/**
 * Enriches a raw product record into a full Product Details view model
 * while preserving all original properties for ProductCard / Cart compatibility.
 */
export function enrichProductDetails(product) {
  if (!product) return null;
  return {
    ...product,
    galleryImages: buildGalleryImages(product),
    technicalSpecs: buildTechnicalSpecs(product),
    conditionReport: buildConditionReport(product),
    descriptionDetails: buildDescriptionDetails(product),
  };
}
