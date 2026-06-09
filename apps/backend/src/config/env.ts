import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().default(8080),
  CORS_ORIGIN: z.string().url().default('http://localhost:5173'),
  MARKET_DATA_PROVIDER_URL: z.string().url().optional(),
  EXECUTION_PROVIDER_URL: z.string().url().optional(),
  CHAIN_RPC_URL: z.string().url().optional(),
});

export const env = envSchema.parse(process.env);
