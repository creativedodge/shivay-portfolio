import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE_URL = "https://portfolio.creativedodge.in";
const HOME_URL = `${SITE_URL}/`;
const SOCIAL_IMAGE = `${SITE_URL}/og-image.jpg`;
const SOCIAL_IMAGE_ALT = "SHIVAY™ portfolio — Brand Builder & Product Developer";

// SEO copy is based on the project titles, categories and summaries used in
// src/data/case-studies.js. Keep descriptions factual and update them when the
// visible case-study content changes.
const projects = [
  {
    slug: "fly-my-journey",
    name: "Fly My Journey",
    category: "Travel Technology",
    title: "Fly My Journey Case Study | Travel Tech by SHIVAY™",
    description: "Explore Fly My Journey, a travel platform combining trip discovery, holiday packages, live travel news, AI-assisted support, traveller rewards and corporate travel.",
    keywords: ["Fly My Journey", "travel technology", "travel platform", "travel website case study", "AI travel assistant", "corporate travel"],
  },
  {
    slug: "lead-management-system",
    name: "Lead Management System",
    category: "CRM & Lead Management",
    title: "Lead Management System Case Study | SHIVAY™",
    description: "Explore a centralized lead management workspace for enquiries, follow-ups, pipeline activity, campaign tracking, admissions, transactions and reporting.",
    keywords: ["EZETO LMS", "lead management system", "CRM dashboard", "lead tracking", "follow-up management", "pipeline management"],
  },
  {
    slug: "enhancederma",
    name: "Enhance Derma",
    category: "Skincare E-commerce",
    title: "Enhance Derma Website Case Study | SHIVAY™",
    description: "Explore an editorial skincare e-commerce storefront with formulation-led collections, product discovery, serums, cleansers and sun-protection categories.",
    keywords: ["Enhance Derma", "skincare e-commerce", "skincare website", "product discovery", "e-commerce website design"],
  },
  {
    slug: "madan-communication",
    name: "Madan Communication",
    category: "Repair & Retail",
    title: "Madan Communication Website Case Study | SHIVAY™",
    description: "Explore a business website presenting mobile and laptop services, repair offerings, retail information and clear customer enquiry pathways.",
    keywords: ["Madan Communication", "business website", "mobile repair website", "laptop services", "retail website"],
  },
  {
    slug: "the-dentist-studio",
    name: "The Dentist Studio",
    category: "Dental Healthcare",
    title: "The Dentist Studio Website Case Study | SHIVAY™",
    description: "Explore a dental clinic website built to introduce the practice, organize treatment information and guide visitors toward appointment enquiries.",
    keywords: ["The Dentist Studio", "dental clinic website", "healthcare website", "treatment information", "appointment enquiries"],
  },
  {
    slug: "hotel-king-park-avenue",
    name: "Hotel King Park Avenue",
    category: "Hospitality Website",
    title: "Hotel King Park Avenue Website Case Study | SHIVAY™",
    description: "Explore a hospitality website presenting Hotel King Park Avenue, its property information, facilities, visual gallery and guest enquiry paths.",
    keywords: ["Hotel King Park Avenue", "hotel website", "hospitality website", "hotel web design", "guest enquiries"],
  },
  {
    slug: "ab-construction",
    name: "A.B. Construction",
    category: "Construction & Supply",
    title: "A.B. Construction Website Case Study | SHIVAY™",
    description: "Explore a supplier website for construction materials, organized product categories, business information and customer quote enquiries.",
    keywords: ["A.B. Construction", "construction website", "product catalogue", "construction materials", "supplier website"],
  },
  {
    slug: "jai-devi-hospital",
    name: "Jai Devi Hospital",
    category: "Healthcare Website",
    title: "Jai Devi Hospital Website Case Study | SHIVAY™",
    description: "Explore a hospital website that organizes hospital information, care services, doctor details and contact or appointment enquiry paths.",
    keywords: ["Jai Devi Hospital", "hospital website", "healthcare website", "doctor information", "patient enquiries"],
  },
  {
    slug: "bv-mahasabha",
    name: "Bhartiya Vaishya Mahasabha",
    category: "Community & Organization Portal",
    title: "Bhartiya Vaishya Mahasabha Website Case Study | SHIVAY™",
    description: "Explore an organization portal presenting Bhartiya Vaishya Mahasabha, its identity, community information, updates, activities and contact pathways.",
    keywords: ["Bhartiya Vaishya Mahasabha", "organization website", "community portal", "association website", "information portal"],
  },
  {
    slug: "dr-sovik-yadav-ortho-care",
    name: "Dr. Sovik Yadav Ortho Care",
    category: "Orthopaedic & Clinic Website",
    title: "Dr. Sovik Yadav Ortho Care Website Case Study | SHIVAY™",
    description: "Explore a specialist clinic website presenting orthopaedic care information, doctor details, treatment guidance and consultation enquiries.",
    keywords: ["Dr. Sovik Yadav Ortho Care", "orthopaedic clinic website", "specialist clinic website", "doctor profile", "consultation enquiries"],
  },
  {
    slug: "creative-dodge-technologies",
    name: "Creative Dodge Technologies",
    category: "Digital Venture",
    title: "Creative Dodge Technologies Case Study | SHIVAY™",
    description: "Explore Creative Dodge Technologies, a growing technology venture bringing digital services, brand experiences, business solutions and product initiatives together.",
    keywords: ["Creative Dodge Technologies", "digital venture", "technology brand", "digital products", "business solutions"],
  },
  {
    slug: "edunexa",
    name: "EduNexa",
    category: "Education Management",
    title: "EduNexa Case Study | Education Management by SHIVAY™",
    description: "Explore EduNexa, an education-management product initiative for institutional dashboards, academic administration, student and staff records, admissions and fee workflows.",
    keywords: ["EduNexa", "education management system", "school management platform", "EdTech", "institution dashboard"],
  },
  {
    slug: "hospital-management-system",
    name: "Hospital Management System",
    category: "Healthcare Technology",
    title: "Hospital Management System Case Study | SHIVAY™",
    description: "Explore the direction of an internal hospital-management product initiative focused on hospital operations, multi-doctor structure and department workflows.",
    keywords: ["hospital management system", "healthcare technology", "hospital operations", "hospital software concept", "department workflows"],
  },
  {
    slug: "evolink",
    name: "EVOLINK",
    category: "Long-Term Product Vision",
    title: "EVOLINK Case Study | Learning, Earning & Hiring by SHIVAY™",
    description: "Explore EVOLINK, a long-term product vision for connecting skill development, learning pathways, earning opportunities, hiring and professional community.",
    keywords: ["EVOLINK", "learning earning hiring", "skill development platform", "professional ecosystem", "product vision"],
  },
];

const root = process.cwd();
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const escapeXml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

function upsertMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*\\/?\\s*>`, "i");
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `  ${tag}\n  </head>`);
}

function upsertCanonical(html, url) {
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*\/?\s*>/i;
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `  ${tag}\n  </head>`);
}

function buildStructuredData(project, url) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: project.title,
    description: project.description,
    url,
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      name: "SHIVAY™",
      url: HOME_URL,
    },
    author: {
      "@type": "Person",
      name: "Shivay",
      url: HOME_URL,
    },
    about: {
      "@type": "Thing",
      name: project.name,
      description: project.category,
    },
    keywords: project.keywords,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: HOME_URL },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
        { "@type": "ListItem", position: 3, name: project.name, item: url },
      ],
    },
  };
}

function createProjectHtml(template, project) {
  const canonical = `${SITE_URL}/work/${project.slug}/`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(project.title)}</title>`);
  html = upsertMeta(html, "name", "description", project.description);
  html = upsertMeta(html, "name", "robots", "index, follow");
  html = upsertMeta(html, "name", "author", "Shivay");
  html = upsertCanonical(html, canonical);

  html = upsertMeta(html, "property", "og:type", "article");
  html = upsertMeta(html, "property", "og:site_name", "SHIVAY™");
  html = upsertMeta(html, "property", "og:title", project.title);
  html = upsertMeta(html, "property", "og:description", project.description);
  html = upsertMeta(html, "property", "og:url", canonical);
  html = upsertMeta(html, "property", "og:locale", "en_IN");
  html = upsertMeta(html, "property", "og:image", SOCIAL_IMAGE);
  html = upsertMeta(html, "property", "og:image:width", "1200");
  html = upsertMeta(html, "property", "og:image:height", "630");
  html = upsertMeta(html, "property", "og:image:type", "image/jpeg");
  html = upsertMeta(html, "property", "og:image:alt", SOCIAL_IMAGE_ALT);
  html = upsertMeta(html, "property", "article:section", project.category);

  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", project.title);
  html = upsertMeta(html, "name", "twitter:description", project.description);
  html = upsertMeta(html, "name", "twitter:image", SOCIAL_IMAGE);
  html = upsertMeta(html, "name", "twitter:image:alt", SOCIAL_IMAGE_ALT);

  const jsonLd = JSON.stringify(buildStructuredData(project, canonical), null, 2);
  const schemaTag = `<script type="application/ld+json" id="case-study-jsonld">${jsonLd}</script>`;
  html = html.replace(/<script\s+type=["']application\/ld\+json["']\s+id=["']case-study-jsonld["'][^>]*>[\s\S]*?<\/script>/i, "");
  html = html.replace(/<\/head>/i, `  ${schemaTag}\n  </head>`);

  return html;
}

async function main() {
  try {
    await access(templatePath);
  } catch {
    throw new Error(`Production template not found at ${templatePath}. Run vite build before this script.`);
  }

  const template = await readFile(templatePath, "utf8");
  const generated = [];

  for (const project of projects) {
    const outputDir = path.join(distDir, "work", project.slug);
    await mkdir(outputDir, { recursive: true });
    const outputPath = path.join(outputDir, "index.html");
    await writeFile(outputPath, createProjectHtml(template, project), "utf8");
    generated.push(`${SITE_URL}/work/${project.slug}/`);
    console.log(`SEO page generated: /work/${project.slug}/`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemapUrls = [HOME_URL, ...generated];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`;

  const publicDir = path.join(root, "public");
  await mkdir(publicDir, { recursive: true });
  await writeFile(path.join(distDir, "sitemap.xml"), sitemap, "utf8");
  await writeFile(path.join(publicDir, "sitemap.xml"), sitemap, "utf8");

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await writeFile(path.join(distDir, "robots.txt"), robots, "utf8");

  console.log(`\nGenerated ${projects.length} case-study SEO pages.`);
  console.log(`Sitemap generated with ${sitemapUrls.length} URLs: /sitemap.xml`);
  console.log("Robots file confirmed in dist: /robots.txt");
}

main().catch((error) => {
  console.error("Case-study SEO generation failed:", error);
  process.exitCode = 1;
});
