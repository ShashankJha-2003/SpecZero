export const PRODUCT_CONDITIONS = {
  EXCELLENT: 'Excellent',
  GOOD: 'Good',
  FAIR: 'Fair',
};

export const CONDITION_CONFIG = {
  [PRODUCT_CONDITIONS.EXCELLENT]: {
    key: 'Excellent',
    label: 'Excellent',
    gradeCode: 'Grade A',
    shortSummary: 'Near-new cosmetic finish, 100% bench-verified',
    description:
      'Minimal to no visible wear on chassis or screen. Passes full thermal, load, storage, and port diagnostics.',
    classes: 'bg-condition-excellent-bg text-condition-excellent-text border-condition-excellent-border',
    dotClass: 'bg-status-success',
  },
  [PRODUCT_CONDITIONS.GOOD]: {
    key: 'Good',
    label: 'Good',
    gradeCode: 'Grade B',
    shortSummary: 'Light cosmetic wear, 100% bench-verified',
    description:
      'Minor surface scuffs or subtle signs of prior office use. Clean display and 100% functionally verified hardware.',
    classes: 'bg-condition-good-bg text-condition-good-text border-condition-good-border',
    dotClass: 'bg-brand-cobalt',
  },
  [PRODUCT_CONDITIONS.FAIR]: {
    key: 'Fair',
    label: 'Fair',
    gradeCode: 'Grade C',
    shortSummary: 'Visible cosmetic wear, maximum value, fully tested',
    description:
      'Noticeable cosmetic scratches or exterior marks priced for value. Zero functional defects; covered by testing warranty.',
    classes: 'bg-condition-fair-bg text-condition-fair-text border-condition-fair-border',
    dotClass: 'bg-status-warning',
  },
};

export const AVAILABILITY_STATES = {
  AVAILABLE: 'available',
  LOW_STOCK: 'low_stock',
  RESERVED: 'reserved',
  SOLD: 'sold',
};
