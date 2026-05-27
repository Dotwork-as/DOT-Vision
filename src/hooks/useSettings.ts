'use client';

import { useCallback, useEffect, useState } from 'react';
import { settingsService } from '../lib/api/services/settings.service';

import type {
  CreateTelegramSubscriptionInput,
  TelegramSubscription,
} from '../lib/api/types/settings';

type UseSettingsResult = {
  subscriptions: TelegramSubscription | null;

  loading: {
    list: boolean;
    create: boolean;
  };

  error: string | null;

  fetchSubscriptions: () => Promise<void>;

  createSubscription: (
    payload: CreateTelegramSubscriptionInput,
  ) => Promise<TelegramSubscription | null>;
};

export function useSettings(): UseSettingsResult {
  const [subscriptions, setSubscriptions] =
    useState<TelegramSubscription | null>(null);

  const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState({
    list: true,
    create: false,
  });

  const fetchSubscriptions = useCallback(async () => {
    setLoading((p) => ({ ...p, list: true }));
    setError(null);

    try {
      const data =
        await settingsService.getTelegramSubscriptions();

      setSubscriptions(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load subscriptions',
      );
    } finally {
      setLoading((p) => ({ ...p, list: false }));
    }
  }, []);

  const createSubscription = useCallback(
    async (
      payload: CreateTelegramSubscriptionInput,
    ): Promise<TelegramSubscription | null> => {
      setLoading((p) => ({ ...p, create: true }));
      setError(null);

      try {
        const created =
          await settingsService.createTelegramSubscription(
            payload,
          );

        setSubscriptions(created);

        return created;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to create subscription',
        );

        return null;
      } finally {
        setLoading((p) => ({ ...p, create: false }));
      }
    },
    [],
  );

  useEffect(() => {
    void fetchSubscriptions();
  }, [fetchSubscriptions]);

  return {
    subscriptions,
    loading,
    error,
    fetchSubscriptions,
    createSubscription,
  };
}