import { apiRequest } from '../http/httpClient';

export const customerApi = {
  getById(customerId, token) {
    return apiRequest(`/api/customers/${customerId}`, {
      token,
    });
  },
};