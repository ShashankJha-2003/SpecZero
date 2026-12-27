import axios from 'axios';
import { ENV } from '@/constants/env';

export const UNAUTHORIZED_EVENT = 'speczero:unauthorized';

function readOptionalToken() {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem('auth_token') || window.localStorage.getItem('auth_token');
  } catch {
    return null;
  }
}

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 15000,
  withCredentials: import.meta.env.VITE_API_WITH_CREDENTIALS === 'true',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = readOptionalToken();
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const status = error.response?.status ?? 0;
    const isTimeout = error.code === 'ECONNABORTED';

    if (status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
    }

    const normalizedError = {
      status,
      code: error.code || (status === 401 ? 'UNAUTHORIZED' : 'API_ERROR'),
      isTimeout,
      isNetworkError: !error.response && !isTimeout,
      message:
        error.response?.data?.message ||
        (isTimeout
          ? 'The request timed out. Please check your connection and try again.'
          : status === 401
            ? 'Your session has expired. Please sign in again.'
            : status === 403
              ? 'You do not have permission to perform this action.'
              : status >= 500
                ? 'The server encountered an error. Please try again shortly.'
                : error.response
                  ? 'Request failed. Please verify your details and try again.'
                  : 'Network error. Unable to reach the API server.'),
      errors: error.response?.data?.errors || null,
    };

    return Promise.reject(normalizedError);
  }
);

export default apiClient;
