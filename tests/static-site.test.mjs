import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);

test("exports the gateway, legal pages, and not-found page", async () => {
  await access(new URL("index.html", output));
  await access(new URL("privacy/index.html", output));
  await access(new URL("terms/index.html", output));
  await access(new URL("404.html", output));
});

test("active divisions link out and PepMedia remains inert", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  assert.match(page, /href="https:\/\/music\.pepuniverse\.com"/);
  assert.match(page, /href="https:\/\/games\.pepuniverse\.com"/);
  assert.match(page, /PepMedia/);
  assert.match(page, /Not yet an operating publication/);
  assert.doesNotMatch(page, /href="[^"]*media\.pepuniverse\.com/);
});

test("does not claim future divisions are operating companies", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  assert.match(page, /without pretending every part already exists/);
  assert.doesNotMatch(page, /PepMedia (LLC|Inc\.)/);
});

test("publishes page-specific canonicals and keeps 404s out of search", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const privacy = await readFile(new URL("privacy/index.html", output), "utf8");
  const terms = await readFile(new URL("terms/index.html", output), "utf8");
  const missing = await readFile(new URL("404.html", output), "utf8");
  assert.match(home, /rel="canonical" href="https:\/\/pepuniverse\.com\/"/);
  assert.match(privacy, /rel="canonical" href="https:\/\/pepuniverse\.com\/privacy\/"/);
  assert.match(terms, /rel="canonical" href="https:\/\/pepuniverse\.com\/terms\/"/);
  assert.doesNotMatch(missing, /rel="canonical"/);
  assert.match(missing, /name="robots" content="noindex, nofollow"/);
});

test("ships static security headers", async () => {
  const headers = await readFile(new URL("../public/_headers", import.meta.url), "utf8");
  assert.match(headers, /Content-Security-Policy/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /https:\/\/:preview\.pepuniverse-site\.pages\.dev\/\*/);
});
