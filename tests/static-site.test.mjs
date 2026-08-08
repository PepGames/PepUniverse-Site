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

test("ships static security headers", async () => {
  const headers = await readFile(new URL("../public/_headers", import.meta.url), "utf8");
  assert.match(headers, /Content-Security-Policy/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
});
