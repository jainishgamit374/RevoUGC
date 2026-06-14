const multer = require("multer");

const allowedMimeTypes = new Set([
  "video/mp4",
  "video/webm",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    if (allowedMimeTypes.has(file.mimetype)) {
      cb(null, true);
      return;
    }

    cb(new Error("Only MP4 and WebM videos are allowed."));
  },
});

module.exports = {
  upload,
};
