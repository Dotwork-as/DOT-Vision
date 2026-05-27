'use client';

import GlassCard from '@/src/components/ui/GlassCard';
import { useDashboard } from '@/src/hooks/useDashboard';
import { DashboardSkeleton } from '@/src/components/skeleton/dashboardSkeleton';
import { shortenAddress } from '@/src/lib/utils';
import { useAppSelector } from '@/src/store/hooks';
import PageContainer from '@/src/components/layout/pageContainer';
import PageHeader from '@/src/components/layout/pageHeader';
import EmptyState from '@/src/components/layout/emptyState';

export default function Dashboard() {
  const { data, loading, error } = useDashboard();

  const previewMode = useAppSelector((state) => state.preview.mode);

  const isLoading = previewMode === 'loading' ? true : loading;

  const pageError = previewMode === 'error' ? 'Preview error state' : error;

  if (isLoading) return <DashboardSkeleton />;

  if (pageError) {
    return (
      <PageContainer>
        <PageHeader
          title="Dashboard"
          description="Overview of wallets and blockchain activity"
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
        title="Dashboard"
        description="Overview of wallets and blockchain activity"
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <GlassCard>
          <p className="text-xs text-text/60">Total Wallets</p>

          <p className="mt-2 text-3xl font-semibold text-primary">
            {data?.totalWallets ?? 0}
          </p>
        </GlassCard>

        <GlassCard>
          <p className="text-xs text-text/60">Total Transaction Count</p>

          <p className="mt-2 text-3xl font-semibold text-primary">
            {data?.TotalTransactionCount ?? 0}
          </p>
        </GlassCard>

        <GlassCard>
          <p className="text-xs text-text/60">Total Amount</p>

          <p className="mt-2 text-3xl font-semibold text-primary">
            {new Intl.NumberFormat().format(data?.totalAmount ?? 0)}
          </p>
        </GlassCard>
      </section>

      <GlassCard title="Wallets list">
        {data?.wallets?.length === 0 ? (
          <EmptyState message="No wallets yet" />
        ) : (
          <div className="divide-y divide-white/5">
            {data?.wallets.map((w) => (
              <div key={w} className="flex items-center justify-between py-3">
                <span className="font-mono">{shortenAddress(w)}</span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard title="Last 10 transactions">
        {data?.latestTransactions?.length === 0 ? (
          <div className="py-8 text-center text-sm text-text/60">
            No transactions yet
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {data?.latestTransactions.map((t) => (
              <div key={t} className="flex items-center justify-between py-3">
                <span className="font-mono">{t}</span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </PageContainer>
  );
}
