import GlassCard from '@/src/components/ui/GlassCard';
import { SkeletonBlock } from './skeletonBlock';

export function ActivitySkeleton() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold">Activity</h1>

          <p className="text-sm text-text/60">
            Recent blockchain wallet activity
          </p>
        </div>

        <GlassCard title="Latest activity">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  {[...Array(6)].map((_, i) => (
                    <th key={i} className="py-3 text-left">
                      <SkeletonBlock className="h-4 w-20" />
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {[...Array(10)].map((_, row) => (
                  <tr key={row} className="border-b border-white/5">
                    <td className="py-4">
                      <SkeletonBlock className="h-4 w-32" />
                    </td>

                    <td className="py-4">
                      <SkeletonBlock className="h-4 w-20" />
                    </td>

                    <td className="py-4">
                      <SkeletonBlock className="h-4 w-16" />
                    </td>

                    <td className="py-4">
                      <SkeletonBlock className="h-4 w-24" />
                    </td>

                    <td className="py-4">
                      <SkeletonBlock className="h-7 w-20 rounded-full" />
                    </td>

                    <td className="py-4">
                      <SkeletonBlock className="h-4 w-24" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 flex items-center justify-end gap-2">
              <SkeletonBlock className="h-8 w-16 rounded-lg" />

              <SkeletonBlock className="h-4 w-12" />

              <SkeletonBlock className="h-8 w-16 rounded-lg" />
            </div>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
