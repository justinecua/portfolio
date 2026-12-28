// Writes public/sitemap.xml before each build: the fixed pages plus every
// blog post from the API. If the API can't be reached, only the fixed pages
// are listed and the build carries on.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SITE_URL, fetchPosts, root } from "./posts.mjs";

const pages = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/projects", priority: "0.9", changefreq: "weekly" },
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
  { path: "/certificates", priority: "0.6", changefreq: "monthly" },
  { path: "/prototypes", priority: "0.6", changefreq: "monthly" },
];

const posts = await fetchPosts();
for (const p of posts) {
  pages.push({
    path: `/blog/${p.id}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: p.published_date?.slice(0, 10),
  });
}
console.log(`sitemap: added ${posts.length} blog posts`);

const urls = pages
  .map(
    ({ path, priority, changefreq, lastmod }) =>
      `  <url>\n    <loc>${SITE_URL}${path}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
      `    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  )
  .join("\n");

writeFileSync(
  resolve(root, "public/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
