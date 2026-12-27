import apiClient from './apiClient';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_API !== 'false';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidNewsletterEmail(email) {
  return EMAIL_PATTERN.test(String(email || '').trim());
}

/**
 * Newsletter subscription service boundary.
 * In development mock mode, validates input transparently without pretending
 * the email was persisted to a database.
 */
export const newsletterService = {
  async subscribe(email) {
    const normalizedEmail = String(email || '').trim();
    if (!isValidNewsletterEmail(normalizedEmail)) {
      throw new Error('Please enter a valid email address.');
    }

    if (USE_MOCK_DATA) {
      return {
        stored: false,
        email: normalizedEmail,
        message:
          'Email format validated. Live newsletter subscription storage will activate once backend integration is connected.',
      };
    }

    const response = await apiClient.post('/leads', {
      email: normalizedEmail,
      inquiryType: 'newsletter',
      source: 'customer_website_homepage',
    });

    return {
      stored: true,
      email: normalizedEmail,
      data: response,
      message: 'You are subscribed to inventory restock updates.',
    };
  },
};
