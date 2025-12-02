import { FastifyInstance } from 'fastify';
import { getPolicyHandler, updatePolicyHandler } from './policy.controller';
import { updatePolicySchema } from './policy.schema';

export async function policyRoutes(app: FastifyInstance) {
    app.addHook('onRequest', app.authenticate);

    app.get('/', getPolicyHandler);
    app.put('/', { schema: updatePolicySchema }, updatePolicyHandler);
}
