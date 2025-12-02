import { FastifyReply, FastifyRequest } from 'fastify';

export async function getPolicyHandler(
    request: FastifyRequest,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;

    let policy = await prisma.collectionsPolicy.findFirst({
        where: { tenantId },
    });

    if (!policy) {
        // Create default policy if not exists
        policy = await prisma.collectionsPolicy.create({
            data: {
                tenantId,
                maxSettlementDiscountPercent: 10,
                canOfferPaymentPlan: true,
                allowedInstallments: [2, 3, 4],
                minInstallmentAmount: 50,
                canWaiveLateFees: false,
            },
        });
    }

    return policy;
}

export async function updatePolicyHandler(
    request: FastifyRequest<{
        Body: {
            maxSettlementDiscountPercent?: number;
            canOfferPaymentPlan?: boolean;
            allowedInstallments?: number[];
            minInstallmentAmount?: number;
            canWaiveLateFees?: boolean;
        };
    }>,
    reply: FastifyReply
) {
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;
    const data = request.body;

    // Check if policy exists
    const existing = await prisma.collectionsPolicy.findFirst({
        where: { tenantId },
    });

    let policy;
    if (existing) {
        policy = await prisma.collectionsPolicy.update({
            where: { id: existing.id },
            data: {
                ...data,
                // Ensure allowedInstallments is treated as JSON
                allowedInstallments: data.allowedInstallments ? (data.allowedInstallments as any) : undefined,
            },
        });
    } else {
        policy = await prisma.collectionsPolicy.create({
            data: {
                tenantId,
                maxSettlementDiscountPercent: data.maxSettlementDiscountPercent ?? 10,
                canOfferPaymentPlan: data.canOfferPaymentPlan ?? true,
                allowedInstallments: (data.allowedInstallments ?? [2, 3, 4]) as any,
                minInstallmentAmount: data.minInstallmentAmount ?? 50,
                canWaiveLateFees: data.canWaiveLateFees ?? false,
            },
        });
    }

    return policy;
}
