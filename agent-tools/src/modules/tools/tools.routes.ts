import { FastifyInstance } from 'fastify';
import {
    identifyCustomerHandler,
    getOverdueInvoicesHandler,
    getCollectionsPolicyHandler,
    simulatePaymentPlanHandler,
    createPaymentIntentHandler,
    confirmPaymentHandler,
    recordPromiseToPayHandler,
    logCallOutcomeHandler
} from './tools.controller';
import {
    identifyCustomerSchema,
    getOverdueInvoicesSchema,
    getCollectionsPolicySchema,
    simulatePaymentPlanSchema,
    createPaymentIntentSchema,
    confirmPaymentSchema,
    recordPromiseToPaySchema,
    logCallOutcomeSchema
} from './tools.schema';

export async function toolRoutes(app: FastifyInstance) {
    // Apply auth middleware to all routes in this plugin
    // Note: We need to await the import because we used import() in app.ts, but here we can just use the decorated function if it was registered globally or use a hook.
    // In app.ts we did: app.decorate('authenticate', import('./middleware/auth').then(m => m.apiKeyAuth));
    // So app.authenticate is a Promise that resolves to the function.

    app.addHook('onRequest', async (req, reply) => {
        const authFn = await app.authenticate;
        await authFn(req, reply);
    });

    app.post('/identify_customer', { schema: identifyCustomerSchema }, identifyCustomerHandler);
    app.post('/get_overdue_invoices', { schema: getOverdueInvoicesSchema }, getOverdueInvoicesHandler);
    app.post('/get_collections_policy', { schema: getCollectionsPolicySchema }, getCollectionsPolicyHandler);
    app.post('/simulate_payment_plan', { schema: simulatePaymentPlanSchema }, simulatePaymentPlanHandler);
    app.post('/create_payment_intent', { schema: createPaymentIntentSchema }, createPaymentIntentHandler);
    app.post('/confirm_payment', { schema: confirmPaymentSchema }, confirmPaymentHandler);
    app.post('/record_promise_to_pay', { schema: recordPromiseToPaySchema }, recordPromiseToPayHandler);
    app.post('/log_call_outcome', { schema: logCallOutcomeSchema }, logCallOutcomeHandler);
}
