'use client';

import { useCallback, useEffect, useState } from 'react';
import { headerService } from '../lib/api/services/header.service';
import type { HeaderData } from '../lib/api/types/header';

type UseHeaderResult = {
  data: HeaderData | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useHeader(): UseHeaderResult {
  const [data, setData] = useState<HeaderData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHeader = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await headerService.getHeader();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load header');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchHeader();
  }, [fetchHeader]);

  return { data, loading, error, refetch: fetchHeader };
}
