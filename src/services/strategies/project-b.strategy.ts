import { CoreProjectStrategy } from './base.strategy';
import { Knex } from 'knex';
import { encodeDbConnectionString } from '../../shared/db-utils';
import { UserStatsRequest } from '../../shared/types';

export class ProjectBStrategy extends CoreProjectStrategy {
  public dbConfig: Knex.Config = {
    client: 'postgres',
    connection: encodeDbConnectionString(process.env.PROJECT_B_DB_CONNECTION_STRING),
    pool: { min: 0, max: 10, propagateCreateError: false },
    acquireConnectionTimeout: 60000,
  };

  public projectName = 'project-B';

  public projectURL = 'https://analytics.xyz.finance';

  public projectApiKey = process.env.PROJECT_B_API_KEY;

  public SOL_ZERO_REF = '';

  public postbackUrl = (data: UserStatsRequest) => undefined;
}
