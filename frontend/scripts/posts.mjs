import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE_URL = "https://justinecua.online";
export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function apiBase() {
  if (process.env.VITE_API_BASE_URL) return process.env.VITE_API_BASE_URL;
  try {
    const env = readFileSync(resolve(root, ".env"), "utf8");
    const line = env.split("\n").find((l) => l.startsWith("VITE_API_BASE_URL="));
    return line?.slice("VITE_API_BASE_URL=".length).trim().replace(/^["']|["']$/g, "");
  } catch {
    return undefined;
  }
}

async function requestPosts(base) {
  const res = await fetch(new URL("posts/", base), { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`answered ${res.status}`);
  return res.json();
}

export async function fetchPosts() {
  const bases = [apiBase(), `${SITE_URL}/api/`].filter((base) => base?.startsWith("http"));
  for (const base of bases) {
    try {
      return await requestPosts(base);
    } catch (err) {
      console.warn(`posts: could not load from ${base} (${err.message})`);
    }
  }
  console.warn("posts: none loaded; building without blog posts");
  return [];
}
