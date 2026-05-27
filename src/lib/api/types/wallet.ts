import { z } from 'zod';

export const WalletSchema = z.object({
  id: z.string(),
  address: z.string(),
  blockchain: z.string(),
  userId: z.string(),
  createdAt: z.string(),
});

export const CreateWalletInputSchema = z.object({
  address: z.string(),
  blockchain: z.string(),
});

export type Wallet = z.infer<typeof WalletSchema>;
export type CreateWalletInput = z.infer<typeof CreateWalletInputSchema>;
