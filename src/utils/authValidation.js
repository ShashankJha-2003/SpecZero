const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^[6-9]\d{9}$/;
const PINCODE_REGEX = /^[1-9]\d{5}$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

/**
 * Validates standard 10-digit Indian mobile numbers (accepts optional +91 / spaces / hyphens).
 */
export function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidPhone(raw) {
  return PHONE_DIGITS_REGEX.test(normalizeIndianPhone(raw));
}

export function isValidPincode(raw) {
  return PINCODE_REGEX.test(String(raw || '').trim());
}

/**
 * Evaluates password strength across length, case variety, digits, and symbols.
 * Returns score 0..4, label, visual bar color token, and unmet checklist rules.
 */
export function evaluatePasswordStrength(password = '') {
  const value = String(password || '');
  const checks = {
    minLength: value.length >= 8,
    hasUpper: /[A-Z]/.test(value),
    hasLower: /[a-z]/.test(value),
    hasNumber: /\d/.test(value),
    hasSymbol: /[^A-Za-z0-9]/.test(value),
  };

  if (!value) {
    return {
      score: 0,
      label: 'Enter a password',
      colorClass: 'bg-white/15',
      textClass: 'text-ink-muted',
      checks,
      isAcceptable: false,
    };
  }

  let passed = 0;
  if (checks.minLength) passed += 1;
  if (checks.hasUpper && checks.hasLower) passed += 1;
  if (checks.hasNumber) passed += 1;
  if (checks.hasSymbol) passed += 1;

  if (value.length < 8) {
    return {
      score: 1,
      label: 'Too Short',
      colorClass: 'bg-status-error',
      textClass: 'text-status-error',
      checks,
      isAcceptable: false,
    };
  }

  if (passed <= 2) {
    return {
      score: 2,
      label: 'Fair',
      colorClass: 'bg-status-warning',
      textClass: 'text-status-warning',
      checks,
      isAcceptable: false,
    };
  }

  if (passed === 3) {
    return {
      score: 3,
      label: 'Strong',
      colorClass: 'bg-brand-cobalt',
      textClass: 'text-brand-cyan',
      checks,
      isAcceptable: true,
    };
  }

  return {
    score: 4,
    label: 'Very Strong',
    colorClass: 'bg-status-success',
    textClass: 'text-status-success',
    checks,
    isAcceptable: true,
  };
}

export function getCustomerInitials(fullName = '', email = '') {
  const cleaned = String(fullName || '').trim();
  if (cleaned) {
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }
  return String(email || 'SZ').slice(0, 2).toUpperCase();
}
