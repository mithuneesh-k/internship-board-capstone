'use strict';
// npm start   (PORT defaults to 4000)
const { createApp } = require('./app');
const { openDb } = require('./db');
const { createLogger } = require('./logger');

const port = Number(process.env.PORT) || 4000;
const logger = createLogger({ level: process.env.LOG_LEVEL || 'info' });
const app = createApp(openDb(), { logger });
app.listen(port, () => logger.info('server_started', { port }));
