import { FastifyReply, FastifyRequest } from 'fastify';
import crypto from 'crypto';

export async function listApiKeysHandler(
    request: FastifyRequest,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;

    const keys = await prisma.apiKey.findMany({
        where: { tenantId },
        select: {
            id: true,
            name: true,
            createdAt: true,
            lastUsedAt: true,
            active: true,
            // Do NOT return keyHash
        },
    });

    return keys;
}

export async function createApiKeyHandler(
    request: FastifyRequest<{
        Body: { name: string };
    }>,
    reply: FastifyReply
) {
    const { name } = request.body;
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;

    // Generate random key
    const rawKey = 'sk_live_' + crypto.randomBytes(24).toString('hex');

    // Hash it (simple sha256 for MVP, or use bcrypt if slow hashing is acceptable for API keys - usually fast hash is better for high throughput, but let's stick to sha256)
    const keyHash = crypto.createHash('sha256').update(rawKey).digest('hex');

    const apiKey = await prisma.apiKey.create({
        data: {
            tenantId,
            name,
            keyHash,
        },
    });

    // Return raw key ONLY ONCE
    return {
        id: apiKey.id,
        name: apiKey.name,
        apiKey: rawKey,
        createdAt: apiKey.createdAt,
    };
}

export async function updateApiKeyHandler(
    request: FastifyRequest<{
        Params: { id: string };
        Body: { active?: boolean };
    }>,
    reply: FastifyReply
) {
    const { id } = request.params;
    const { active } = request.body;
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;

    // Verify ownership
    const count = await prisma.apiKey.count({
        where: { id, tenantId },
    });

    if (count === 0) {
        return reply.code(404).send({ message: 'API Key not found' });
    }

    const apiKey = await prisma.apiKey.update({
        where: { id },
        data: { active },
    });

    return apiKey;
}
