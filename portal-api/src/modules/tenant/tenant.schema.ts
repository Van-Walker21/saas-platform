import { FastifySchema } from 'fastify';

export const createTenantSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['name'],
        properties: {
            name: { type: 'string', minLength: 2 },
        },
    },
};

export const updateTenantSchema: FastifySchema = {
    body: {
        type: 'object',
        properties: {
            name: { type: 'string', minLength: 2 },
        },
    },
};
