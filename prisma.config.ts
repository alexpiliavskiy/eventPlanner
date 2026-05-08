import path from 'path';
import { defineConfig } from 'prisma/config';

try {
  process.loadEnvFile(path.join(process.cwd(), '.env'));
} catch {}

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  datasource: {
    url: process.env.DATABASE_URL!,
  },
});