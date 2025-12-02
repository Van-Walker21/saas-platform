import dotenv from 'dotenv';
import { buildApp } from './app';

dotenv.config();

const start = async () => {
    const app = await buildApp();
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3002;

    try {
        await app.listen({ port, host: '0.0.0.0' });
        console.log(`Agent Tools Server listening on port ${port}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};

start();
