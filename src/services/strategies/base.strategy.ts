import { ZERO_ADDRESS } from '../../shared/constants';
import { Knex } from 'knex';
import { MetricType } from '../../shared/types';
import axios, { Axios } from 'axios';
import { UserStatsRequest } from '../../shared/types';

export abstract class CoreProjectStrategy {
  constructor() {}

  abstract dbConfig: Knex.Config;
  abstract projectName: string;
  abstract projectURL: string;
  abstract projectApiKey: string;
  abstract SOL_ZERO_REF: string;
  abstract postbackUrl: (req: UserStatsRequest) => string | undefined;

  async getSalesGeneralInfo(knex: Knex, periodFilter: string, excludeCommissions: boolean) {
    const query = `
            SELECT
            sum(${this.getUsdAmountQuery(excludeCommissions)}) as cnt,
            count(*) as "numberOfPurchases",
            count(distinct ptr.purchaser) as "numberOfUniqueWallets"
            FROM purchase_tx_recorded ptr
            ${periodFilter}
    `;

    const res = await knex.raw(query);

    return {
      totalUsdRaised: res?.rows[0]?.cnt,
      numberOfPurchases: res?.rows[0]?.numberOfPurchases,
      numberOfUniqueWallets: res?.rows[0]?.numberOfUniqueWallets,
    };
  }

  async getUsdRaisedPerCountry(knex: Knex, periodFilter: string, excludeCommissions: boolean) {
    const query = `
            SELECT
            sum(${this.getUsdAmountQuery(excludeCommissions)}) as usdRaised,
            avg(${this.getUsdAmountQuery(excludeCommissions)}) as "averageInvestmentTicket",
            count (*) as cnt,
            psr.country as country
            FROM purchase_tx_recorded ptr
            LEFT JOIN purchase_stats_reported psr ON psr.transaction_id::text = ptr.hash::text
            WHERE psr.country is not null ${periodFilter?.replace('WHERE', 'AND')}
            GROUP BY psr.country
    `;

    const res = await knex.raw(query);

    return res?.rows;
  }

  async getUsdRaisedPerToken(
    knex: Knex,
    periodFilter: string,
    metric: MetricType,
    excludeCommissions: boolean,
  ) {
    let metricColumn = metric == MetricType.Sum ? 'usd_amount' : '1';

    if (metricColumn === 'usd_amount') {
      metricColumn = this.getUsdAmountQuery(excludeCommissions);
    }

    const query = `
        SELECT
        sum(${metricColumn}) as cnt,
        CASE
            WHEN ptr.is_card = true THEN 'Card(wert)'::character varying
            ELSE c.name
        END AS "chainName",
        t.name AS "tokenName"
        FROM purchase_tx_recorded ptr
        LEFT JOIN chains c ON c.id = ptr.chain
        LEFT JOIN tokens t ON lower(t.address::text) = lower(ptr.token::text) AND t.chain = ptr.chain
        ${periodFilter}
        GROUP BY "chainName", "tokenName"
    `;

    const res = await knex.raw(query);

    return res?.rows;
  }

  async getUsdRaisedPerWallet(knex: Knex, periodFilter: string, excludeCommissions: boolean) {
    const query = `
      SELECT
      sum(${this.getUsdAmountQuery(excludeCommissions)}) as usdRaised,
      avg(${this.getUsdAmountQuery(excludeCommissions)}) as "averageInvestmentTicket",
      count (*) as cnt,
      psr.wallet_type as wallet_type
      FROM purchase_tx_recorded ptr
      LEFT JOIN purchase_stats_reported psr ON psr.transaction_id::text = ptr.hash::text
      WHERE psr.wallet_type is not null ${periodFilter?.replace('WHERE', 'AND')}
      GROUP BY psr.wallet_type
    `;

    const res = await knex.raw(query);

    return res?.rows;
  }

  async getAverageInvestmentTicket(knex: Knex, periodFilter: string, excludeCommissions: boolean) {
    const query = `
            SELECT
            avg(${this.getUsdAmountQuery(excludeCommissions)}) as "averageInvestmentTicket",
            count (*) as cnt
            FROM purchase_tx_recorded ptr
            ${periodFilter}
    `;

    const res = await knex.raw(query);

    return res?.rows;
  }

  async getGeneralSupplyInfo(knex: Knex) {
    const query = `
      SELECT
          (SELECT SUM(tokens_sold) FROM payable_transactions)        AS sold_out,
          (SELECT value FROM config WHERE key = 'total_supply')       AS total_supply,
          (SELECT value FROM config WHERE key = 'presale_supply')     AS presale_supply;
    `;

    const res = await knex.raw(query);

    return {
      soldOutSupply: Math.round(Number(res?.rows[0].sold_out)),
      totalSupply: Number(res?.rows[0].total_supply),
      presaleSupply: Number(res?.rows[0].presale_supply),
    };
  }

  async getTopReferrals() {
    const url = this.projectURL;
    const apiKey = this.projectApiKey;

    const client = new Axios({
      baseURL: url,
      headers: {
        'x-api-key': apiKey,
        Accept: 'application/json',
      },
    });

    const res = await client.get(`/sales/list/top`, {});

    return JSON.parse(res?.data)?.items;
  }

  getUsdAmountQuery(excludeCommissions: boolean) {
    if (excludeCommissions) {
      //calc net revenue of transaction without commission
      return `CASE
                WHEN referral IS NULL OR referral IN ('${this.SOL_ZERO_REF}', '${ZERO_ADDRESS}')
                    THEN usd_amount
                ELSE usd_amount - (usd_amount * c_percent / 100)
            END`;
    }

    return 'usd_amount';
  }

  async uploadStats(knex: Knex, data: UserStatsRequest) {
    await knex('purchase_stats_reported').insert({
      ip: data.ip,
      address: data.address,
      value: data.value,
      currency: data.currency,
      transaction_id: data.transaction_id,
      chain_name: data.chain_name,
      token_name: data.token_name,
      utm_source: data.utm_source,
      utm_medium: data.utm_medium,
      utm_campaign: data.utm_campaign,
      source: data.source,
      twclid: data.twClickId,
      received: new Date().toUTCString(),
      wallet_type: data.wallet_type,
      device_type: data.device,
      browser_type: data.browser,
      os_type: data.os,
      locale: data.locale,
    });

    if (data.twClickId) {
      const url = this.postbackUrl(data);
      if (!url) return;
      try {
        await axios.get(url);
      } catch (e) {
        throw new Error(`Postback error: ${e}`);
      }
    }
  }
}
