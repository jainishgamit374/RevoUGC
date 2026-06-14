// Cache static assets aggressively while keeping HTML fresh.
function cacheHeaders(req, res, next) {
  const isStaticAsset = /\.(?:js|css|png|jpe?g|webp|svg|gif|ico|woff2?)$/i.test(req.path);

  if (isStaticAsset) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  } else {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600, stale-while-revalidate=86400");
  }

  next();
}

module.exports = {
  cacheHeaders,
};
