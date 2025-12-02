import { FastifySchema } from 'fastify';

export const updatePolicySchema: FastifySchema = {
    body: {
        type: 'object',
        properties: {
            maxSettlementDiscountPercent: { type: 'number' },
            canOfferPaymentPlan: { type: 'boolean' },
            allowedInstallments: { type: 'array', items: { type: 'integer' } },
            minInstallmentAmount: { type: 'number' },
            canWaiveLateFees: { type: 'boolean' },
        },
    },
};
