import { app } from './app.js';
import { env } from './config/env.js';
app.listen(env.port, () => console.log(`ClockIt! API listening on http://localhost:${env.port}`));
