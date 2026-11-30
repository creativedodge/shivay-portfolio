import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const page = {
  slug: "fly-my-journey",

  title: "Fly My Journey Case Study | Travel Technology by SHIVAY™",

  description:
    "Explore how Fly My Journey connects travel discovery, trip planning, live travel news, AI-assisted queries, traveller rewards, personalized profiles and corporate travel in one platform.",

  canonical:
    "https://portfolio.creativedodge.in/work/fly-my-journey/",

  image: "https://portfolio.creativedodge.in/og-image.jpg",
};

const root = process.cwd();
const sourcePath = path.join(root, "dist", "index.html");

let html = await readFile(sourcePath, "utf8");

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function replaceTag(pattern, replacement) {
  if (pattern.test(html)) {
    html = html.replace(pattern, replacement);
  } else {
    html = html.replace(
      /<\/head>/i,
      `${replacement}\n</head>`
    );
  }
}

replaceTag(
  /<title>[\s\S]*?<\/title>/i,
  `<title>${escapeHtml(page.title)}</title>`
);

replaceTag(
  /<meta\s+name=["']description["'][^>]*\/?>/i,
  `<meta name="description" content="${escapeHtml(page.description)}" />`
);

replaceTag(
  /<link\s+rel=["']canonical["'][^>]*\/?>/i,
  `<link rel="canonical" href="${page.canonical}" />`
);

replaceTag(
  /<meta\s+property=["']og:type["'][^>]*\/?>/i,
  `<meta property="og:type" content="article" />`
);

replaceTag(
  /<meta\s+property=["']og:title["'][^>]*\/?>/i,
  `<meta property="og:title" content="${escapeHtml(page.title)}" />`
);

replaceTag(
  /<meta\s+property=["']og:description["'][^>]*\/?>/i,
  `<meta property="og:description" content="${escapeHtml(page.description)}" />`
);

replaceTag(
  /<meta\s+property=["']og:url["'][^>]*\/?>/i,
  `<meta property="og:url" content="${page.canonical}" />`
);

replaceTag(
  /<meta\s+property=["']og:image["'][^>]*\/?>/i,
  `<meta property="og:image" content="${page.image}" />`
);

replaceTag(
  /<meta\s+name=["']twitter:card["'][^>]*\/?>/i,
  `<meta name="twitter:card" content="summary_large_image" />`
);

replaceTag(
  /<meta\s+name=["']twitter:title["'][^>]*\/?>/i,
  `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
);

replaceTag(
  /<meta\s+name=["']twitter:description["'][^>]*\/?>/i,
  `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
);

replaceTag(
  /<meta\s+name=["']twitter:image["'][^>]*\/?>/i,
  `<meta name="twitter:image" content="${page.image}" />`
);

const outputDir = path.join(root, "dist", "work", page.slug);

await mkdir(outputDir, { recursive: true });

await writeFile(
  path.join(outputDir, "index.html"),
  html,
  "utf8"
);

console.log(`SEO page generated: /work/${page.slug}`);