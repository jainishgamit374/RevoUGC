const SITE_URL = process.env.SITE_URL || "https://www.revougc.com";

const SEO_PAGES = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/about", changefreq: "monthly", priority: 0.8 },
  { path: "/local-brands", changefreq: "weekly", priority: 0.9 },
  { path: "/online-brands", changefreq: "weekly", priority: 0.9 },
  { path: "/website", changefreq: "monthly", priority: 0.8 },
  { path: "/feedback", changefreq: "monthly", priority: 0.6 },
  { path: "/privacy-policy", changefreq: "yearly", priority: 0.3 },
  { path: "/terms", changefreq: "yearly", priority: 0.3 },
];

module.exports = {
  SITE_URL,
  SEO_PAGES,
};
