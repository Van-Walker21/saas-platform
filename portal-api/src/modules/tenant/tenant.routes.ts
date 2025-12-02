import { FastifyInstance } from 'fastify';
import { getTenantHandler, updateTenantHandler } from './tenant.controller';
import { updateTenantSchema } from './tenant.schema';

export async function tenantRoutes(app: FastifyInstance) {
    app.addHook('onRequest', app.authenticate);

    app.get('/', getTenantHandler);
    app.patch('/', { schema: updateTenantSchema }, updateTenantHandler);
}
