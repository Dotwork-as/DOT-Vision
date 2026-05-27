'use client';

import { useCallback, useEffect, useState } from 'react';
import { activityService } from '../lib/api/services/activity.service';
import type { ActivityItem } from '../lib/api/types/activity';
import type { ApiError } from '../lib/api/types/shared';

type UseActivityResult = {
  data: ActivityItem[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useActivity(): UseActivityResult {
  const [data, setData] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchActivity = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await activityService.getActivity();
      setData(result);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Failed to load activity');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchActivity();
  }, [fetchActivity]);

  return { data, loading, error, refetch: fetchActivity };
}
