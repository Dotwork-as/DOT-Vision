import { z } from 'zod';

export const DashboardDataSchema = z.object({
  totalWallets: z.number(),
  TotalTransactionCount: z.number(),
  totalAmount: z.number(),
  wallets: z.array(z.string()),
  latestTransactions: z.array(z.string()),
});

export type DashboardData = z.infer<typeof DashboardDataSchema>;
