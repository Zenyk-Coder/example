/* eslint-disable @typescript-eslint/no-explicit-any */
import { Express } from 'express';

import { uploadStatsPerProject } from '../services/receiver.service';

export const applyReceiver = (app: Express) => {
  app.post('/projects/:projectName/stats', (req, res, next) => {
    const projectName = req.params.projectName;

    const data = req.body;
    uploadStatsPerProject(projectName, data)
      .then((items) => res.sendStatus(204))
      .catch(next);
  });
};
