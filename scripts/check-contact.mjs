import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { quoteUrl } from "../src/data/quote.mjs";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const files = await readdir(out, { recursive: true });
const pages = files.filter(file => file.endsWith(".html"));
assert.ok(pages.length > 0, "The static site must be built first");
assert.ok(!files.some(file => /\.php$/i.test(file)), "Static export must not include PHP");
assert.ok(!files.includes(path.join("contact", "merci", "index.html")), "Former quote confirmation must be retired");

const crm = new URL(quoteUrl);
const quoteLabel = /^(?:(?:le |ouvrir le )?formulaire de devis|devis(?: gratuit)?$|(?:demander|obtenir|recevoir|vérifier ma date et obtenir) (?:un |mon )?devis|créer ma formule|choisir (?:cette machine|ce pack)|imaginer mon événement|composer ma demande|recevoir une proposition|obtenir une proposition sur mesure)/i;
let quoteLinks = 0;
for (const file of pages) {
  const html = await readFile(path.join(out, file), "utf8");
  assert.doesNotMatch(html, /<form\b|formulaire-devis|web3forms/i, `${file} contains the former quote form`);

  for (const [, attributes, content] of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attributes.match(/\bhref="([^"]+)"/)?.[1];
    if (!href) continue;
    const label = content.replace(/<[^>]*>/g, "").replace(/[↗→]/g, "").trim();
    const destination = new URL(href.replaceAll("&amp;", "&"), "https://myselfiebooth-paris.fr");
    if (destination.origin !== crm.origin && !quoteLabel.test(label) && !/\bdata-(?:analytics-)?event="(?:cta_quote_click|click_devis)"/.test(attributes)) continue;
    assert.equal(destination.origin + destination.pathname, crm.origin + crm.pathname, `${file}: ${label} (${href})`);
    assert.equal(destination.searchParams.get("source"), "site-internet", `${file}: ${label} must preserve website source`);
    assert.equal(destination.hash, "", `${file}: ${label} must open the CRM form at its start`);
    quoteLinks++;
  }
}

const contact = await readFile(path.join(out, "contact", "index.html"), "utf8");
assert.ok(contact.includes(`href="${quoteUrl}"`), "Contact page must link directly to the CRM");
assert.match(contact, /href="tel:[^"]+"/);
assert.match(contact, /href="mailto:[^"]+"/);
const llms = await readFile(path.join(out, "llms.txt"), "utf8");
assert.ok(llms.includes(`Demande de devis : ${quoteUrl}`), "The public site summary must use the configured quote URL");
assert.ok(quoteLinks > pages.length, "Expected quote links throughout the site");
console.log(`Checked ${quoteLinks} direct quote links across ${pages.length} pages. No local quote form.`);
