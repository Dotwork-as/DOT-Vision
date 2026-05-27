'use client';

import { useCallback, useEffect, useState } from 'react';
import { dashboardService } from '../lib/api/services/dashboard.service';
import type { DashboardData } from '../lib/api/types/dashboard';
import type { ApiError } from '../lib/api/types/shared';

type UseDashboardResult = {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useDashboard(): UseDashboardResult {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await dashboardService.getDashboard();
      setData(result);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDashboard();
  }, [fetchDashboard]);

  return {
    data,
    loading,
    error,
    refetch: fetchDashboard,
  };
}
