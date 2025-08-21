// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();
import { buildApp } from '../app';
import logger from '../shared/logger';

const app = buildApp();
logger.warn('Server starting...');
app.listen(4000, () => {
  logger.warn('Server running');
});
