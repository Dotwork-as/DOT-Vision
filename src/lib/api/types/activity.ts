import { z } from 'zod';

export const ActivityItemSchema = z.object({
  id: z.string(),
  walletId: z.string(),
  walletAddress: z.string(),
  network: z.string(),
  type: z.enum(['received', 'sent']),
  amount: z.string(),
  timestamp: z.string(),
  status: z.enum(['success', 'failed', 'pending']),
});

export type ActivityItem = z.infer<typeof ActivityItemSchema>;
