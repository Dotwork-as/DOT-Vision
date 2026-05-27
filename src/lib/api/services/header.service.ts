import api from '../axios';
import { ENDPOINTS } from '../endpoints';
import type { HeaderData } from '../types/header';

export const headerService = {
  async getHeader(): Promise<HeaderData> {
    const res = await api.get<HeaderData>(ENDPOINTS.HEADER);
    return res.data;
  },
};
