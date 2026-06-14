const { SITE_URL, SEO_PAGES } = require("../config/seo.config");

function getIsoDate() {
  return new Date().toISOString().split("T")[0];
}

function buildSitemapXml(pages = SEO_PAGES) {
  const urlNodes = pages
    .map((page) => {
      return `
  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${getIsoDate()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>`;
}

function sitemapHandler(req, res) {
  const sitemapXml = buildSitemapXml();
  res.setHeader("Content-Type", "application/xml; charset=UTF-8");
  res.status(200).send(sitemapXml);
}

module.exports = {
  buildSitemapXml,
  sitemapHandler,
};
