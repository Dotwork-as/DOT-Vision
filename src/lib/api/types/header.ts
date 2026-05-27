import { z } from 'zod';

export const HeaderDataSchema = z.object({
  appName: z.string(),
  status: z.enum(['online', 'degraded', 'offline']),
  notificationsEnabled: z.boolean(),
  timestamp: z.string(),
});

export type HeaderData = z.infer<typeof HeaderDataSchema>;
