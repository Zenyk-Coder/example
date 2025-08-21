/* eslint-disable @typescript-eslint/no-explicit-any */
import { Express } from 'express';

import {
  getUsdRaisedPerCountry,
  getUsdRaisedPerToken,
  getAverageInvestmentTicket,
  getTopReferrals,
  getUsdRaisedPerWallet,
  getSalesGeneralInfo,
  getGeneralSupplyInfo,
} from '../services/visualizer.service';

import { convertBooleanStringtoBoolean } from '../shared/utils';

export const applyVisualizer = (app: Express) => {
  app.get('/masterpage/sales/general-info', (req, res, next) => {
    getSalesGeneralInfo(
      req.query,
      convertBooleanStringtoBoolean(req.query.excludeCommissions),
      Boolean(req.query.f),
    )
      .then((r) => res.json(r))
      .catch(next);
  });

  app.get('/masterpage/sales/supply-info', (req, res, next) => {
    getGeneralSupplyInfo(Boolean(req.query.f))
      .then((r) => res.json(r))
      .catch(next);
  });

  app.get('/masterpage/sales/usd-raised-per-country', (req, res, next) => {
    getUsdRaisedPerCountry(
      req.query as any,
      convertBooleanStringtoBoolean(req.query.excludeCommissions),
      Boolean(req.query.f),
    )
      .then((items) => res.json({ items }))
      .catch(next);
  });

  app.get('/masterpage/sales/usd-raised-per-token', (req, res, next) => {
    getUsdRaisedPerToken(
      req.query as any,
      convertBooleanStringtoBoolean(req.query.excludeCommissions),
      Boolean(req.query.f),
    )
      .then((items) => res.json({ items }))
      .catch(next);
  });

  app.get('/masterpage/sales/usd-raised-per-wallet', (req, res, next) => {
    getUsdRaisedPerWallet(
      req.query as any,
      convertBooleanStringtoBoolean(req.query.excludeCommissions),
      Boolean(req.query.f),
    )
      .then((items) => res.json({ items }))
      .catch(next);
  });

  app.get('/masterpage/sales/average-investment-ticket', (req, res, next) => {
    getAverageInvestmentTicket(
      req.query as any,
      convertBooleanStringtoBoolean(req.query.excludeCommissions),
      Boolean(req.query.f),
    )
      .then((items) => res.json({ items }))
      .catch(next);
  });

  app.get('/masterpage/sales/top-referrals', (req, res, next) => {
    getTopReferrals(Boolean(req.query.f))
      .then((items) => res.json({ items }))
      .catch(next);
  });
};
