import { CoreProjectStrategy } from './base.strategy';
import { Knex } from 'knex';
import { encodeDbConnectionString } from '../../shared/db-utils';
import { UserStatsRequest } from '../../shared/types';

export class ProjectCStrategy extends CoreProjectStrategy {
  public dbConfig: Knex.Config = {
    client: 'postgres',
    connection: encodeDbConnectionString(process.env.PROJECT_C_DB_CONNECTION_STRING),
    pool: { min: 0, max: 10, propagateCreateError: false },
    acquireConnectionTimeout: 60000,
  };

  public projectName = 'project-C';

  public projectURL = 'https://info.xyz.xyz';

  public projectApiKey = process.env.PROJECT_C_API_KEY;

  public SOL_ZERO_REF = '4B8zY1AsDUhv1s5Ftvh8QLvXJm9En2M1bNvrWinYoLDv';

  public postbackUrl = (data: UserStatsRequest) =>
    `https://xyz.info/postback?cid=${data.twClickId}&payout=${data.value}&currency=USD&txid=${data.address}`;
}
