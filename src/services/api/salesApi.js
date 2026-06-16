import { apiRequest } from '../http/httpClient';

export const salesApi = {
  listSales(token) {
    return apiRequest('/api/sales', {
      token,
    });
  },
};