import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT ?? 4000),
  corsOrigin: process.env.API_CORS_ORIGIN ?? '*',
  standardShiftMinutes: Number(process.env.STANDARD_SHIFT_MINUTES ?? 540),
};
