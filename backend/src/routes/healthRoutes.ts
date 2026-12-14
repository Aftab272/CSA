import { Router, Request, Response } from 'express';
import { ENV } from '../config/env.js';

export const healthRouter = Router();

healthRouter.get('/health', async (req: Request, res: Response) => {
  if (req.query.check === 'gemini' && ENV.GEMINI_API_KEY) {
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', {
        headers: { 'x-goog-api-key': ENV.GEMINI_API_KEY },
      });
      const data: any = await r.json().catch(() => ({}));
      return res.json({ geminiConfigured: true, geminiStatus: r.status, geminiError: data?.error?.message || null });
    } catch (e: any) {
      return res.json({ geminiConfigured: true, geminiStatus: 0, geminiError: e?.message || 'fetch failed' });
    }
  }
  res.json({
    status: 'healthy',
    name: 'Beemim AI Backend',
    service: 'Creative Stack Agency',
    timestamp: new Date().toISOString(),
    environment: ENV.NODE_ENV,
    geminiConfigured: Boolean(ENV.GEMINI_API_KEY && ENV.GEMINI_API_KEY.length > 5),
  });
});
