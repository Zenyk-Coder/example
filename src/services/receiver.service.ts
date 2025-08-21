import { callFunction } from '../shared/utils';

import { STRATEGY_MAPPER } from './strategies';
import { UserStatsRequest } from '../shared/types';

export const uploadStatsPerProject = async (
  projectName: string,
  data: UserStatsRequest,
) => {
  const strategy = STRATEGY_MAPPER[projectName];

  if (!strategy) {
    return;
  }

  return await callFunction('uploadStats', false, [strategy], data);
};
