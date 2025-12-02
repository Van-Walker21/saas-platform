import { FastifyReply, FastifyRequest } from 'fastify';
import crypto from 'crypto';

export async function apiKeyAuth(request: FastifyRequest, reply: FastifyReply) {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return reply.code(401).send({ message: 'Missing or invalid Authorization header' });
    }

    const apiKey = authHeader.split(' ')[1];

    // Hash the key to look it up
    const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex');

    const { prisma } = request.server;

    const keyRecord = await prisma.apiKey.findFirst({
        where: {
            keyHash,
            active: true,
        },
    });

    if (!keyRecord) {
        return reply.code(401).send({ message: 'Invalid API Key' });
    }

    // Update last used
    await prisma.apiKey.update({
        where: { id: keyRecord.id },
        data: { lastUsedAt: new Date() },
    });

    // Attach tenantId to request
    // We need to extend FastifyRequest type to include tenantId, but for now we can just attach it to request object
    (request as any).tenantId = keyRecord.tenantId;
}
