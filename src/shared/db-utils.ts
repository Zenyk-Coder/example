import knex, { Knex } from 'knex';
import { StatisticsPeriod, StatisticsFilters } from './types';

export const createDbConnection = (dbConfig: Knex.Config<any>): Knex => {
  return knex(dbConfig);
};

export const encodeDbConnectionString = (str: string = '') => {
  const pass = str.split('@')[0]?.split(':')[2];
  return str.replace(pass, encodeURIComponent(pass));
};

export const PeriodToDaysFilterMapV2: Record<StatisticsPeriod, string> = {
  [StatisticsPeriod.All]: '',
  [StatisticsPeriod.Today]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date = CURRENT_DATE`,
  [StatisticsPeriod.Yesterday]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date = CURRENT_DATE - INTERVAL '1 day'`,
  [StatisticsPeriod.ThisMonth]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= DATE_TRUNC('month', CURRENT_DATE) 
     AND (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'`,
  [StatisticsPeriod.ThisYear]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= DATE_TRUNC('year', CURRENT_DATE)
     AND (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date < DATE_TRUNC('year', CURRENT_DATE) + INTERVAL '1 year'`,
  [StatisticsPeriod.LastMonth]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')
     AND (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date < DATE_TRUNC('month', CURRENT_DATE)`,
  [StatisticsPeriod.Last7Days]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= CURRENT_DATE - INTERVAL '6 days'`,
  [StatisticsPeriod.Last30Days]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= CURRENT_DATE - INTERVAL '29 days'`,
  [StatisticsPeriod.Last60Days]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= CURRENT_DATE - INTERVAL '59 days'`,
  [StatisticsPeriod.Last90Days]: `WHERE 
     (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')::date >= CURRENT_DATE - INTERVAL '89 days'`,
  [StatisticsPeriod.Date]: `WHERE 
     DATE_TRUNC('day', (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')) = DATE '$date'`,
  [StatisticsPeriod.DateFrom]: `WHERE 
     DATE_TRUNC('day', (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')) >= DATE '$dateFrom' 
     AND DATE_TRUNC('day', (to_timestamp(ptr.block_t::double precision) AT TIME ZONE 'EET')) <= DATE '$dateTo'`,
};

export function calculatePeriodFilter(filter: StatisticsFilters) {
  if (filter.dateFrom && filter.dateTo) {
    return PeriodToDaysFilterMapV2[StatisticsPeriod.DateFrom]
      .replace('$dateFrom', filter.dateFrom)
      .replace('$dateTo', filter.dateTo);
  }

  return filter.period ? PeriodToDaysFilterMapV2[filter.period] || '' : '';
}
