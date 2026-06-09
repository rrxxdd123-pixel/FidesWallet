import cors from '@fastify/cors';
import Fastify from 'fastify';
import { env } from './config/env';
import { registerAssetRoutes } from './routes/assets';
import { registerHealthRoutes } from './routes/health';

export async function buildServer() {
  const app = Fastify({ logger: true });

  await app.register(cors, {
    origin: env.CORS_ORIGIN,
  });

  await registerHealthRoutes(app);
  await registerAssetRoutes(app);

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const app = await buildServer();
  await app.listen({ host: '0.0.0.0', port: env.PORT });
}
