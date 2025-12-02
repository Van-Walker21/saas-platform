import { FastifyReply, FastifyRequest } from 'fastify';

export async function startIntegrationHandler(
    request: FastifyRequest<{
        Body: { provider: string };
    }>,
    reply: FastifyReply
) {
    const { provider } = request.body;
    // In a real app, we'd generate a state and store it, and construct the redirect URL based on the provider.
    // For MVP, we'll just return a dummy URL or a placeholder.

    let redirectUrl = '';
    if (provider === 'xero') {
        redirectUrl = `https://login.xero.com/identity/connect/authorize?response_type=code&client_id=${process.env.XERO_CLIENT_ID}&redirect_uri=${process.env.XERO_REDIRECT_URI}&scope=offline_access accounting.transactions`;
    } else if (provider === 'stripe') {
        redirectUrl = `https://connect.stripe.com/oauth/authorize?response_type=code&client_id=${process.env.STRIPE_CLIENT_ID}&scope=read_write`;
    }

    return { redirectUrl };
}

export async function callbackIntegrationHandler(
    request: FastifyRequest<{
        Querystring: { code: string; state: string };
        Params: { provider: string };
    }>,
    reply: FastifyReply
) {
    const { provider } = request.params;
    const { code } = request.query;
    const { prisma } = request.server;
    // @ts-ignore
    const { tenantId } = request.user;

    // Exchange code for tokens (mocked for now)
    const accessToken = 'mock_access_token_' + code;
    const refreshToken = 'mock_refresh_token_' + code;

    // Upsert integration
    // We need to map provider string to enum if we used enum in Prisma
    // Prisma enum: ACCOUNTING, PAYMENTS, OTHER.
    // We also store provider_name: "xero", "stripe"

    let providerType: 'ACCOUNTING' | 'PAYMENTS' | 'OTHER' = 'OTHER';
    if (provider === 'xero') providerType = 'ACCOUNTING';
    if (provider === 'stripe') providerType = 'PAYMENTS';

    const integration = await prisma.integration.create({
        data: {
            tenantId,
            provider: providerType,
            providerName: provider,
            status: 'CONNECTED',
            credentials: {
                create: {
                    accessTokenEnc: accessToken, // Should be encrypted!
                    refreshTokenEnc: refreshToken, // Should be encrypted!
                },
            },
        },
    });

    return { success: true, integrationId: integration.id };
}
