// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();
import serverlessExpress from '@vendia/serverless-express';
import { buildApp } from '../app';

exports.handler = serverlessExpress({ app: buildApp() });
