import { apiRequest } from '../http/httpClient';

export const authApi = {
  login(credentials) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  register(customer) {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: customer,
    });
  },

  verifyEmail(payload) {
    return apiRequest('/api/auth/verify', {
      method: 'POST',
      body: payload,
    });
  },

  requestPasswordReset(email) {
    return apiRequest('/api/auth/password/reset/request', {
      method: 'POST',
      body: { email },
    });
  },

  confirmPasswordReset(payload) {
    return apiRequest('/api/auth/password/reset/confirm', {
      method: 'POST',
      body: payload,
    });
  },
};