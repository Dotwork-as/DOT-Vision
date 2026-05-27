import api from '../axios';
import { ENDPOINTS } from '../endpoints';
import { DashboardDataSchema, type DashboardData } from '../types/dashboard';
import { mockDashboardData } from '../mockData/data.mock';

const USE_MOCK = true;

export const dashboardService = {
  async getDashboard(): Promise<DashboardData> {
    if (USE_MOCK) {
      return mockDashboardData;
    }

    const res = await api.get(ENDPOINTS.DASHBOARD);
    return DashboardDataSchema.parse(res.data);
  },
};