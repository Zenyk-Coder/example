import { CoreProjectStrategy } from './base.strategy';
import { Knex } from 'knex';
import { encodeDbConnectionString } from '../../shared/db-utils';
import { UserStatsRequest } from '../../shared/types';

export class ProjectAStrategy extends CoreProjectStrategy {
  public dbConfig: Knex.Config = {
    client: 'postgres',
    connection: encodeDbConnectionString(process.env.PROJECT_A_DB_CONNECTION_STRING),
    pool: {
      min: 0,
      max: 10,
      propagateCreateError: false,
    },
    acquireConnectionTimeout: 60000,
  };

  public projectName = 'project-A';

  public projectURL = 'https://statistics.xzy.io';

  public projectApiKey = process.env.PROJECT_A_API_KEY;

  public SOL_ZERO_REF = '9XwXqTuy86VKLLhzEU5ktSWT4efGPnFFWxUmFzUywsqy';

  public postbackUrl = (data: UserStatsRequest) =>
    `https://xyz.xyz/postback?cid=${data.twClickId}&payout=${data.value}&currency=USD&txid=${data.address}`;
}
