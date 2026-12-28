import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { quoteUrl } from "../src/data/quote.mjs";

// Run after npm run build. This checks the exported customer-facing page.
const html = readFileSync("out/evenements/corporates/index.html", "utf8");
const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
assert.ok(main, "Corporate content must be exported inside main");
const decode = (value) =>
  value
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("<!-- -->", "");
assert.equal([...html.matchAll(/<h1\b/g)].length, 1, "Exactly one H1");
assert.match(decode(main), /Photobooth pour entreprise <em>à Paris<\/em>/);
assert.match(main, /<h3>Photobooth IA<\/h3>/);
assert.match(main, /href="\/photobooth-ia\/"/);
assert.match(
  html,
  /<link rel="canonical" href="https:\/\/myselfiebooth-paris.fr\/evenements\/corporates\/"/,
);

const schemas = [
  ...html.matchAll(
    /<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/g,
  ),
].map((match) => JSON.parse(match[1]));
const service = schemas.find((schema) => schema["@type"] === "Service");
assert.ok(service, "Describe the corporate service without invented offers");
assert.ok(!service.offers, "No fixed-price corporate offer");
const faq = schemas.find((schema) => schema["@type"] === "FAQPage");
assert.ok(
  faq?.mainEntity.length >= 4,
  "A substantive corporate FAQ is required",
);
const summaries = [...main.matchAll(/<summary[^>]*>(.*?)<\/summary>/g)].map(
  (match) => decode(match[1].replace(/<span[^>]*>[\s\S]*?<\/span>/g, "")),
);
assert.deepEqual(
  faq.mainEntity.map((question) => question.name),
  summaries,
  "FAQ schema must match visible questions",
);

const sources = [...main.matchAll(/<img[^>]+src="([^"]+)"/g)].map(
  (match) => match[1],
);
assert.equal(
  sources.length,
  new Set(sources).size,
  "No repeated image on the corporate page",
);
assert.ok(
  !sources.some((source) => /mariage|wedding|maries/i.test(source)),
  "No wedding asset",
);
assert.ok(!/\b\d+\s*€/.test(main), "No fixed corporate price");
const quoteLinks = [...main.matchAll(/<a\b[^>]+href="([^"]+)"/g)]
  .filter(([, href]) => href === quoteUrl);
assert.ok(
  quoteLinks.length >= 7,
  "Quote CTAs at all strategic conversion points",
);
assert.match(main, /réalisations sur mesure soumises à étude/);
assert.match(main, /Visuels de projection/);
assert.match(main, /Sur le terrain — photographies réelles/);
assert.match(main, /inspirations créatives/);
console.log(
  `Corporate export validated: one H1, canonical, Service, ${summaries.length} visible/schema FAQs, ${sources.length} unique images and ${quoteLinks.length} reservation CTAs; no wedding asset or fixed price; explicit concept disclosures.`,
);
