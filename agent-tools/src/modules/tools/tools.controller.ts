import { FastifyReply, FastifyRequest } from 'fastify';

export async function identifyCustomerHandler(
    request: FastifyRequest<{
        Body: { phone_number: string };
    }>,
    reply: FastifyReply
) {
    const { phone_number } = request.body;
    // @ts-ignore
    const { tenantId } = request;

    // Mock implementation: In real life, we'd query the accounting system or local customer DB
    // For MVP, we'll return a mock customer if the phone number is valid

    if (phone_number === '+15550000000') {
        return {
            customer_found: true,
            customer: {
                id: 'cust_123',
                name: 'John Doe',
                email: 'john@example.com',
                phone: phone_number,
            },
        };
    }

    return { customer_found: false };
}

export async function getOverdueInvoicesHandler(
    request: FastifyRequest<{
        Body: { customer_id: string };
    }>,
    reply: FastifyReply
) {
    const { customer_id } = request.body;
    // @ts-ignore
    const { tenantId } = request;

    // Mock implementation
    if (customer_id === 'cust_123') {
        return {
            total_overdue: 1500.00,
            currency: 'USD',
            invoices: [
                { id: 'inv_001', amount: 500.00, due_date: '2023-11-01', status: 'OVERDUE' },
                { id: 'inv_002', amount: 1000.00, due_date: '2023-10-01', status: 'OVERDUE' },
            ],
        };
    }

    return { total_overdue: 0, invoices: [] };
}

export async function getCollectionsPolicyHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        policy: {
            can_offer_payment_plan: true,
            allowed_installments: [2, 3],
            min_installment_amount: 50,
            max_settlement_discount_percent: 10,
        },
    };
}

export async function simulatePaymentPlanHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        plans: [
            { installments: 2, amount_per_installment: 750, first_payment_date: '2023-12-01' },
            { installments: 3, amount_per_installment: 500, first_payment_date: '2023-12-01' },
        ],
    };
}

export async function createPaymentIntentHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        payment_intent_id: 'pi_mock_123',
        payment_link: 'https://stripe.com/pay/mock',
        send_via: 'sms',
    };
}

export async function confirmPaymentHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        success: true,
        transaction_id: 'txn_mock_123',
        amount_paid: 500,
        remaining_balance: 1000,
        status: 'succeeded',
    };
}

export async function recordPromiseToPayHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        recorded: true,
        follow_up_required: true,
        follow_up_date: '2023-12-05',
    };
}

export async function logCallOutcomeHandler(request: FastifyRequest, reply: FastifyReply) {
    // Mock implementation
    return {
        logged: true,
    };
}
