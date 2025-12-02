import { FastifyReply, FastifyRequest } from 'fastify';

export async function getTenantHandler(
    request: FastifyRequest,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    // @ts-ignore - user is attached by jwt verify
    const { tenantId } = request.user;

    const tenant = await prisma.tenant.findUnique({
        where: { id: tenantId },
        include: {
            users: {
                select: {
                    id: true,
                    email: true,
                    role: true,
                },
            },
        },
    });

    if (!tenant) {
        return reply.code(404).send({ message: 'Tenant not found' });
    }

    return tenant;
}

export async function updateTenantHandler(
    request: FastifyRequest<{
        Body: { name?: string };
    }>,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;
    const { name } = request.body;

    const tenant = await prisma.tenant.update({
        where: { id: tenantId },
        data: { name },
    });

    return tenant;
}
