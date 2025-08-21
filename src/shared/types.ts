export type PublicMethodNames<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];

export type MethodParametersWithoutFirst<T, K extends PublicMethodNames<T>> = T[K] extends (
  first: any,
  ...rest: infer P
) => any
  ? P
  : never;

export type StatisticsFilters = {
  statsType?: StatsType;
  delta?: StatisticsDelta;
  period?: StatisticsPeriod;
  type?: StatisticsPlotType;
  date?: string;
  dateFrom?: string;
  dateTo?: string;
  metric?: MetricType;
  excludeCommissions?: boolean;
};

export enum StatisticsPlotType {
  Default = 'default',
  Cumulative = 'cumulative',
}

export type StatisticsParams = {
  chainId?: number;
  chainType?: string;
  datesRange?: string;
};

export enum StatisticsDelta {
  Day = 'day',
  Week = 'week',
  Month = 'month',
  Year = 'year',
}

export enum StatsType {
  Wallet = 'wallet',
  User = 'user',
}

export enum StatisticsPeriod {
  All = 'all',
  Today = 'today',
  Yesterday = 'yesterday',
  ThisMonth = 'thisMonth',
  LastMonth = 'lastMonth',
  Last7Days = 'last7Days',
  Last30Days = 'last30Days',
  Last60Days = 'last60Days',
  Last90Days = 'last90Days',
  ThisYear = 'thisYear',
  Date = 'date',
  DateFrom = 'dateFrom',
}

export enum MetricType {
  Sum = 'sum',
  Count = 'count',
  Volume = 'vol',
  Wallets = 'wallet',
}

export type UserStatsRequest = {
  value: number;
  currency: string;
  address: string;
  transaction_id: string;
  chain_name: string;
  token_name: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  twclid: string;
  twClickId?: string;
  wallet_type?: string;
  ip?: string;
  source?: string;
  browser?: string;
  os?: string;
  device?: string; //Xiaomi | Samsung \ Iphone
  locale?: string;
  deviceType?: string; // mobile | desktop
};
