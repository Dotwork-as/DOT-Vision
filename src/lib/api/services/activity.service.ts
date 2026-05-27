import { normalizeListResponse } from '../../utils';
import api from '../axios';
import { ENDPOINTS } from '../endpoints';
import { mockActivityData } from '../mockData/data.mock';
import type { ActivityItem } from '../types/activity';
import type { ApiListResponse } from '../types/shared';

const USE_MOCK = true;

export const activityService = {
  async getActivity(): Promise<ActivityItem[]> {
    if (USE_MOCK) {
      return mockActivityData;
    }

    const res = await api.get<ActivityItem[] | ApiListResponse<ActivityItem>>(
      ENDPOINTS.ACTIVITY,
    );
    return normalizeListResponse(res.data);
  },
};
