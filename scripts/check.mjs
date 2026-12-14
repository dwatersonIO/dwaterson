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

const routes = JSON.parse(readFileSync("apps/tech/src/legacy.json", "utf8"));
const dist = "apps/tech/dist/";
const rules = readFileSync(dist + "_redirects", "utf8")
  .trim()
  .split("\n");
assert.equal(Object.keys(routes).length, 36);
for (const [old, target] of Object.entries(routes)) {
  const [path, fragment] = target.split("#");
  const html = readFileSync(dist + path.slice(1) + "index.html", "utf8");
  if (fragment) assert.ok(html.includes('id="' + fragment + '"'), target);
  assert.ok(
    readFileSync(dist + old + "/index.html", "utf8").includes("url=" + target),
    old,
  );
  assert.ok(rules.includes("/" + old + " " + target + " 301"), old);
}
console.log("Verified all legacy Tech destinations and section anchors");
