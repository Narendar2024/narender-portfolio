import { build } from "vite";
import { readFile, writeFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
process.env.NODE_ENV = "production";
const { createElement } = await import("react");
const { renderToString } = await import("react-dom/server");

// Keep the renderer and its chunks outside the public deployment.
const outDir = "node_modules/.portfolio-ssr";
await build({
  configFile: false,
  publicDir: false,
  logLevel: "warn",
  esbuild: { jsx: "automatic" },
  build: {
    ssr: "src/main.tsx",
    outDir,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});
const { App, profile } = await import(
  pathToFileURL(resolve(outDir, "render.mjs")).href
);
const html = renderToString(createElement(App));
const template = await readFile("dist/index.html", "utf8");
const canonical = new URL(template.match(/rel="canonical"\s+href="([^"]+)"/)[1])
  .href;
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: canonical,
  sameAs: [profile.github, profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  description: profile.summary,
  knowsAbout: [
    "Node.js",
    "Express.js",
    "NestJS",
    "REST APIs",
    "PostgreSQL",
    "Redis",
    "Payment integrations",
  ],
};
const page = template
  .replace('<div id="root"></div>', () => '<div id="root">' + html + "</div>")
  .replace(
    "</head>",
    () =>
      '<script type="application/ld+json">' +
      JSON.stringify(person).replaceAll("<", "\\u003c") +
      "</script>\n</head>",
  );
for (const required of [
  profile.name,
  "Who gets the last ticket?",
  "BHK Properties",
  "Innoit Labs",
  "application/ld+json",
  "og:image",
]) {
  if (!page.includes(required))
    throw Error("Missing prerendered content: " + required);
}
await Promise.all([
  writeFile("dist/index.html", page),
  writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + canonical + "sitemap.xml\n",
  ),
  writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>\n`,
  ),
  copyFile(
    "public/resume/narender-korem.pdf",
    "dist/resume/narendar-korem.pdf",
  ),
]);
console.log("Prerendered", canonical);
