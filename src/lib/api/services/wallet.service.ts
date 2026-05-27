import api from '../axios';
import { ENDPOINTS } from '../endpoints';
import type { CreateWalletInput, Wallet } from '../types/wallet';
import type { ApiListResponse } from '../types/shared';
import { normalizeListResponse } from '../../utils';
import { mockWalletData } from '../mockData/data.mock';

const USE_MOCK = true;

let wallets: Wallet[] = [...mockWalletData];

export const walletService = {
  async listWallets(): Promise<Wallet[]> {
    if (USE_MOCK) {
      return wallets;
    }

    const res = await api.get<Wallet[] | ApiListResponse<Wallet>>(
      ENDPOINTS.WALLETS,
    );

    return normalizeListResponse(res.data);
  },

  async createWallet(payload: CreateWalletInput): Promise<Wallet> {
    if (USE_MOCK) {
      const newWallet: Wallet = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        userId: 'Demo',
        address: payload.address,
        blockchain: payload.blockchain,
      };

      wallets = [newWallet, ...wallets];

      return newWallet;
    }

    const res = await api.post<Wallet>(ENDPOINTS.WALLETS, payload);
    return res.data;
  },

  async deleteWallet(id: string): Promise<void> {
    if (USE_MOCK) {
      wallets = wallets.filter((w) => w.id !== id);
      return;
    }

    await api.delete(`${ENDPOINTS.WALLETS}/${id}`);
  },
};