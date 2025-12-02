import fastify, { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import fastifyJwt from '@fastify/jwt';

// Extend FastifyInstance to include prisma and authenticate
declare module 'fastify' {
    interface FastifyInstance {
        prisma: PrismaClient;
        authenticate: any;
    }
}

export const buildApp = async (): Promise<FastifyInstance> => {
    const app = fastify({
        logger: true,
    });

    const prisma = new PrismaClient();

    // Register Prisma plugin
    app.decorate('prisma', prisma);

    // Register JWT
    app.register(fastifyJwt, {
        secret: process.env.JWT_SECRET || 'supersecret',
    });

    app.decorate('authenticate', async (request: any, reply: any) => {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.send(err);
        }
    });

    // Register Routes
    app.register(import('./modules/auth/auth.routes'), { prefix: '/api/auth' });
    app.register(import('./modules/tenant/tenant.routes'), { prefix: '/api/tenant' });
    app.register(import('./modules/integration/integration.routes'), { prefix: '/api/integrations' });
    app.register(import('./modules/apikey/apikey.routes'), { prefix: '/api/api-keys' });
    app.register(import('./modules/policy/policy.routes'), { prefix: '/api/collections-policy' });

    app.addHook('onClose', async (instance) => {
        await instance.prisma.$disconnect();
    });

    // Health check
    app.get('/health', async () => {
        return { status: 'ok' };
    });

    return app;
};
