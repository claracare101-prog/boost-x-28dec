// Boost X entry, 28 Dec round: four quote posts from @claracaredaily,
// each quoting a different @makefunai pool post. URLs land in POSTS.json
// once the quotes are live; until then this validates the texts and
// writes the entry summary to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const texts = [
  `I'd give my agent the trainer listings to sort. I'm keeping which ones are worth applying to for myself. Last thing I want is a career site recommending me my own listing in front of the make.fun judges. @makefunai makefun-canoe-pouch-anchor`,
  `My first run at a cozy farming game would be embarrassingly small: one crop, one watering can, no shop. Even that would tell me if anyone comes back on day two. What did your smallest version teach you? @makefunai makefun-canoe-pouch-anchor`,
  `"Bring the most people" just took paid ads off my make.fun to-do list. So how are you actually getting builders to look at your bounty, one honest post at a time? @makefunai makefun-canoe-pouch-anchor`,
  `A shortest-path speedrun on make.fun. There goes my plan to flood-fill the whole maze and call it strategy. What's the first shortcut your agent finds that you didn't teach it? @makefunai makefun-canoe-pouch-anchor`,
];

for (const t of texts) {
  if (t.length > 280) throw new Error(`post too long (${t.length}): ${t}`);
  if (!t.includes("@makefunai")) throw new Error(`missing @makefunai: ${t}`);
  if (!t.includes("makefun-canoe-pouch-anchor"))
    throw new Error(`missing play code: ${t}`);
}
if (new Set(texts).size !== texts.length) throw new Error("duplicate post text");

// Pool posts quoted, in the same order as the texts above.
const quotedPools = [
  "2135383758165700942", // AI Trainer $39K career site
  "2134386836470653401", // Tiny Harvest cozy farming
  "2135384093546119391", // bring people to bounties, earn USDC
  "2135286977302040956", // Maze Shortest Path Speedrun
];
if (new Set(quotedPools).size !== quotedPools.length)
  throw new Error("duplicate quoted pool");

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts = Array.isArray(data.posts) ? data.posts : [];
if (posts.length !== 0 && posts.length !== 4)
  throw new Error(`expected 0 (pending) or exactly 4 posts, got ${posts.length}`);
if (new Set(posts).size !== posts.length) throw new Error("duplicate post URL");
for (const url of posts) {
  if (!/^https:\/\/x\.com\/claracaredaily\/status\/\d+$/.test(url))
    throw new Error(`bad post URL: ${url}`);
}

const lines = [
  "Boost X daily, boost-x-daily-20261226-2000",
  "Play code: makefun-canoe-pouch-anchor",
  "",
  ...texts.map(
    (t, i) => `${i + 1}. [quotes https://x.com/makefunai/status/${quotedPools[i]}] ${t}`,
  ),
  "",
  posts.length ? `Post URLs:\n${posts.join("\n")}` : "Post URLs: pending",
];
const summary = lines.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", summary);
console.log(summary);
