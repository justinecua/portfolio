import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { imageSize } from "image-size";
import satori from "satori";
import { parseImages } from "../src/utils/parseImages.js";
import { LINK_SIZE, STORY_SIZE, linkCard, storyCard } from "./card-layouts.mjs";
import { SITE_URL, fetchPosts, root } from "./posts.mjs";

const FONT_CSS = "https://api.fontshare.com/v2/css?f[]=general-sans@500,600&display=swap";
const dist = resolve(root, process.env.CARDS_DIST || "dist");

async function download(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function loadFonts() {
  const css = (await download(FONT_CSS)).toString();
  return Promise.all(
    css
      .split("@font-face")
      .slice(1)
      .map(async (face) => {
        const url = face.match(/url\(['"]?([^'")]+\.woff)['"]?\)/)[1];
        return {
          name: "General Sans",
          weight: Number(face.match(/font-weight:\s*(\d+)/)[1]),
          style: "normal",
          data: await download(url.startsWith("//") ? `https:${url}` : url),
        };
      }),
  );
}

function toImage(data) {
  const { width, height, type } = imageSize(data);
  const mime = type === "jpg" ? "jpeg" : type;
  return { width, height, src: `data:image/${mime};base64,${data.toString("base64")}` };
}

async function postImages(post) {
  const block = post.content.find((b) => b.type === "image");
  if (!block) return [];
  return Promise.all(
    parseImages(block.text).map(async ({ src }) =>
      toImage(src.startsWith("/") ? readFileSync(resolve(root, `public${src}`)) : await download(src)),
    ),
  );
}

async function renderPng(layout, size, fonts) {
  const svg = await satori(layout, { ...size, fonts });
  return new Resvg(svg).render().asPng();
}

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setMeta(html, name, value) {
  const pattern = new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`index.html has no ${name} tag`);
  return html.replace(pattern, (_, start, end) => start + escapeHtml(value) + end);
}

function postHtml(template, post, imageUrl) {
  const title = `${post.title} | Justine Cua`;
  const url = `${SITE_URL}/blog/${post.id}`;
  const tags = {
    description: post.excerpt,
    "og:type": "article",
    "og:title": post.title,
    "og:description": post.excerpt,
    "og:url": url,
    "og:image": imageUrl,
    "og:image:alt": post.title,
    "twitter:card": "summary_large_image",
    "twitter:title": post.title,
    "twitter:description": post.excerpt,
    "twitter:image": imageUrl,
  };
  return Object.entries(tags)
    .reduce((html, [name, value]) => setMeta(html, name, value), template)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + url);
}

async function writePost(post, { template, fonts, author }) {
  const card = { post, images: await postImages(post), author };
  const link = await renderPng(linkCard(card), LINK_SIZE, fonts);
  const story = await renderPng(storyCard(card), STORY_SIZE, fonts);
  const version = createHash("sha256").update(link).digest("hex").slice(0, 8);
  const imageUrl = `${SITE_URL}/cards/${post.id}.png?v=${version}`;
  writeFileSync(resolve(dist, `cards/${post.id}.png`), link);
  writeFileSync(resolve(dist, `stories/${post.id}.png`), story);
  writeFileSync(resolve(dist, `blog/${post.id}.html`), postHtml(template, post, imageUrl));
}

async function generate() {
  const posts = await fetchPosts();
  if (!posts.length) return;

  const fonts = await loadFonts();
  const author = toImage(readFileSync(resolve(root, "scripts/author.jpg")));
  const template = readFileSync(resolve(dist, "index.html"), "utf8");
  for (const folder of ["blog", "cards", "stories"]) {
    mkdirSync(resolve(dist, folder), { recursive: true });
  }

  let made = 0;
  for (const post of posts) {
    try {
      await writePost(post, { template, fonts, author });
      made += 1;
    } catch (err) {
      console.warn(`cards: skipped "${post.title}" (${err.message})`);
    }
  }
  console.log(`cards: made previews for ${made} of ${posts.length} blog posts`);
}

try {
  await generate();
} catch (err) {
  console.warn(`cards: ${err.message}; posts keep the default preview`);
}
