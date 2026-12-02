import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { clockingRouter } from './modules/clocking/clocking.routes.js';

export const app = express();
app.use(helmet()); app.use(cors({ origin: env.corsOrigin })); app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'ClockIt!', status: 'ok' }));
app.use('/api/attendance', clockingRouter);
