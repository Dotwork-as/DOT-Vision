'use client';

import { useCallback, useEffect, useState } from 'react';
import { walletService } from '../lib/api/services/wallet.service';
import type { CreateWalletInput, Wallet } from '../lib/api/types/wallet';
import type { ApiError } from '../lib/api/types/shared';

type UseWalletsResult = {
  wallets: Wallet[];
  loading: {
    list: boolean;
    create: boolean;
    remove: boolean;
  };
  error: string | null;
  fetchWallets: () => Promise<void>;
  createWallet: (payload: CreateWalletInput) => Promise<void>;
  deleteWallet: (id: string) => Promise<void>;
};

export function useWallets(): UseWalletsResult {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState({
    list: true,
    create: false,
    remove: false,
  });

  const fetchWallets = useCallback(async () => {
    setLoading((p) => ({ ...p, list: true }));
    setError(null);

    try {
      const data = await walletService.listWallets();
      setWallets(data);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to load wallets');
    } finally {
      setLoading((p) => ({ ...p, list: false }));
    }
  }, []);

  const createWallet = useCallback(async (payload: CreateWalletInput) => {
    setLoading((p) => ({ ...p, create: true }));
    setError(null);

    try {
      const newWallet = await walletService.createWallet(payload);

      setWallets((prev) => [...prev, newWallet]);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to create wallet');
    } finally {
      setLoading((p) => ({ ...p, create: false }));
    }
  }, []);

  const deleteWallet = useCallback(async (id: string) => {
    setLoading((p) => ({ ...p, remove: true }));
    setError(null);

    try {
      await walletService.deleteWallet(id);

      setWallets((prev) => prev.filter((w) => w.id !== id));
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to delete wallet');
    } finally {
      setLoading((p) => ({ ...p, remove: false }));
    }
  }, []);

  useEffect(() => {
    void fetchWallets();
  }, [fetchWallets]);

  return {
    wallets,
    loading,
    error,
    fetchWallets,
    createWallet,
    deleteWallet,
  };
}
