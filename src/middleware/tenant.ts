
import { Request, Response, NextFunction } from 'express';

export const tenantMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'] as string;
  if (!apiKey) return res.status(401).json({ error: { code: 'NO_KEY', message: 'API key required' } });

  // attach tenant (mock)
  (req as any).tenantId = apiKey.split("_")[0];
  next();
};
