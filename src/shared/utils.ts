import { ClientMemcache } from './cache';
import { PublicMethodNames, MethodParametersWithoutFirst } from './types';
import { CoreProjectStrategy } from '../services/strategies/base.strategy';
import logger from './logger';
import { CachePeriod } from './constants';
import { createDbConnection } from './db-utils';

export const createMemcacheConnection = (): ClientMemcache => {
  return new ClientMemcache(process.env.CACHE_URL);
};

export function convertBooleanStringtoBoolean(value: unknown, defaultValue = false): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return defaultValue;

  switch (value.trim().toLowerCase()) {
    case 'true':
    case '1':
    case 'yes':
    case 'y':
    case 'on':
      return true;
    case 'false':
    case '0':
    case 'no':
    case 'n':
    case 'off':
      return false;
    default:
      return defaultValue;
  }
}

export async function callFunction<K extends PublicMethodNames<CoreProjectStrategy>>(
  functionName: K,
  forceCache: boolean,
  strategies: CoreProjectStrategy[],
  ...args: MethodParametersWithoutFirst<CoreProjectStrategy, K>
) {
  const cache = createMemcacheConnection();

  const cacheKey = `${functionName}-${strategies.map((el) => el.projectName).join('-')}-${JSON.stringify(args)}`;
  if (!forceCache) {
    const res = await cache.get(cacheKey);
    if (res) return res;
  }

  const promises = [];

  for (const strategy of strategies) {
    let connection;

    promises.push(
      new Promise(async (resolve, reject) => {
        const startTime = process.hrtime();

        try {
          const dbConfig = strategy.dbConfig;
          connection = createDbConnection(dbConfig);
          logger.info(`${functionName} [${strategy.projectName}] Opened new connection`);

          // @ts-ignore
          const res = await strategy[functionName](connection, ...args);

          resolve({ project: strategy.projectName, data: res });
        } catch (err) {
          logger.error(`${functionName} [${strategy.projectName}] ERROR: ${err}`);
          resolve({ project: strategy.projectName, data: [] });
        } finally {
          await connection
            .destroy()
            .then(() => {
              logger.info(
                `${functionName} [${strategy.projectName}] Connection succesfully closed`,
              );
            })
            .catch((err) => {
              logger.error(
                `${functionName} [${strategy.projectName}] Error while destroying connection: ${err}`,
              );
            });

          const endTime = process.hrtime(startTime);
          logger.debug(
            `${functionName} [${strategy.projectName}] all execution time - ${endTime[0] + endTime[1] / Math.pow(10, 9)}s`,
          );
        }
      }),
    );
  }

  const rawResult = await Promise.all(promises);

  const result = rawResult.reduce((arr, el) => {
    arr.push({
      project: el.project,
      data: el.data,
    });
    return arr;
  }, []);

  await cache.set(cacheKey, result, CachePeriod);

  return result;
}
