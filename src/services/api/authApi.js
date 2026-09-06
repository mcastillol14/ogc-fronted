import { apiRequest } from '../http/httpClient';

export const authApi = {
  login(credentials) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },

  /** Devuelve { token } directamente: el registro hace auto-login (Shopify no requiere verificación por código). */
  register(customer) {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: customer,
    });
  },

  requestPasswordReset(email) {
    return apiRequest('/api/auth/password/reset/request', {
      method: 'POST',
      body: { email },
    });
  },

  /** customerId/resetToken vienen del enlace que Shopify manda por email. */
  confirmPasswordReset(payload) {
    return apiRequest('/api/auth/password/reset/confirm', {
      method: 'POST',
      body: payload,
    });
  },

  changeCustomerPassword(payload, token) {
    return apiRequest('/api/auth/password/customer/change', {
      method: 'POST',
      body: payload,
      token,
    });
  },

  changeStaffPassword(payload, token) {
    return apiRequest('/api/auth/password/staff/change', {
      method: 'POST',
      body: payload,
      token,
    });
  },
};
