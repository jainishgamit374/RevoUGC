const compression = require("compression");

// Brotli/Gzip compression for text payloads. Skip media already compressed.
const compressionMiddleware = compression({
  threshold: 1024,
  memLevel: 8,
  level: 6,
  filter: (req, res) => {
    if (req.headers["x-no-compression"]) {
      return false;
    }

    if (/\.(?:mp4|webm|jpg|jpeg|png|webp|gif|woff2?)$/i.test(req.path)) {
      return false;
    }

    return compression.filter(req, res);
  },
});

module.exports = {
  compressionMiddleware,
};
