/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "http://localhost:3000",
  generateRobotsTxt: true,
  transform: async (config, path) => ({
    loc: path,
    changefreq: "weekly",
    priority: 0.7,
    lastmod: new Date().toISOString(),
  }),
};
