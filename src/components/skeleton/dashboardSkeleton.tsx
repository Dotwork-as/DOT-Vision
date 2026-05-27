import GlassCard from '@/src/components/ui/GlassCard';
import { SkeletonBlock } from './skeletonBlock';

export function DashboardSkeleton() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>

          <p className="text-sm text-text/60">
            Overview of wallets and blockchain activity
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <GlassCard key={i}>
              <div className="flex flex-col gap-3">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-10 w-20" />
              </div>
            </GlassCard>
          ))}
        </section>

        <GlassCard title="Wallets list">
          <div className="divide-y divide-white/5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <SkeletonBlock className="h-4 w-40" />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard title="Last 10 transactions">
          <div className="divide-y divide-white/5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <SkeletonBlock className="h-4 w-52" />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
