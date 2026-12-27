import apiClient from './apiClient';
import { accountService } from './accountService';

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

function waitBrief(ms = 420) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/**
 * Customer Order Service Boundary.
 * - Production mode (VITE_USE_MOCK_API=false): submits directly to POST /api/v1/orders
 *   and NEVER silently falls back to mock data if the backend fails.
 * - Development mock mode: records an explicitly labelled mock order locally so the
 *   full checkout -> confirmation -> order history flow can be verified end-to-end
 *   without simulating real payment processing.
 */
export const orderService = {
  isMockMode: USE_MOCK_API,

  async createOrder({ customerId, items, address, paymentMethod, pricing, notes = '' }) {
    if (!Array.isArray(items) || items.length === 0) {
      throw { status: 400, message: 'Your cart is empty. Add products before placing an order.' };
    }

    if (!address || !address.fullName || !address.line1 || !address.city || !address.pincode) {
      throw { status: 400, message: 'Please select or enter a complete delivery address.' };
    }

    if (USE_MOCK_API) {
      await waitBrief(420);
      const suffix = String(Math.floor(1000 + Math.random() * 9000));
      const orderNumber = `SZ-2026-${suffix}`;
      const order = {
        id: `ORD-${orderNumber}-${Date.now().toString(36)}`,
        orderNumber,
        date: new Date().toISOString(),
        status: 'Order Recorded (Dev Mock)',
        statusTone: 'info',
        total: Number(pricing?.grandTotal) || 0,
        subtotal: Number(pricing?.subtotal) || 0,
        shipping: Number(pricing?.shipping) || 0,
        tax: Number(pricing?.tax) || 0,
        paymentMethod,
        notes: String(notes || '').trim(),
        shippingCity: `${address.city}, ${address.state}`,
        shippingAddress: { ...address },
        isMock: true,
        items: items.map((item) => ({
          productId: item.id,
          name: item.name,
          condition: item.condition,
          quantity: item.quantity,
          price: item.price,
        })),
      };

      if (customerId) {
        accountService.saveMockOrder(customerId, order);
      }

      return { order, isMock: true };
    }

    const payload = {
      items: items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
      shippingAddress: {
        fullName: address.fullName,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2 || '',
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
      paymentMethod,
      notes: String(notes || '').trim(),
    };

    const res = await apiClient.post('/orders', payload);
    const order = res?.order || res?.data || res;
    return { order, isMock: false };
  },
};
