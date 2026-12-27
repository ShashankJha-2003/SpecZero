import { ENV } from './env';

/**
 * Centralized brand configuration (India / INR default).
 * Update values here or via environment variables to rebrand cleanly.
 */
export const BRAND = {
  name: ENV.APP_NAME,
  wordmarkPrimary: ENV.APP_NAME === 'SpecZero' ? 'Spec' : ENV.APP_NAME,
  wordmarkAccent: ENV.APP_NAME === 'SpecZero' ? 'Zero' : '',
  shortMark: 'SZ',
  tagline: ENV.APP_TAGLINE,
  currencyCode: ENV.CURRENCY_CODE,
  currencyLocale: ENV.CURRENCY_LOCALE,
};
