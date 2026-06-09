import { SUPPORTED_ASSETS } from '@fideswallet/shared';
import type { FastifyInstance } from 'fastify';

export async function registerAssetRoutes(app: FastifyInstance) {
  app.get('/assets', async () => ({
    assets: SUPPORTED_ASSETS,
  }));
}
