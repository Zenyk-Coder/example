import { StatisticsFilters } from '../shared/types';
import { calculatePeriodFilter } from '../shared/db-utils';
import { callFunction } from '../shared/utils';

import { STRATEGIES } from './strategies';

export const getSalesGeneralInfo = async (
  filter: StatisticsFilters,
  excludeCommissions: boolean,
  force: boolean,
) => {
  const periodFilter = calculatePeriodFilter(filter);

  return await callFunction(
    'getSalesGeneralInfo',
    force,
    STRATEGIES,
    periodFilter,
    excludeCommissions,
  );
};

export const getUsdRaisedPerCountry = async (
  filter: StatisticsFilters,
  excludeCommissions: boolean,
  force: boolean,
) => {
  const periodFilter = calculatePeriodFilter(filter);

  return await callFunction(
    'getUsdRaisedPerCountry',
    force,
    STRATEGIES,
    periodFilter,
    excludeCommissions,
  );
};

export const getUsdRaisedPerToken = async (
  filter: StatisticsFilters,
  excludeCommissions: boolean,
  force: boolean,
) => {
  const periodFilter = calculatePeriodFilter(filter);

  return await callFunction(
    'getUsdRaisedPerToken',
    force,
    STRATEGIES,
    periodFilter,
    filter.metric,
    excludeCommissions,
  );
};

export const getUsdRaisedPerWallet = async (
  filter: StatisticsFilters,
  excludeCommissions: boolean,
  force: boolean,
) => {
  const periodFilter = calculatePeriodFilter(filter);

  return await callFunction(
    'getUsdRaisedPerWallet',
    force,
    STRATEGIES,
    periodFilter,
    excludeCommissions,
  );
};

export const getAverageInvestmentTicket = async (
  filter: StatisticsFilters,
  excludeCommissions: boolean,
  force: boolean,
) => {
  const periodFilter = calculatePeriodFilter(filter);

  return await callFunction(
    'getAverageInvestmentTicket',
    force,
    STRATEGIES,
    periodFilter,
    excludeCommissions,
  );
};

export const getTopReferrals = async (force: boolean) => {
  return await callFunction('getTopReferrals', force, STRATEGIES);
};

export const getGeneralSupplyInfo = async (force: boolean) => {
  return await callFunction('getGeneralSupplyInfo', force, STRATEGIES);
};
