import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { quoteUrl } from "../src/data/quote.mjs";

const routes = ["", "photobooth-ia", "prestations/photobooth", "prestations/miroirbooth", "prestations/videobooth", "prestations/voguebooth", "options/phonebooth", "prestations", "paris", "location-photobooth/seine-et-marne", "evenements/corporates", "contact", "blog/comparer-les-animations-photobooth", "prestations/packvip"];
const decode = text => text.replaceAll("&#x27;", "'").replaceAll("&#39;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&").replaceAll("<!-- -->", "");
for (const route of routes) {
  const html = await readFile(path.join("out", route, "index.html"), "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs: /${route}`);
  const breadcrumbs = [...html.matchAll(/<nav[^>]+aria-label="Fil d(?:’|&#x27;|')Ariane"/g)];
  assert.ok(breadcrumbs.length <= 1, `Duplicate breadcrumbs: /${route}`);
  const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  // Navigation disclosures are not FAQ questions.
  const faqHtml = html.replace(/<details\b[^>]*\bdata-navigation-disclosure(?:="[^"]*")?[^>]*>[\s\S]*?<\/details>/g, "");
  const summaries = [...faqHtml.matchAll(/<summary[^>]*>(.*?)<\/summary>/g)].map(m => decode(m[1].replace(/<span aria-hidden="true">[^<]*<\/span>/g, "").replace(/<[^>]*>/g, "")));
  for (const schema of schemas.filter(s => s['@type'] === 'FAQPage')) {
    assert.deepEqual(schema.mainEntity.map(q => q.name), summaries, `FAQ markup must match visible questions: /${route}`);
  }
  if (route === 'prestations/photobooth') {
    const service = schemas.find(s => s['@type'] === 'Service');
    assert.ok(service, "The machine keeps its Service schema");
    assert.equal(service.offers, undefined, "A machine alone must not publish a price in its schema");
  }
  if (["", "prestations", "evenements/corporates"].includes(route)) {
    assert.ok(html.includes(`href="${quoteUrl}"`), `Quote form link on /${route}`);
  }
  if (route === "contact") {
    assert.doesNotMatch(html, /<form\b/, "The contact page links to the CRM form");
  }
  if (route === "prestations/packvip") {
    const service = schemas.find(s => s["@type"] === "Service");
    assert.equal(service?.offers?.price, "750");
    assert.match(html, /750\s*€/);
  }
  if (route === "prestations") {
    const machines = html.split('<section id="machines"')[1]?.split('<section id="packs"')[0];
    const packs = html.split('<section id="packs"')[1]?.split('<section id="options"')[0];
    assert.ok(machines && packs, "Catalog must contain machine and pack sections");
    assert.doesNotMatch(machines, /\d\s*€/);
    assert.match(packs, /600(?:<!-- -->)?\s*€/);
  }
  if (route === '') {
    const heroVideo = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0];
    assert.ok(heroVideo, 'The home hero must include a video');
    for (const attribute of ['autoplay', 'loop', 'muted', 'playsinline']) {
      assert.match(heroVideo, new RegExp(`\\b${attribute}(?:[\\s=>])`, 'i'), `Hero video must have ${attribute}`);
    }
    assert.match(heroVideo, /<source[^>]+src="\/videos\/PUB_2024\.mp4(?:\?[^"\s]*)?"/, 'Load the hero video for automatic playback');
  }
}
console.log(`Experience check OK: ${routes.length} key pages, unique IDs, one breadcrumb, visible FAQ/schema parity, quote form, and price display limited to packs.`);

const aiPath = "/photobooth-ia/";
const guidePath = "/blog/photobooth-ia-ou-classique/";
const origin = "https://myselfiebooth-paris.fr";
const sitemap = await readFile("out/sitemap.xml", "utf8");
const aiHtml = await readFile("out/photobooth-ia/index.html", "utf8");
const guideHtml = await readFile("out/blog/photobooth-ia-ou-classique/index.html", "utf8");
for (const [route, html] of [[aiPath, aiHtml], [guidePath, guideHtml]]) {
  const canonical = origin + route;
  assert.equal(sitemap.split(`<loc>${canonical}</loc>`).length - 1, 1, `Sitemap: ${route}`);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `Canonical: ${route}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `One heading: ${route}`);
  assert.doesNotMatch(html, /<meta[^>]*name="robots"[^>]*noindex/i);
}
const video = [...aiHtml.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)]
  .map(match => JSON.parse(match[1])).find(entry => entry["@type"] === "VideoObject");
assert.ok(video?.name && video.uploadDate && video.duration, "Missing demo metadata");
assert.ok(aiHtml.includes(`poster="${new URL(video.thumbnailUrl).pathname}"`));
assert.ok(aiHtml.includes(`src="${new URL(video.contentUrl).pathname}"`));
const players = aiHtml.match(/<video\b[^>]*>/g) ?? [];
assert.equal(players.length, 1, "Use a single player for the IA promo");
assert.match(players[0], /id="video-ia"/);
assert.match(players[0], /preload="none"/);
assert.doesNotMatch(players[0], /autoplay/i);
assert.ok(aiHtml.indexOf('href="#video-ia"') >= 0 && aiHtml.indexOf('href="#video-ia"') < aiHtml.indexOf(players[0]));
assert.match(aiHtml, /<a [^>]*prestations=photobooth-ia[^>]*data-event-label="Photobooth IA – film promotionnel"/);
assert.ok(aiHtml.includes(`href="${guidePath}"`) && guideHtml.includes(`href="${aiPath}"`));
for (const html of [aiHtml, guideHtml]) {
  for (const [, route, id] of html.matchAll(/href="(\/photobooth-ia\/)?#([^"]+)"/g)) {
    const target = route ? aiHtml : html;
    assert.ok(target.includes(`id="${id}"`), `Missing anchor: ${id}`);
  }
}
console.log("Photobooth IA: sitemap, canonical URLs, guide, video and anchors OK.");
