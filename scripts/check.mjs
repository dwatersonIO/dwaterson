import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
for (const app of ["main", "english", "tech"]) {
  const root = "apps/" + app + "/dist/";
  const index = readFileSync(root + "index.html", "utf8");
  if (app === "main") assert.ok(existsSync(root + "_redirects"));
  else {
    const dir = "apps/" + app + "/src/content/";
    for (const file of readdirSync(dir, { recursive: true }).filter((p) =>
      /\.mdx?$/.test(p),
    )) {
      const raw = readFileSync(dir + file, "utf8");
      const slug =
        raw.match(/^slug: (.+)$/m)?.[1] ||
        file.replace(/\.mdx?$/, "").replaceAll(" ", "-");
      assert.ok(index.includes('href="/' + slug + '/"'), slug);
      assert.ok(existsSync(root + slug + "/index.html"), slug);
    }
  }
  const pages = readdirSync(root, { recursive: true }).filter((p) =>
    p.endsWith(".html"),
  );
  for (const page of pages) {
    const html = readFileSync(root + page, "utf8");
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const path = root + url.split(/[?#]/)[0].slice(1);
      assert.ok(
        existsSync(path.endsWith("/") ? path + "index.html" : path),
        page + " " + url,
      );
    }
  }
  console.log(app, pages.length, "pages checked");
}
