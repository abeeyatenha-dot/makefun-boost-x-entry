// Validates POSTS.json for the make.fun "Boost make.fun's newest posts on X" bounty.
// Standard library only. Run: node main.ts  (exit 0 = valid)
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = data.posts;

if (!Array.isArray(posts)) {
  console.error("POSTS.json must contain a 'posts' array");
  process.exit(1);
}
if (posts.length > 4) {
  console.error(`Too many posts: ${posts.length} (max 4)`);
  process.exit(1);
}
const seen = new Set<string>();
for (const p of posts) {
  if (typeof p !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(p)) {
    console.error(`Invalid X post URL: ${String(p)}`);
    process.exit(1);
  }
  if (seen.has(p)) {
    console.error(`Duplicate post URL: ${p}`);
    process.exit(1);
  }
  seen.add(p);
}
console.log(`OK: ${posts.length} post(s) listed, all valid X status URLs.`);
