import apiClient from './apiClient';
import { normalizeIndianPhone } from '@/utils/authValidation';

const USE_MOCK_AUTH = import.meta.env.VITE_USE_MOCK_API !== 'false';

const SESSION_STORAGE_KEY = 'ironspec_mock_session_v1';
const PROFILE_DIRECTORY_KEY = 'ironspec_mock_profiles_v1';

const REMEMBER_ME_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days (mock demo)
const SESSION_TTL_MS = 4 * 60 * 60 * 1000; // 4 hours (mock demo)
const RESET_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes single-use token

/**
 * EXPLICIT DEVELOPMENT MOCK AUTHENTICATION ADAPTER
 * ---------------------------------------------------------------------------
 * Security boundaries strictly enforced:
 *  - NEVER stores plaintext passwords in localStorage or sessionStorage.
 *  - NEVER generates fake JWT tokens.
 *  - NEVER stores client-trusted role / admin authorization flags.
 *  - Mock credential verification lives strictly in volatile memory (hashed via
 *    Web Crypto SHA-256) and resets on full browser reload.
 *  - Replaced directly by /api/v1/auth & /api/v1/customers endpoints when
 *    VITE_USE_MOCK_API=false.
 */
export const MOCK_DEMO_ACCOUNT = {
  email: 'demo@speczero.in',
  demoHintPassword: 'SpecZero#2026',
  fullName: 'Aarav Sharma',
  phone: '9876543210',
};

const SEEDED_PROFILES = [
  {
    id: 'cust-demo-01',
    fullName: MOCK_DEMO_ACCOUNT.fullName,
    email: MOCK_DEMO_ACCOUNT.email,
    phone: MOCK_DEMO_ACCOUNT.phone,
    createdAt: '2026-10-12T09:30:00.000Z',
  },
];

// Volatile in-memory credential hash map (NEVER written to browser storage)
const volatileCredentialHashes = new Map();
// Volatile single-use time-limited password reset tokens (in-memory only)
const volatileResetTokens = new Map();

function waitBrief(ms = 320) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function computeVolatileHash(email, password) {
  const normalized = `${String(email).trim().toLowerCase()}::${String(password)}`;
  if (window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(normalized);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback non-cryptographic volatile fingerprint when SubtleCrypto is unavailable
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `vfp_${(h >>> 0).toString(16)}`;
}

async function ensureSeededDemoCredential() {
  if (!volatileCredentialHashes.has(MOCK_DEMO_ACCOUNT.email)) {
    const hash = await computeVolatileHash(
      MOCK_DEMO_ACCOUNT.email,
      MOCK_DEMO_ACCOUNT.demoHintPassword
    );
    volatileCredentialHashes.set(MOCK_DEMO_ACCOUNT.email, hash);
  }
}

function readMockProfiles() {
  try {
    const raw = window.localStorage.getItem(PROFILE_DIRECTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    const byEmail = new Map(SEEDED_PROFILES.map((p) => [p.email.toLowerCase(), p]));
    list.forEach((p) => {
      if (p?.email && p?.id) {
        // Strip any unintended sensitive fields defensively
        byEmail.set(p.email.toLowerCase(), {
          id: p.id,
          fullName: p.fullName || '',
          email: p.email.toLowerCase(),
          phone: p.phone || '',
          createdAt: p.createdAt || new Date().toISOString(),
        });
      }
    });
    return [...byEmail.values()];
  } catch {
    return [...SEEDED_PROFILES];
  }
}

function writeMockProfiles(profiles) {
  try {
    const sanitized = profiles.map((p) => ({
      id: p.id,
      fullName: p.fullName,
      email: p.email.toLowerCase(),
      phone: p.phone || '',
      createdAt: p.createdAt,
    }));
    window.localStorage.setItem(PROFILE_DIRECTORY_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore private-mode storage errors
  }
}

function readStoredMockSession() {
  const candidates = [window.localStorage, window.sessionStorage];
  for (const store of candidates) {
    try {
      const raw = store.getItem(SESSION_STORAGE_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.customerId && parsed.expiresAt) {
        return { session: parsed, storage: store };
      }
    } catch {
      // Ignore corrupt entries
    }
  }
  return { session: null, storage: null };
}

function writeStoredMockSession(profile, rememberMe) {
  clearStoredMockSession();
  const ttl = rememberMe ? REMEMBER_ME_TTL_MS : SESSION_TTL_MS;
  const session = {
    sessionId: `mock_sess_${Date.now().toString(36)}`,
    customerId: profile.id,
    email: profile.email,
    rememberMe: Boolean(rememberMe),
    expiresAt: Date.now() + ttl,
    isMockSession: true,
  };
  const targetStore = rememberMe ? window.localStorage : window.sessionStorage;
  try {
    targetStore.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota failures
  }
  return session;
}

function clearStoredMockSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}

function generateOpaqueResetToken() {
  if (window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `rst_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export const authService = {
  isMockMode: USE_MOCK_AUTH,

  async restoreSession() {
    if (USE_MOCK_AUTH) {
      await ensureSeededDemoCredential();
      const { session } = readStoredMockSession();
      if (!session) return { customer: null, expired: false, isMock: true };

      if (Date.now() > Number(session.expiresAt)) {
        clearStoredMockSession();
        return { customer: null, expired: true, isMock: true };
      }

      const profiles = readMockProfiles();
      const profile = profiles.find((p) => p.id === session.customerId);
      if (!profile) {
        clearStoredMockSession();
        return { customer: null, expired: false, isMock: true };
      }

      return {
        customer: profile,
        sessionExpiresAt: session.expiresAt,
        expired: false,
        isMock: true,
      };
    }

    try {
      const res = await apiClient.get('/customers/profile');
      const customer = res?.customer || res?.data || res;
      return { customer: customer || null, expired: false, isMock: false };
    } catch (err) {
      return { customer: null, expired: err?.status === 401, isMock: false };
    }
  },

  async login({ email, password, rememberMe = false }) {
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (USE_MOCK_AUTH) {
      await waitBrief(380);
      await ensureSeededDemoCredential();

      const profiles = readMockProfiles();
      const profile = profiles.find((p) => p.email.toLowerCase() === cleanEmail);
      if (!profile) {
        throw {
          status: 401,
          message:
            'No mock account matches that email. Try demo@speczero.in or create a new account.',
        };
      }

      const expectedHash = volatileCredentialHashes.get(cleanEmail);
      if (!expectedHash) {
        throw {
          status: 401,
          message:
            'This development account credential expired on browser reload (passwords are never stored in localStorage). Please use Forgot Password or sign in with demo@speczero.in.',
        };
      }

      const providedHash = await computeVolatileHash(cleanEmail, password);
      if (providedHash !== expectedHash) {
        throw { status: 401, message: 'Incorrect email or password. Please try again.' };
      }

      const session = writeStoredMockSession(profile, rememberMe);
      return {
        customer: profile,
        sessionExpiresAt: session.expiresAt,
        isMock: true,
      };
    }

    const res = await apiClient.post('/auth/login', {
      email: cleanEmail,
      password,
      rememberMe,
    });
    return {
      customer: res?.customer || res?.user || res?.data?.customer,
      isMock: false,
    };
  },

  async register({ fullName, email, phone, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(fullName || '').trim();
    const cleanPhone = normalizeIndianPhone(phone);

    if (USE_MOCK_AUTH) {
      await waitBrief(420);
      await ensureSeededDemoCredential();

      const profiles = readMockProfiles();
      const duplicate = profiles.some((p) => p.email.toLowerCase() === cleanEmail);
      if (duplicate) {
        throw {
          status: 409,
          code: 'DUPLICATE_EMAIL',
          message: 'An account with this email address already exists. Please sign in instead.',
        };
      }

      const newProfile = {
        id: `cust-${Date.now().toString(36)}`,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        createdAt: new Date().toISOString(),
      };

      const hash = await computeVolatileHash(cleanEmail, password);
      volatileCredentialHashes.set(cleanEmail, hash);
      writeMockProfiles([...profiles, newProfile]);

      const session = writeStoredMockSession(newProfile, true);
      return {
        customer: newProfile,
        sessionExpiresAt: session.expiresAt,
        isMock: true,
      };
    }

    const res = await apiClient.post('/auth/register', {
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      password,
    });
    return {
      customer: res?.customer || res?.user || res?.data?.customer,
      isMock: false,
    };
  },

  async logout() {
    if (USE_MOCK_AUTH) {
      clearStoredMockSession();
      return { ok: true, isMock: true };
    }
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Clear local session regardless of network outcome
    }
    clearStoredMockSession();
    return { ok: true, isMock: false };
  },

  async updateProfile(customerId, updates) {
    const cleanName = String(updates.fullName || '').trim();
    const cleanEmail = String(updates.email || '').trim().toLowerCase();
    const cleanPhone = normalizeIndianPhone(updates.phone);

    if (USE_MOCK_AUTH) {
      await waitBrief(300);
      const profiles = readMockProfiles();
      const current = profiles.find((p) => p.id === customerId);
      if (!current) {
        throw { status: 404, message: 'Customer profile not found.' };
      }

      const emailConflict = profiles.some(
        (p) => p.id !== customerId && p.email.toLowerCase() === cleanEmail
      );
      if (emailConflict) {
        throw {
          status: 409,
          message: 'Another account is already using that email address.',
        };
      }

      const updatedProfile = {
        ...current,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      };

      // Move in-memory credential hash key if email changed
      if (current.email.toLowerCase() !== cleanEmail) {
        const existingHash = volatileCredentialHashes.get(current.email.toLowerCase());
        if (existingHash) {
          volatileCredentialHashes.delete(current.email.toLowerCase());
          volatileCredentialHashes.set(cleanEmail, existingHash);
        }
      }

      writeMockProfiles(profiles.map((p) => (p.id === customerId ? updatedProfile : p)));
      return { customer: updatedProfile, isMock: true };
    }

    const res = await apiClient.put('/customers/profile', {
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
    });
    return { customer: res?.customer || res?.data || res, isMock: false };
  },

  async changePassword({ email, currentPassword, newPassword }) {
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (USE_MOCK_AUTH) {
      await waitBrief(350);
      await ensureSeededDemoCredential();

      const storedHash = volatileCredentialHashes.get(cleanEmail);
      if (storedHash) {
        const providedCurrent = await computeVolatileHash(cleanEmail, currentPassword);
        if (providedCurrent !== storedHash) {
          throw { status: 401, message: 'Current password is incorrect.' };
        }
      }

      const nextHash = await computeVolatileHash(cleanEmail, newPassword);
      volatileCredentialHashes.set(cleanEmail, nextHash);
      return { ok: true, isMock: true };
    }

    await apiClient.post('/auth/change-password', { currentPassword, newPassword });
    return { ok: true, isMock: false };
  },

  async requestPasswordReset(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (USE_MOCK_AUTH) {
      await waitBrief(420);
      const profiles = readMockProfiles();
      const match = profiles.find((p) => p.email.toLowerCase() === cleanEmail);

      // Issue a single-use 15-min dev token ONLY if email matches a registered mock profile
      let devPreviewToken = null;
      if (match) {
        devPreviewToken = generateOpaqueResetToken();
        volatileResetTokens.set(devPreviewToken, {
          email: match.email,
          expiresAt: Date.now() + RESET_TOKEN_TTL_MS,
          used: false,
        });
      }

      return {
        ok: true,
        isMock: true,
        devPreviewToken,
        message:
          'If an account matches that email, a single-use password reset link is prepared. (Development Mock Adapter: no real email is sent.)',
      };
    }

    const res = await apiClient.post('/auth/forgot-password', { email: cleanEmail });
    return {
      ok: true,
      isMock: false,
      devPreviewToken: null,
      message:
        res?.message ||
        'If an account matches that email, password reset instructions have been sent.',
    };
  },

  async validateResetToken(token) {
    const cleanToken = String(token || '').trim();
    if (!cleanToken) {
      return { valid: false, reason: 'missing', message: 'Reset token is missing from the link.' };
    }

    if (USE_MOCK_AUTH) {
      await waitBrief(180);
      const record = volatileResetTokens.get(cleanToken);
      if (!record) {
        return {
          valid: false,
          reason: 'invalid',
          message:
            'This password reset link is invalid, expired, or was cleared after page reload.',
        };
      }
      if (record.used) {
        return {
          valid: false,
          reason: 'used',
          message: 'This single-use password reset link has already been used.',
        };
      }
      if (Date.now() > record.expiresAt) {
        volatileResetTokens.delete(cleanToken);
        return {
          valid: false,
          reason: 'expired',
          message: 'This password reset link has expired. Please request a new one.',
        };
      }
      return { valid: true, email: record.email, isMock: true };
    }

    try {
      await apiClient.get('/auth/reset-password/verify', { params: { token: cleanToken } });
      return { valid: true, isMock: false };
    } catch (err) {
      return {
        valid: false,
        reason: 'invalid',
        message: err?.message || 'This reset link is invalid or has expired.',
      };
    }
  },

  async confirmPasswordReset({ token, newPassword }) {
    const cleanToken = String(token || '').trim();

    if (USE_MOCK_AUTH) {
      await waitBrief(380);
      const check = await this.validateResetToken(cleanToken);
      if (!check.valid) {
        throw { status: 400, message: check.message };
      }

      const record = volatileResetTokens.get(cleanToken);
      const nextHash = await computeVolatileHash(record.email, newPassword);
      volatileCredentialHashes.set(record.email.toLowerCase(), nextHash);

      // Single-use enforcement: immediately invalidate token after completion
      volatileResetTokens.set(cleanToken, { ...record, used: true });
      return { ok: true, isMock: true };
    }

    await apiClient.post('/auth/reset-password', { token: cleanToken, newPassword });
    return { ok: true, isMock: false };
  },
};
