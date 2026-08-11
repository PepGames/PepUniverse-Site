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

test("active worlds are secure new-tab links and PepMedia remains inert", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  assert.match(page, /href="https:\/\/music\.pepuniverse\.com"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(page, /href="https:\/\/games\.pepuniverse\.com"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(page, /PepMedia · Still forming/);
  assert.match(page, /PepMedia, Independent media, still forming/i);
  assert.doesNotMatch(page, /href="[^"]*media\.pepuniverse\.com/);
});

test("renders a deterministic organic star field and no central letter", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  const source = await readFile(new URL("../components/StarField.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.equal((page.match(/class="star"/g) ?? []).length, 96);
  assert.match(source, /seededRandom\(20260811\)/);
  assert.doesNotMatch(source, /Math\.random/);
  assert.doesNotMatch(css, /background-size:\s*(79|131|191)px/);
  assert.doesNotMatch(page, /class="system-core"/);
});

test("uses the new mission, independent positioning, and purple Games identity", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(page, /Three Paths\. One growing universe for independent music, games, and media\./);
  assert.match(page, /THE MISSION/);
  assert.match(page, /Uplifting independent voices,/);
  assert.match(page, /from one to many\./);
  assert.match(page, /INDEPENDENT MEDIA/);
  assert.match(css, /--games:\s*#a978ff/);
  assert.doesNotMatch(css, /#7bc8ff/i);
  assert.doesNotMatch(page, /FUTURE MEDIA|Start personal|Each world begins|designed to grow from there/);
  assert.doesNotMatch(page, /PepMedia (LLC|Inc\.)/);
});

test("ships reusable orbital marks and accessible planet tooltips", async () => {
  const page = await readFile(new URL("index.html", output), "utf8");
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.ok((page.match(/class="universe-mark"/g) ?? []).length >= 2);
  assert.match(page, /PepMusic.*Independent music.*Visit world/s);
  assert.match(page, /PepGames.*Original games.*Visit world/s);
  assert.match(page, /PepMedia.*Independent media.*Still forming/s);
  assert.match(css, /\.world-planet\s*\{[^}]*height:\s*48px[^}]*width:\s*48px/s);
  assert.match(css, /\.world-planet:hover \.planet-tooltip, \.world-planet:focus-visible \.planet-tooltip/);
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
