import 'dotenv/config';
import { z } from 'zod';

const envVars = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  MONGODB_URI: z.string().min(1),
  DB_NAME: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  JWT_EXPIRATION: z.string().default('7d'),

  CORS_ORIGIN: z.string(),
});

const parsed = envVars.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ ENV validation failed:\n');

  parsed.error.issues.forEach((e) => {
    console.error(`- ${e.path.join('.')}: ${e.message}`);
  });
  process.exit(1);
}
export const env = parsed.data;