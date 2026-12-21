// Runs after `vite build`: turns every route into real HTML with its own SEO tags,
// then writes sitemap.xml, llms.txt and llms-full.txt. Guides come from GUIDES in blog.js,
// so a new guide is picked up automatically.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { render, GUIDES } from "../dist-ssr/entry-server.js";

const SITE = "https://samknowsai.vercel.app";
const OG_IMAGE = `${SITE}/images/og.png`;
const INSTAGRAM = "https://www.instagram.com/samknows.ai/";
const HOME = {
  title: "samknows.ai: Free Claude and AI Guides, Explained Step by Step",
  description:
    "Free Claude and AI guides by Sam: setups, skills and prompts explained step by step, with every command ready to copy.",
};

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// "December 21, 2026 · 7 min read" -> "2026-12-21"
const isoDate = (meta) => new Date(`${meta.split("·")[0].trim()} UTC`).toISOString().slice(0, 10);

const sam = { "@type": "Person", "@id": `${SITE}/#sam`, name: "Sam", alternateName: "samknows.ai", url: SITE, sameAs: [INSTAGRAM] };
const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "samknows.ai",
  url: SITE,
  description: HOME.description,
  inLanguage: "en",
  author: { "@id": `${SITE}/#sam` },
  publisher: { "@id": `${SITE}/#sam` },
  creator: { "@type": "Organization", name: "lowdevco" },
};

function head({ title, description, url, type, jsonld, published }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="samknows.ai" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="samknows.ai: free Claude and AI guides by Sam" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...(published
      ? [
          `<meta property="article:published_time" content="${published}" />`,
          `<meta property="article:author" content="Sam" />`,
        ]
      : []),
    // "<" escaped so text inside JSON can never close the script tag.
    `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": jsonld }).replace(/</g, "\\u003c")}</script>`,
  ];
  return tags.join("\n    ");
}

const template = readFileSync("dist/index.html", "utf8");
const page = (path, seo) =>
  template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(seo))
    .replace('<div id="root"></div>', `<div id="root" data-path="${path}">${render(path)}</div>`);

// Home
writeFileSync(
  "dist/index.html",
  page("/", {
    ...HOME,
    url: `${SITE}/`,
    type: "website",
    jsonld: [
      website,
      sam,
      {
        "@type": "ItemList",
        name: "Guides",
        itemListElement: GUIDES.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + g.path, name: g.title })),
      },
    ],
  }),
);

// Guides: dist/<path>.html, served at /<path> by cleanUrls in vercel.json.
for (const g of GUIDES) {
  const url = SITE + g.path;
  const date = isoDate(g.meta);
  writeFileSync(
    `dist${g.path}.html`,
    page(g.path, {
      title: `${g.title} | samknows.ai`,
      description: g.dek,
      url,
      type: "article",
      published: date,
      jsonld: [
        website,
        sam,
        {
          "@type": "BlogPosting",
          headline: g.title,
          description: g.dek,
          url,
          mainEntityOfPage: url,
          image: OG_IMAGE,
          datePublished: date,
          dateModified: date,
          inLanguage: "en",
          author: { "@id": `${SITE}/#sam` },
          publisher: { "@id": `${SITE}/#sam` },
          isPartOf: { "@id": `${SITE}/#website` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Guides", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: g.title, item: url },
          ],
        },
      ],
    }),
  );
}

// sitemap.xml
const newest = GUIDES.map((g) => isoDate(g.meta)).sort().at(-1);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${newest}</lastmod></url>
${GUIDES.map((g) => `  <url><loc>${SITE}${g.path}</loc><lastmod>${isoDate(g.meta)}</lastmod></url>`).join("\n")}
</urlset>
`,
);

// llms.txt (llmstxt.org): a short map of the site for AI assistants.
const intro = `# samknows.ai

> ${HOME.description}

Written by Sam (Instagram: @samknows.ai, ${INSTAGRAM}). Website by lowdevco.
Every guide is free. Prompts and commands in the guides are meant to be copied as written.`;
writeFileSync(
  "dist/llms.txt",
  `${intro}

## Guides

${GUIDES.map((g) => `- [${g.title}](${SITE}${g.path}): ${g.dek}`).join("\n")}

## Optional

- [Full text of every guide](${SITE}/llms-full.txt)
- [Sitemap](${SITE}/sitemap.xml)
`,
);

// llms-full.txt: the readable text of every guide, as rough Markdown.
const decode = (s) =>
  s
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const toMarkdown = (html) =>
  decode(
    html
      .slice(html.indexOf('class="post-content gz-article"'))
      .replace(/^[^>]*>/, "")
      .replace(/<svg[\s\S]*?<\/svg>/g, "")
      .replace(/<button[\s\S]*?<\/button>/g, "")
      .replace(/<a [^>]*class="gz-anchor"[^>]*>[\s\S]*?<\/a>/g, "")
      .replace(/<h2[^>]*>/g, "\n\n## ").replace(/<h3[^>]*>/g, "\n\n### ")
      .replace(/<pre>/g, "\n\n```\n").replace(/<\/pre>/g, "\n```\n")
      .replace(/<li[^>]*>/g, "\n- ")
      .replace(/<\/(p|h2|h3|ul|ol|table|figure|figcaption)>/g, "\n\n")
      .replace(/<\/t[dh]>/g, " | ").replace(/<\/tr>/g, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
writeFileSync(
  "dist/llms-full.txt",
  `${intro}

${GUIDES.map((g) => `---\n\n# ${g.title}\n\nURL: ${SITE}${g.path}\nPublished: ${isoDate(g.meta)}\nAuthor: Sam\n\n${toMarkdown(render(g.path))}`).join("\n\n")}
`,
);

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${GUIDES.length + 1} pages, sitemap.xml, llms.txt, llms-full.txt`);
