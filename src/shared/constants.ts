export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

export const CachePeriod = Number(process.env.CACHE_PERIOD) || 600; // 10m

export const API_KEY = process.env.API_KEY;
export const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';
