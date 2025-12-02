import { FastifyInstance } from 'fastify';
import { listApiKeysHandler, createApiKeyHandler, updateApiKeyHandler } from './apikey.controller';
import { createApiKeySchema, updateApiKeySchema } from './apikey.schema';

export async function apiKeyRoutes(app: FastifyInstance) {
    app.addHook('onRequest', app.authenticate);

    app.get('/', listApiKeysHandler);
    app.post('/', { schema: createApiKeySchema }, createApiKeyHandler);
    app.patch('/:id', { schema: updateApiKeySchema }, updateApiKeyHandler);
}
