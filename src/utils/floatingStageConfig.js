/**
 * Category-specific Floating Product Gallery posture, proportion, lighting, and motion config.
 * Adapts visual presentation per hardware type without forcing identical framing across categories.
 */

const CATEGORY_STAGE_CONFIGS = {
  laptops: {
    key: 'laptops',
    // Slightly angled floating laptop showcase
    poseClass:
      '-rotate-[3.5deg] group-hover:-translate-y-2.5 group-hover:-rotate-[0.75deg] group-hover:scale-[1.065]',
    cutoutSizeClass: 'max-h-[84%] max-w-[90%]',
    photoFrameClass: 'h-[78%] w-[88%] rounded-[18px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 68% 60% at 50% 52%, rgba(57, 132, 255, 0.16) 0%, rgba(180, 196, 220, 0.08) 46%, transparent 74%)',
    spotlightHover:
      'radial-gradient(ellipse 76% 68% at 50% 48%, rgba(57, 132, 255, 0.28) 0%, rgba(32, 197, 232, 0.14) 48%, transparent 76%)',
    shadowWidthClass: 'w-[76%]',
    driftDuration: '6.2s',
  },
  'graphics-cards': {
    key: 'graphics-cards',
    // Dynamic sporty angled GPU presentation
    poseClass:
      '-rotate-[5.5deg] group-hover:-translate-y-3 group-hover:-rotate-[1.5deg] group-hover:scale-[1.08]',
    cutoutSizeClass: 'max-h-[82%] max-w-[88%]',
    photoFrameClass: 'h-[78%] w-[88%] rounded-[18px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 70% 58% at 52% 50%, rgba(57, 132, 255, 0.22) 0%, rgba(32, 197, 232, 0.11) 46%, transparent 74%)',
    spotlightHover:
      'radial-gradient(ellipse 78% 66% at 52% 46%, rgba(57, 132, 255, 0.34) 0%, rgba(32, 197, 232, 0.20) 48%, transparent 76%)',
    shadowWidthClass: 'w-[74%]',
    driftDuration: '5.5s',
  },
  monitors: {
    key: 'monitors',
    // Large widescreen display-focused floating composition
    poseClass:
      'rotate-0 group-hover:-translate-y-2.5 group-hover:scale-[1.05]',
    cutoutSizeClass: 'max-h-[88%] max-w-[94%]',
    photoFrameClass: 'h-[84%] w-[94%] rounded-[16px]',
    useFeatheredMask: false,
    isDisplayPanel: true,
    spotlightRest:
      'radial-gradient(ellipse 80% 62% at 50% 48%, rgba(32, 197, 232, 0.18) 0%, rgba(57, 132, 255, 0.11) 48%, transparent 76%)',
    spotlightHover:
      'radial-gradient(ellipse 88% 70% at 50% 46%, rgba(32, 197, 232, 0.30) 0%, rgba(57, 132, 255, 0.18) 50%, transparent 78%)',
    shadowWidthClass: 'w-[80%]',
    driftDuration: '6.8s',
  },
  desktops: {
    key: 'desktops',
    // Tall tower-oriented grounded floating composition
    poseClass:
      'rotate-[1.5deg] group-hover:-translate-y-2.5 group-hover:rotate-0 group-hover:scale-[1.06]',
    cutoutSizeClass: 'max-h-[90%] max-w-[82%]',
    photoFrameClass: 'h-[84%] w-[82%] rounded-[18px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 62% 68% at 50% 52%, rgba(57, 132, 255, 0.16) 0%, rgba(146, 155, 170, 0.10) 46%, transparent 74%)',
    spotlightHover:
      'radial-gradient(ellipse 70% 74% at 50% 48%, rgba(57, 132, 255, 0.28) 0%, rgba(184, 192, 204, 0.15) 48%, transparent 76%)',
    shadowWidthClass: 'w-[66%]',
    driftDuration: '6.6s',
  },
  'ram-storage': {
    key: 'ram-storage',
    // Compact precision component showcase
    poseClass:
      '-rotate-[6.5deg] group-hover:-translate-y-2.5 group-hover:-rotate-[2deg] group-hover:scale-[1.09]',
    cutoutSizeClass: 'max-h-[76%] max-w-[82%]',
    photoFrameClass: 'h-[74%] w-[82%] rounded-[16px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 64% 54% at 50% 50%, rgba(32, 197, 232, 0.20) 0%, rgba(57, 132, 255, 0.12) 45%, transparent 72%)',
    spotlightHover:
      'radial-gradient(ellipse 74% 64% at 50% 48%, rgba(32, 197, 232, 0.32) 0%, rgba(57, 132, 255, 0.20) 48%, transparent 75%)',
    shadowWidthClass: 'w-[62%]',
    driftDuration: '5.4s',
  },
  'keyboards-mouse': {
    key: 'keyboards-mouse',
    // Sleek angled peripheral showcase
    poseClass:
      '-rotate-[4.5deg] group-hover:-translate-y-2.5 group-hover:-rotate-[1deg] group-hover:scale-[1.075]',
    cutoutSizeClass: 'max-h-[78%] max-w-[86%]',
    photoFrameClass: 'h-[76%] w-[86%] rounded-[16px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 68% 56% at 50% 52%, rgba(146, 155, 170, 0.16) 0%, rgba(57, 132, 255, 0.12) 46%, transparent 74%)',
    spotlightHover:
      'radial-gradient(ellipse 76% 64% at 50% 48%, rgba(57, 132, 255, 0.25) 0%, rgba(32, 197, 232, 0.14) 48%, transparent 76%)',
    shadowWidthClass: 'w-[70%]',
    driftDuration: '6.0s',
  },
  accessories: {
    key: 'accessories',
    // Compact sculptural accessory showcase
    poseClass:
      'rotate-[3deg] group-hover:-translate-y-2.5 group-hover:rotate-0 group-hover:scale-[1.075]',
    cutoutSizeClass: 'max-h-[76%] max-w-[82%]',
    photoFrameClass: 'h-[76%] w-[84%] rounded-[18px]',
    useFeatheredMask: true,
    spotlightRest:
      'radial-gradient(ellipse 64% 56% at 50% 52%, rgba(32, 197, 232, 0.15) 0%, rgba(146, 155, 170, 0.10) 46%, transparent 74%)',
    spotlightHover:
      'radial-gradient(ellipse 72% 64% at 50% 48%, rgba(32, 197, 232, 0.26) 0%, rgba(57, 132, 255, 0.16) 48%, transparent 76%)',
    shadowWidthClass: 'w-[66%]',
    driftDuration: '5.8s',
  },
};

const ICON_TO_CATEGORY = {
  laptop: 'laptops',
  desktop: 'desktops',
  monitor: 'monitors',
  gpu: 'graphics-cards',
  ram: 'ram-storage',
  storage: 'ram-storage',
  keyboard: 'keyboards-mouse',
  mouse: 'keyboards-mouse',
  accessories: 'accessories',
};

export function resolveFloatingStageConfig(categoryOrSlug = '', iconKey = '') {
  const normalized = String(categoryOrSlug || '').toLowerCase().trim();
  if (CATEGORY_STAGE_CONFIGS[normalized]) {
    return CATEGORY_STAGE_CONFIGS[normalized];
  }
  if (normalized.includes('laptop') || normalized.includes('notebook')) {
    return CATEGORY_STAGE_CONFIGS.laptops;
  }
  if (normalized.includes('gpu') || normalized.includes('graphic')) {
    return CATEGORY_STAGE_CONFIGS['graphics-cards'];
  }
  if (normalized.includes('monitor') || normalized.includes('display')) {
    return CATEGORY_STAGE_CONFIGS.monitors;
  }
  if (normalized.includes('desktop') || normalized.includes('tower') || normalized.includes('workstation')) {
    return CATEGORY_STAGE_CONFIGS.desktops;
  }
  if (normalized.includes('ram') || normalized.includes('ssd') || normalized.includes('hdd') || normalized.includes('storage')) {
    return CATEGORY_STAGE_CONFIGS['ram-storage'];
  }
  if (normalized.includes('keyboard') || normalized.includes('mouse') || normalized.includes('peripheral')) {
    return CATEGORY_STAGE_CONFIGS['keyboards-mouse'];
  }
  if (normalized.includes('accessor') || normalized.includes('dock') || normalized.includes('hub')) {
    return CATEGORY_STAGE_CONFIGS.accessories;
  }

  const mappedIcon = ICON_TO_CATEGORY[String(iconKey || '').toLowerCase().trim()];
  if (mappedIcon && CATEGORY_STAGE_CONFIGS[mappedIcon]) {
    return CATEGORY_STAGE_CONFIGS[mappedIcon];
  }

  return CATEGORY_STAGE_CONFIGS.laptops;
}

/**
 * Deterministic staggered phase index (0..3) so neighbouring floating hardware
 * pieces drift gently out-of-sync without requiring positional props.
 */
export function getFloatPhaseClass(seed = '') {
  const text = String(seed || 'speczero');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 4;
  }
  return `floating-phase-${Math.abs(hash) % 4}`;
}
