#!/usr/bin/env node
// Syncs catalog data from the Amazon Creators API into a generated snapshot the site reads at build time.
//
// Credentials come from the environment (Vercel project env vars on deploy) or from
// .env.local (gitignored) locally, never from source:
//   CREATORS_API_CLIENT_ID, CREATORS_API_CLIENT_SECRET
// Run:  node scripts/sync-amazon.mjs          (fails loudly on any error)
//       node scripts/sync-amazon.mjs --soft   (build step: on any error, warns and keeps the
//                                              committed snapshot so a deploy never breaks)
// Output: src/lib/editorial/amazon-snapshot.generated.ts
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PARTNER_TAG = "thebest07bf-20"; // Amazon Associates ID for this site
const MARKETPLACE = "www.amazon.com";
const TOKEN_URL = "https://api.amazon.com/auth/o2/token";
const API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const OUT = join(ROOT, "src/lib/editorial/amazon-snapshot.generated.ts");

function loadEnv(path) {
  if (!existsSync(path)) return {};
  return Object.fromEntries(
    readFileSync(path, "utf8")
      .split("\n")
      .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
      .map((l) => {
        const i = l.indexOf("=");
        return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      }),
  );
}

// Every ASIN the site links to, read from source so the snapshot can't drift from the UI.
function collectAsins() {
  const sources = [
    "src/lib/editorial/catalog.ts",
    "src/components/editorial/featured-recommendations.tsx",
    "src/routes/index.tsx",
    "src/lib/editorial/best-sellers.ts",
    "src/lib/editorial/guide-products.ts",
  ];
  const found = new Set();
  for (const rel of sources) {
    const text = readFileSync(join(ROOT, rel), "utf8");
    for (const m of text.matchAll(/\b(B[0-9A-Z]{9})\b/g)) found.add(m[1]);
  }
  return [...found].sort();
}

async function getToken(env) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: env.CREATORS_API_CLIENT_ID,
      client_secret: env.CREATORS_API_CLIENT_SECRET,
      scope: "creatorsapi::default",
    }),
  });
  if (!res.ok) throw new Error(`Token request failed: HTTP ${res.status}`);
  return (await res.json()).access_token;
}

const RESOURCES = [
  "images.primary.large",
  "itemInfo.title",
  "itemInfo.byLineInfo",
  "offersV2.listings.price",
  "offersV2.listings.availability",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Retries rate-limited (429) and transient (5xx) responses with exponential backoff.
async function postWithRetry(url, init) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, init);
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await sleep(1500 * 2 ** attempt);
      continue;
    }
    return res;
  }
}

async function getItems(token, ids) {
  const res = await postWithRetry(API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "x-marketplace": MARKETPLACE,
    },
    body: JSON.stringify({
      itemIds: ids,
      itemIdType: "ASIN",
      marketplace: MARKETPLACE,
      partnerTag: PARTNER_TAG,
      resources: RESOURCES,
    }),
  });
  if (!res.ok) throw new Error(`GetItems failed: HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const fileEnv = loadEnv(join(ROOT, ".env.local"));
  const env = {
    CREATORS_API_CLIENT_ID: process.env.CREATORS_API_CLIENT_ID || fileEnv.CREATORS_API_CLIENT_ID,
    CREATORS_API_CLIENT_SECRET:
      process.env.CREATORS_API_CLIENT_SECRET || fileEnv.CREATORS_API_CLIENT_SECRET,
  };
  if (!env.CREATORS_API_CLIENT_ID || !env.CREATORS_API_CLIENT_SECRET) {
    throw new Error("Missing CREATORS_API_CLIENT_ID / CREATORS_API_CLIENT_SECRET in .env.local");
  }
  const asins = collectAsins();
  const token = await getToken(env);

  const snapshot = {};
  for (let i = 0; i < asins.length; i += 10) {
    if (i > 0) await sleep(1200); // stay under the API's request-rate limit between batches
    const data = await getItems(token, asins.slice(i, i + 10));
    for (const item of data.itemsResult?.items ?? []) {
      const listing = item.offersV2?.listings?.[0];
      const amount = listing?.price?.money?.amount;
      snapshot[item.asin] = {
        title: item.itemInfo?.title?.displayValue ?? "",
        brand: item.itemInfo?.byLineInfo?.brand?.displayValue ?? "",
        price: typeof amount === "number" ? amount : null,
        image: item.images?.primary?.large?.url ?? "",
        available: listing?.availability?.type !== "OUT_OF_STOCK" && typeof amount === "number",
      };
    }
    for (const err of data.errors ?? []) {
      console.warn(`[sync] ${err.code}: ${err.message}`);
    }
  }

  const missing = asins.filter((a) => !snapshot[a]);
  // A partial response would blank out products on the site; keep the last good snapshot instead.
  if (Object.keys(snapshot).length < asins.length * 0.8) {
    throw new Error(
      `API returned only ${Object.keys(snapshot).length}/${asins.length} ASINs; snapshot not replaced`,
    );
  }
  const syncedAt = new Date().toISOString().slice(0, 10);
  const body = Object.keys(snapshot)
    .sort()
    .map((a) => `  ${JSON.stringify(a)}: ${JSON.stringify(snapshot[a])},`)
    .join("\n");
  writeFileSync(
    OUT,
    `// Generated by scripts/sync-amazon.mjs. Do not edit by hand.\n` +
      `// Synced ${syncedAt} from the Amazon Creators API (${MARKETPLACE}).\n\n` +
      `export interface AmazonSnapshotItem {\n  title: string;\n  brand: string;\n  price: number | null;\n  image: string;\n  available: boolean;\n}\n\n` +
      `export const AMAZON_SYNCED_AT = ${JSON.stringify(syncedAt)};\n\n` +
      `export const AMAZON_SNAPSHOT: Record<string, AmazonSnapshotItem> = {\n${body}\n};\n`,
  );
  console.log(`[sync] ${Object.keys(snapshot).length}/${asins.length} ASINs written to ${OUT}`);
  if (missing.length) console.warn(`[sync] not returned by API: ${missing.join(", ")}`);
}

const SOFT = process.argv.includes("--soft");

main().catch((err) => {
  if (SOFT) {
    console.warn(`[sync] skipped, keeping the committed snapshot: ${err.message}`);
    return;
  }
  console.error(`[sync] ${err.message}`);
  process.exit(1);
});
