'use client';

import GlassCard from '@/src/components/ui/GlassCard';
import { useActivity } from '@/src/hooks/useActivity';
import { getRelativeTime, shortenAddress } from '@/src/lib/utils';
import { useMemo, useState } from 'react';
import DataTable from '@/src/components/table/DataTable';
import { useAppSelector } from '@/src/store/hooks';
import { ActivitySkeleton } from '@/src/components/skeleton/activitySkeleton';
import PageContainer from '@/src/components/layout/pageContainer';
import PageHeader from '@/src/components/layout/pageHeader';

const ITEMS_PER_PAGE = 10;

export default function Activity() {
  const { data, loading, error } = useActivity();

  const previewMode = useAppSelector((state) => state.preview.mode);

  const isLoading = previewMode === 'loading' ? true : loading;

  const pageError = previewMode === 'error' ? 'Preview error state' : error;

  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(data.length / ITEMS_PER_PAGE));

  const paginatedData = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;

    const end = start + ITEMS_PER_PAGE;

    return data.slice(start, end);
  }, [data, page]);

  if (isLoading) return <ActivitySkeleton />;

  if (pageError) {
    return (
      <PageContainer>
        <PageHeader
          title="Activity"
          description="Recent blockchain wallet activity"
        />

        <section className="grid grid-cols-1 gap-4">
          <GlassCard>
            <div className="text-sm text-error">{pageError}</div>
          </GlassCard>
        </section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Activity"
        description="Recent blockchain wallet activity"
      />

      <GlassCard title="Latest activity">
        <DataTable
          data={paginatedData}
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage((p) => p - 1)}
          onNext={() => setPage((p) => p + 1)}
          emptyMessage="No activity yet"
          columns={[
            {
              key: 'wallet',
              title: 'Wallet',

              render: (item) => (
                <span className="font-mono">
                  {shortenAddress(item.walletAddress)}
                </span>
              ),
            },

            {
              key: 'network',
              title: 'Network',
            },

            {
              key: 'type',
              title: 'Type',

              render: (item) => (
                <span
                  className={
                    item.type === 'received'
                      ? 'text-success capitalize'
                      : 'text-error capitalize'
                  }
                >
                  {item.type}
                </span>
              ),
            },

            {
              key: 'amount',
              title: 'Amount',

              render: (item) => (
                <span className="font-semibold text-primary">
                  {item.amount}
                </span>
              ),
            },

            {
              key: 'status',
              title: 'Status',

              render: (item) => (
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${
                    item.status === 'success'
                      ? 'bg-success/10 text-success'
                      : item.status === 'pending'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-error/10 text-error'
                  }`}
                >
                  {item.status}
                </span>
              ),
            },

            {
              key: 'timestamp',
              title: 'Time',

              render: (item) => (
                <span className="text-text/60">
                  {getRelativeTime(item.timestamp)}
                </span>
              ),
            },
          ]}
        />
      </GlassCard>
    </PageContainer>
  );
}
