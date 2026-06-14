try {
  // Load local environment variables when the Express server is started directly.
  process.loadEnvFile?.();
} catch (error) {
  if (error?.code !== "ENOENT") {
    console.warn("Failed to load .env file:", error.message);
  }
}

const express = require("express");
const cors = require("cors");
const path = require("path");
const { connectDatabase } = require("./config/database");
const { compressionMiddleware } = require("./middleware/compression");
const { cacheHeaders } = require("./middleware/cacheHeaders");
const { serveModernImages } = require("./middleware/serveModernImages");
const { apiRateLimiter, authRateLimiter } = require("./middleware/rateLimit");
const { productsRouter } = require("./routes/products");
const { videosRouter } = require("./routes/videos");
const { contactRouter } = require("./routes/contact");
const { sitemapHandler } = require("./seo/sitemap");
const { robotsHandler } = require("./seo/robots");

const app = express();
connectDatabase();

app.disable("x-powered-by");
app.set("trust proxy", true);

app.use(compressionMiddleware);
app.use(cacheHeaders);
app.use("/api", cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.use("/api", apiRateLimiter);
app.use("/api/auth", authRateLimiter);
app.use("/api/products", productsRouter);
app.use("/api/videos", videosRouter);
app.use("/api/contact", contactRouter);

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// Permanent redirects preserve link equity and consolidate duplicate URLs.
app.get("/home", (req, res) => res.redirect(301, "/"));
app.get("/index", (req, res) => res.redirect(301, "/"));
app.get("/services/ugc", (req, res) => res.redirect(301, "/online-brands"));
app.get("/services/local", (req, res) => res.redirect(301, "/local-brands"));

app.get("/sitemap.xml", sitemapHandler);
app.get("/robots.txt", robotsHandler);

const distPath = path.resolve(__dirname, "../dist");
app.use(serveModernImages(distPath));
app.use(express.static(distPath));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`SEO-ready Express server running on port ${PORT}`);
});
