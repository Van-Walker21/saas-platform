import fastify, { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { toolRoutes } from './modules/tools/tools.routes';
import { apiKeyAuth } from './middleware/auth';

// Extend FastifyInstance to include prisma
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

    // Register Auth Decorator
    app.decorate('authenticate', apiKeyAuth);

    // Register Routes
    app.register(toolRoutes, { prefix: '/tools' });

    app.addHook('onClose', async (instance) => {
        await instance.prisma.$disconnect();
    });

    // Health check
    app.get('/health', async () => {
        return { status: 'ok' };
    });

    return app;
};
