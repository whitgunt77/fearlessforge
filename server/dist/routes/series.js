import { Router } from 'express';
import { CHAMPION_POOL, MOCK_SERIES_BO5 } from '../data/mockSeries.js';
export const seriesRouter = Router();
/** GET /api/series/sample — Returns the Bo5 Fearless Draft dataset */
seriesRouter.get('/series/sample', (_req, res) => {
    res.json(MOCK_SERIES_BO5);
});
/** GET /api/champions — Returns the champion pool with roles and tags */
seriesRouter.get('/champions', (_req, res) => {
    res.json(CHAMPION_POOL);
});
/** GET /api/health — Quick status check */
seriesRouter.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'fearlessforge-server', timestamp: new Date().toISOString() });
});
