const fs = require('fs');
const path = require('path');

/**
 * Serves .webp files when browser supports WebP and equivalent asset exists.
 * Keep your existing .jpg/.png URLs in markup and upgrade happens on the server.
 */
function serveModernImages(staticRoot) {
  return (req, _res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();

    const acceptsWebp = req.headers.accept?.includes('image/webp');
    if (!acceptsWebp) return next();

    const [requestPath, queryString = ''] = req.url.split('?');
    if (!/\.(?:png|jpe?g)$/i.test(requestPath)) return next();

    const webpPath = requestPath.replace(/\.(png|jpe?g)$/i, '.webp');
    const fileOnDisk = path.join(staticRoot, webpPath);

    if (fs.existsSync(fileOnDisk)) {
      req.url = queryString ? `${webpPath}?${queryString}` : webpPath;
    }

    next();
  };
}

module.exports = {
  serveModernImages,
};
