import { FastifyReply, FastifyRequest } from 'fastify';
import bcrypt from 'bcryptjs';

export async function registerHandler(
    request: FastifyRequest<{
        Body: { email: string; password: string; tenantName: string };
    }>,
    reply: FastifyReply
) {
    const { email, password, tenantName } = request.body;
    const { prisma } = request.server;

    // Check if user exists (globally unique email check across tenants? Or just per tenant?
    // Spec says "email (unique per tenant)", but usually SaaS has unique email globally or handles it carefully.
    // For simplicity MVP, let's assume unique email globally for now to avoid confusion, or we check if user exists in the specific tenant context which we don't have yet.
    // Actually, for a new registration, we are creating a NEW tenant.

    const hashedPassword = await bcrypt.hash(password, 10);

    const tenant = await prisma.tenant.create({
        data: {
            name: tenantName,
            users: {
                create: {
                    email,
                    passwordHash: hashedPassword,
                    role: 'OWNER',
                },
            },
        },
        include: {
            users: true,
        },
    });

    const user = tenant.users[0];

    const token = request.server.jwt.sign({
        id: user.id,
        email: user.email,
        tenantId: tenant.id,
        role: user.role,
    });

    return { token, user: { id: user.id, email: user.email, tenantId: tenant.id } };
}

export async function loginHandler(
    request: FastifyRequest<{
        Body: { email: string; password: string };
    }>,
    reply: FastifyReply
) {
    const { email, password } = request.body;
    const { prisma } = request.server;

    // Find user by email. Since email is unique per tenant, this might return multiple users if we allow same email in different tenants.
    // For MVP, let's assume we find the first one or we need a tenant ID in login?
    // Usually SaaS login asks for email, then finds the user. If multiple, asks which workspace.
    // Let's simplify: Find FIRST user with this email.
    const user = await prisma.user.findFirst({
        where: { email },
    });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return reply.code(401).send({ message: 'Invalid email or password' });
    }

    const token = request.server.jwt.sign({
        id: user.id,
        email: user.email,
        tenantId: user.tenantId,
        role: user.role,
    });

    return { token, user: { id: user.id, email: user.email, tenantId: user.tenantId } };
}
