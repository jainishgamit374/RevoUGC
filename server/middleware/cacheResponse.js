const NodeCache = require('node-cache');

const apiCache = new NodeCache({
  stdTTL: 60,
  checkperiod: 120,
  useClones: false,
});

/**
 * Generic API cache middleware with per-route TTL.
 * Usage: router.get('/items', cacheMiddleware({ ttl: 120 }), handler)
 */
function cacheMiddleware({ ttl = 60, keyGenerator } = {}) {
  return (req, res, next) => {
    if (req.method !== 'GET') return next();

    const cacheKey = keyGenerator
      ? keyGenerator(req)
      : `${req.originalUrl}|${JSON.stringify(req.query || {})}`;

    const cached = apiCache.get(cacheKey);
    if (cached) {
      res.setHeader('X-Cache', 'HIT');
      return res.status(200).json(cached);
    }

    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        apiCache.set(cacheKey, body, ttl);
        res.setHeader('X-Cache', 'MISS');
      }
      return originalJson(body);
    };

    next();
  };
}

function clearCacheByPrefix(prefix) {
  const keys = apiCache.keys().filter((key) => key.startsWith(prefix));
  if (keys.length) apiCache.del(keys);
}

module.exports = {
  cacheMiddleware,
  clearCacheByPrefix,
  apiCache,
};
