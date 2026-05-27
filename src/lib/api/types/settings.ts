import { z } from 'zod';

export const TelegramSubscriptionSchema = z.object({
  address: z.string(),
  blockchain: z.string(),
  chatId: z.string(),
});

export const CreateTelegramSubscriptionSchema = z.object({
  address: z.string(),
  blockchain: z.string(),
  chatId: z.string(),
});

export type TelegramSubscription = z.infer<typeof TelegramSubscriptionSchema>;
export type CreateTelegramSubscriptionInput = z.infer<
  typeof CreateTelegramSubscriptionSchema
>;
