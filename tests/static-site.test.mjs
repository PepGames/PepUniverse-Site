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

test("the gateway links to its own privacy notice without other sites’ data practices", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  assert.match(home, /href="\/privacy\/?">Privacy<\/a>/);
  const page = await readFile(new URL("privacy/index.html", output), "utf8");
  const article = page.match(/<article>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(article);
  assert.match(article, /IP address/);
  assert.match(article, /pepuniverse\.com/);
  assert.doesNotMatch(article, /business email|future features|play counts|session cookie/i);
});

test("active worlds are secure new-tab links and PepMedia remains inert", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  assert.match(page, /href="https:\/\/music\.pepuniverse\.com"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(page, /href="https:\/\/games\.pepuniverse\.com"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(page, /PepMedia · Still forming/);
  assert.doesNotMatch(page, /href="[^"]*media\.pepuniverse\.com/);
});

test("ships the local star field and illustrated core", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  assert.match(page, /src="\/atlas\/sky\.svg"/);
  await access(new URL("atlas/sky.svg", output));
  const core = await readFile(new URL("atlas/core-atlas.svg", output), "utf8");
  assert.match(core, /<svg\b/);
  assert.doesNotMatch(core, /<text\b/);
});

test("uses the new mission, independent positioning, and purple Games identity", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(page, /Three Paths\. One growing universe for independent music, games, and media\./);
  assert.match(page, />Our mission<\//);
  assert.match(page, /Uplifting independent voices,/);
  assert.match(page, /from one to many\./);
  assert.match(page, />Independent music, games, and media\.<\//);
  assert.match(css, /--games:\s*#c291ff/);
  assert.doesNotMatch(css, /#7bc8ff/i);
  assert.doesNotMatch(page, /FUTURE MEDIA|Start personal|Each world begins|designed to grow from there/);
  assert.doesNotMatch(page, /PepMedia (LLC|Inc\.)/);
});

test("renders named worlds on their own orbits with working map and mission anchors", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  const map = page.match(/<nav\b[^>]*id="worlds-map"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(map, "Expected a navigable world map in the static export");
  assert.ok((page.match(/class="universe-mark"/g) ?? []).length >= 2);
  for (const [world, name] of [["music", "PepMusic"], ["games", "PepGames"], ["media", "PepMedia"]]) {
    const orbit = map.match(new RegExp(`<div[^>]*data-world="${world}"[^>]*>([\\s\\S]*?)</div>`))?.[1];
    assert.ok(orbit, `Missing ${world} orbit`);
    assert.match(orbit, /class="atlas-orbit-line"/);
    assert.match(orbit, /class="atlas-planet"/);
    assert.ok(orbit.includes(`<b>${name}</b>`));
    if (world === "media") {
      assert.doesNotMatch(orbit, /<a\b/);
      assert.match(orbit, />Still forming</);
    } else {
      assert.ok(orbit.includes(`href="https://${world}.pepuniverse.com"`));
    }
  }
  for (const anchor of ["worlds-map", "mission", "worlds", "vision"]) {
    assert.ok(page.includes(`id="${anchor}"`), `Missing anchor ${anchor}`);
  }
});

test("publishes updated metadata and page-specific canonicals", async () => {
  const home = await readFile(new URL("index.html", output), "utf8");
  const privacy = await readFile(new URL("privacy/index.html", output), "utf8");
  const terms = await readFile(new URL("terms/index.html", output), "utf8");
  const missing = await readFile(new URL("404.html", output), "utf8");
  assert.match(home, /<title>PepUniverse \| Independent Music, Games, and Media<\/title>/);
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
