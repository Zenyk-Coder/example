import Memcached from 'memcached-elasticache';
import { IS_DEVELOPMENT } from './constants';
import logger from './logger';

export class ClientMemcache {
  private readonly cacheClient;

  constructor(url: string) {
    if (url) {
      this.cacheClient = new Memcached(url, {
        autoDiscover: true,
        maxValue: 134217728,
      });
    }
  }

  public async get(k: string): Promise<any> {
    const key = `${IS_DEVELOPMENT ? 'd-' : 'p-'}${k}`;
    try {
      if (!this.cacheClient) {
        return null;
      }

      return await new Promise((resolve, reject) => {
        this.cacheClient.gets(key, (err, data) => {
          if (err) {
            logger.warn('ClientMemcache: get result from memcache error.', err);
            return reject(err);
          }
          resolve(data?.[key]);
        });
      });
    } catch (e) {
      logger.warn(`Memcache get error (key: ${k}): ${e}`);
      return null;
    }
  }

  public async gets(ks: string[]): Promise<any> {
    const keys = ks.map((k) => `${IS_DEVELOPMENT ? 'd-' : 'p-'}${k}`);
    if (!this.cacheClient) {
      return null;
    }

    return new Promise((resolve, reject) => {
      this.cacheClient.getMulti(keys, (err, data) => {
        if (err) {
          logger.warn('ClientMemcache: gets result from memcache error.', err);
          return reject(err);
        }
        resolve(data);
      });
    });
  }

  public async set(k: string, value: any, lifetime = 86400): Promise<any> {
    const key = `${IS_DEVELOPMENT ? 'd-' : 'p-'}${k}`;

    try {
      if (!this.cacheClient || !value) {
        return null;
      }

      return await new Promise((resolve, reject) => {
        this.cacheClient.set(key, value, lifetime, (err) => {
          if (err) {
            logger.warn('ClientMemcache: set result to memcache error.', err);
            return reject(err);
          }
          resolve(null);
        });
      });
    } catch (e) {
      logger.warn(`Memcache set error (key: ${k}): ${e}`);
      return null;
    }
  }

  public async replace(k: string, value: any, lifetime = 86400): Promise<any> {
    const key = `${IS_DEVELOPMENT ? 'd-' : 'p-'}${k}`;

    if (!this.cacheClient || !value) {
      return null;
    }

    return new Promise((resolve, reject) => {
      this.cacheClient.replace(key, value, lifetime, (err) => {
        if (err) {
          logger.warn('ClientMemcache: replace result to memcache error.', err);
          return reject(err);
        }
        resolve(null);
      });
    });
  }

  public async delete(k: string): Promise<any> {
    const key = `${IS_DEVELOPMENT ? 'd-' : 'p-'}${k}`;

    if (!this.cacheClient) {
      return null;
    }

    return new Promise((resolve, reject) => {
      this.cacheClient.del(key, (err) => {
        if (err) {
          logger.warn('ClientMemcache: delete result from memcache error.', err);
          return reject(err);
        }
        resolve(null);
      });
    });
  }

  public async destroy(): Promise<void> {
    try {
      if (this.cacheClient) {
        this.cacheClient.end();
      }
    } catch (e) {
      logger.warn(`Cache error: ${e}`);
    }
  }
}
