import { CoreProjectStrategy } from './base.strategy';
import { Knex } from 'knex';
import { encodeDbConnectionString } from '../../shared/db-utils';
import { UserStatsRequest } from '../../shared/types';

export class ProjectDStrategy extends CoreProjectStrategy {
  public dbConfig: Knex.Config = {
    client: 'postgres',
    connection: encodeDbConnectionString(process.env.PROJECT_D_DB_CONNECTION_STRING),
    pool: { min: 0, max: 10, propagateCreateError: false },
    acquireConnectionTimeout: 60000,
  };

  public projectName = 'project-D';

  public projectURL = 'https://statistics.xyz.network';

  public projectApiKey = process.env.PROJECT_D_API_KEY;

  public SOL_ZERO_REF = '';

  public postbackUrl = (data: UserStatsRequest) => undefined;
}
