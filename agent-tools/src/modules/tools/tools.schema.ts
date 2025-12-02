import { FastifySchema } from 'fastify';

export const identifyCustomerSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['phone_number'],
        properties: {
            phone_number: { type: 'string' },
        },
    },
};

export const getOverdueInvoicesSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['customer_id'],
        properties: {
            customer_id: { type: 'string' },
        },
    },
};

export const getCollectionsPolicySchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['customer_id'],
        properties: {
            customer_id: { type: 'string' },
            total_overdue: { type: 'number' },
            max_days_overdue: { type: 'integer' },
        },
    },
};

export const simulatePaymentPlanSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['total_overdue', 'requested_installments', 'first_payment_date'],
        properties: {
            total_overdue: { type: 'number' },
            requested_installments: { type: 'array', items: { type: 'integer' } },
            first_payment_date: { type: 'string', format: 'date' },
        },
    },
};

export const createPaymentIntentSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['customer_id', 'amount'],
        properties: {
            customer_id: { type: 'string' },
            amount: { type: 'number' },
            currency: { type: 'string' },
            description: { type: 'string' },
            channel: { type: 'string' },
        },
    },
};

export const confirmPaymentSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['payment_intent_id'],
        properties: {
            payment_intent_id: { type: 'string' },
        },
    },
};

export const recordPromiseToPaySchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['customer_id', 'promised_date', 'promised_amount'],
        properties: {
            customer_id: { type: 'string' },
            promised_date: { type: 'string', format: 'date' },
            promised_amount: { type: 'number' },
            notes: { type: 'string' },
        },
    },
};

export const logCallOutcomeSchema: FastifySchema = {
    body: {
        type: 'object',
        required: ['customer_id', 'call_id', 'outcome_type'],
        properties: {
            customer_id: { type: 'string' },
            call_id: { type: 'string' },
            outcome_type: { type: 'string', enum: ['PAID_IN_FULL', 'PAYMENT_PLAN', 'PROMISE_TO_PAY', 'DISPUTE', 'NO_CONTACT'] },
            summary: { type: 'string' },
            metadata: { type: 'object' },
        },
    },
};
