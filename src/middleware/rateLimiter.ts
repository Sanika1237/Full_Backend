
import Redis from 'ioredis';
const redis = new Redis();

export const rateLimiter = async (req, res, next) => {
  const key = `rate:${req.headers['x-api-key']}`;
  const now = Date.now();

  await redis.zadd(key, now, now);
  await redis.zremrangebyscore(key, 0, now - 60000);

  const count = await redis.zcard(key);

  if (count > 1000) {
    return res.status(429).json({
      error: { code: 'RATE_LIMIT', message: 'Global limit exceeded' }
    });
  }

  next();
};
