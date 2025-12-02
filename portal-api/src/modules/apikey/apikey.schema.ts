import { FastifySchema } from 'fastify';

export const createApiKeySchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['name'],
        properties: {
            name: { type: 'string', minLength: 2 },
        },
    },
};

export const updateApiKeySchema: FastifySchema = {
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: { type: 'string' },
        },
    },
    body: {
        type: 'object',
        properties: {
            active: { type: 'boolean' },
        },
    },
};
