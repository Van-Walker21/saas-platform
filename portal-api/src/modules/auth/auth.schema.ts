import { FastifySchema } from 'fastify';

export const registerSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['email', 'password', 'tenantName'],
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string', minLength: 6 },
            tenantName: { type: 'string', minLength: 2 },
        },
    },
};

export const loginSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
            email: { type: 'string', format: 'email' },
            password: { type: 'string' },
        },
    },
};
