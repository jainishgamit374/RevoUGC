const { SITE_URL } = require("../config/seo.config");

function buildRobotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /login
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /admin
Disallow: /login

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function robotsHandler(req, res) {
  res.setHeader("Content-Type", "text/plain; charset=UTF-8");
  res.status(200).send(buildRobotsTxt());
}

module.exports = {
  buildRobotsTxt,
  robotsHandler,
};
