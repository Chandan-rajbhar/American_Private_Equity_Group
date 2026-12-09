/**
 * Base API client abstraction prepared for future backend integration.
 * Replace `API_BASE_URL` via `VITE_API_BASE_URL` when connecting live services.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const isBackendConfigured = Boolean(API_BASE_URL);

export async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('Backend API URL is not configured. Using local demonstration mode.');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json();
}
