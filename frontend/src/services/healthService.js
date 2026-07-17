import { apiClient } from './apiClient.js';

/**
 * Fetches backend health/integration status. Used by the landing page's
 * "system status" indicator to show that the frontend can reach the API.
 */
export const fetchHealth = async () => {
  const { data } = await apiClient.get('/health');
  return data.data;
};
