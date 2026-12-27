export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'SpecZero',
  APP_TAGLINE: import.meta.env.VITE_APP_TAGLINE || 'Bench-Tested Computers & Components',
  CURRENCY_CODE: import.meta.env.VITE_CURRENCY_CODE || 'INR',
  CURRENCY_LOCALE: import.meta.env.VITE_CURRENCY_LOCALE || 'en-IN',
};
