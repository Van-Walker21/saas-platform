import { FastifyInstance } from 'fastify';
import { startIntegrationHandler, callbackIntegrationHandler } from './integration.controller';
import { startIntegrationSchema, callbackIntegrationSchema } from './integration.schema';

export async function integrationRoutes(app: FastifyInstance) {
    app.addHook('onRequest', app.authenticate);

    app.post('/start', { schema: startIntegrationSchema }, startIntegrationHandler);
    app.get('/:provider/callback', { schema: callbackIntegrationSchema }, callbackIntegrationHandler);
}
