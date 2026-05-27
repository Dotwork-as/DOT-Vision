import api from '../axios';
import { ENDPOINTS } from '../endpoints';
import { mockTelegramSubscriptionData } from '../mockData/data.mock';
import type {
  CreateTelegramSubscriptionInput,
  TelegramSubscription,
} from '../types/settings';

const USE_MOCK = true;

export const settingsService = {
  async createTelegramSubscription(
    payload: CreateTelegramSubscriptionInput,
  ): Promise<TelegramSubscription> {
    const res = await api.post<TelegramSubscription>(
      ENDPOINTS.SETTINGS,
      payload,
    );
    return res.data;
  },

  async getTelegramSubscriptions(): Promise<TelegramSubscription> {
    if (USE_MOCK) {
      return mockTelegramSubscriptionData;
    }

    const res = await api.get<TelegramSubscription>(ENDPOINTS.SETTINGS);

    return res.data;
  },
};
