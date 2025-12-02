import { FastifySchema } from 'fastify';

export const startIntegrationSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['provider'],
        properties: {
            provider: { type: 'string', enum: ['xero', 'stripe'] },
        },
    },
};

export const callbackIntegrationSchema: FastifySchema = {
    querystring: {
        type: 'object',
        required: ['code', 'state'],
        properties: {
            code: { type: 'string' },
            state: { type: 'string' },
        },
    },
};
