import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const readPage = (route) => readFileSync(join(".next/server/app", route + ".html"), "utf8");

test("the homepage includes professional links and a downloadable PDF", () => {
  const html = readPage("index");
  assert.match(html, /href="mailto:/);
  assert.match(html, /href="https:\/\/github.com\//);
  assert.match(html, /href="https:\/\/www.linkedin.com\/in\//);
  const resume = html.match(/href="(\/[^"]+\.pdf)"/)?.[1];
  assert.ok(resume);
  const file = readFileSync(join("public", resume));
  assert.equal(file.toString("ascii", 0, 5), "%PDF-");
});

test("all listed projects resolve to standalone, linked pages", () => {
  const listing = readPage("projects");
  const paths = new Set(
    Array.from(listing.matchAll(/href="\/(projects\/[a-z0-9-]+)"/g), (m) => m[1]),
  );
  assert.ok(paths.size >= 6);
  for (const path of paths) {
    const html = readPage(path);
    assert.match(html, /<h1[ >]/);
    assert.match(html, /href="\/projects"/);
    assert.match(html, /Next project/);
    assert.ok([...paths].some((p) => p !== path && html.includes(`href="/${p}"`)));
  }
});

test("the previous animation and standalone files are gone", () => {
  for (const file of ["knot.js", "index.html", "style.css", "projects.js", "theme.js"]) {
    assert.equal(existsSync(join("public", file)), false);
  }
  assert.doesNotMatch(readPage("index"), /<canvas|<svg|Drag to rotate/);
});

test("portfolio pages have no trailing display dots", () => {
  const routes = ["index", "projects", "_not-found"];
  for (const match of readPage("projects").matchAll(/href="\/(projects\/[a-z0-9-]+)"/g)) {
    routes.push(match[1]);
  }
  for (const route of new Set(routes)) {
    const html = readPage(route);
    assert.doesNotMatch(html, /\.\s*<\/(?:a|span|h[1-6]|p|figcaption|li|strong)>/, route);
  }
});
