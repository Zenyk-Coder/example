import express, { NextFunction, Response, Request } from 'express';
import cors from 'cors';
import logger from './shared/logger';
import { API_KEY } from './shared/constants';

import { applyVisualizer } from './controllers/visualizer.controller';
import { applyReceiver } from './controllers/receiver.controller';

const authVisualizer = (req: Request, res: Response, next: NextFunction) => {
  if (req.headers['x-api-key'] === API_KEY) {
    next();
  } else {
    next('router');
  }
};

export function buildApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(authVisualizer);

  applyVisualizer(app);
  applyReceiver(app);

  app.use((err, req, res, next) => {
    logger.error(err, { stack: err.stack });
    res.status(500).send('Something went wrong!');
  });

  return app;
}
