import GlassCard from '@/src/components/ui/GlassCard';
import { SkeletonBlock } from './skeletonBlock';

export function SettingsSkeleton() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Settings</h1>

            <p className="text-sm text-text/60">
              Manage telegram subscriptions
            </p>
          </div>
        </header>

        <GlassCard>
          <div className="flex items-center justify-between py-3">
            <div className="flex flex-col gap-2">
              <SkeletonBlock className="h-4 w-44" />

              <SkeletonBlock className="h-3 w-20" />
            </div>

            <SkeletonBlock className="h-4 w-28" />
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
