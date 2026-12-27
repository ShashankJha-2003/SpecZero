import apiClient from './apiClient';

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';
const ADDRESS_KEY_PREFIX = 'ironspec_customer_addresses_v1_';
const ORDERS_KEY_PREFIX = 'speczero_customer_orders_v1_';

/**
 * Clearly marked development mock order history fixtures for the demo customer.
 * Replaced by live GET /api/v1/orders when VITE_USE_MOCK_API=false.
 */
const MOCK_DEMO_ORDERS = [
  {
    id: 'ORD-SZ-2026-1048',
    orderNumber: 'SZ-2026-1048',
    date: '2026-12-18T11:20:00.000Z',
    status: 'Delivered',
    statusTone: 'success',
    total: 42500,
    isMock: true,
    shippingCity: 'Bengaluru, Karnataka',
    items: [
      {
        productId: 'tp-x1c-gen8-01',
        name: 'Lenovo ThinkPad X1 Carbon Gen 8 — 14" FHD Business Laptop',
        condition: 'Excellent',
        quantity: 1,
        price: 42500,
      },
    ],
  },
  {
    id: 'ORD-SZ-2026-1092',
    orderNumber: 'SZ-2026-1092',
    date: '2026-12-23T16:45:00.000Z',
    status: 'In Transit',
    statusTone: 'info',
    total: 9050,
    isMock: true,
    shippingCity: 'Bengaluru, Karnataka',
    items: [
      {
        productId: 'kioxia-nvme-512-06',
        name: 'Kioxia 512GB M.2 2280 PCIe Gen4x4 NVMe SSD',
        condition: 'Excellent',
        quantity: 1,
        price: 3850,
      },
      {
        productId: 'logitech-mx-3s-07',
        name: 'Logitech MX Master 3S Wireless Ergonomic Mouse',
        condition: 'Good',
        quantity: 1,
        price: 5200,
      },
    ],
  },
];

const SEEDED_DEMO_ADDRESSES = [
  {
    id: 'addr-demo-home',
    label: 'Home',
    fullName: 'Aarav Sharma',
    phone: '9876543210',
    line1: '42 Indiranagar 12th Main Road',
    line2: 'Near Metro Station',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
    isMock: true,
  },
];

function addressKey(customerId) {
  return `${ADDRESS_KEY_PREFIX}${customerId}`;
}

function ordersKey(customerId) {
  return `${ORDERS_KEY_PREFIX}${customerId}`;
}

function readStoredMockOrders(customerId) {
  if (!customerId) return [];
  try {
    const raw = window.localStorage.getItem(ordersKey(customerId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const accountService = {
  getAddresses(customerId) {
    if (!customerId) return [];
    try {
      const raw = window.localStorage.getItem(addressKey(customerId));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fall through cleanly
    }
    return customerId === 'cust-demo-01' ? [...SEEDED_DEMO_ADDRESSES] : [];
  },

  saveAddresses(customerId, addresses) {
    if (!customerId) return;
    try {
      window.localStorage.setItem(addressKey(customerId), JSON.stringify(addresses));
    } catch {
      // Ignore storage quota issues
    }
  },

  saveMockOrder(customerId, order) {
    if (!customerId || !order?.id) return;
    const existing = readStoredMockOrders(customerId);
    const next = [order, ...existing.filter((entry) => entry.id !== order.id)];
    try {
      window.localStorage.setItem(ordersKey(customerId), JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  },

  async getOrderHistory(customerId, { signal } = {}) {
    if (!customerId) return [];

    if (!USE_MOCK_API) {
      const res = await apiClient.get('/orders', { signal });
      return res?.orders || res?.data || (Array.isArray(res) ? res : []);
    }

    const created = readStoredMockOrders(customerId);
    if (customerId === 'cust-demo-01') {
      return [...created, ...MOCK_DEMO_ORDERS];
    }
    return created;
  },
};
