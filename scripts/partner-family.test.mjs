/**
 * Family vanity links: codes, vercel redirects, and committed QR payloads.
 */
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { PNG } from "pngjs";

const require = createRequire(import.meta.url);
const jsQR = require("jsqr");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED = [
  ["nin", "NIN-FAMILY", "NIN"],
  ["nyu-asu", "ASU-FAMILY", "NYU ASU"],
  ["agsa", "AGSA-FAMILY", "NYU AGSA"],
  ["afrobeat-nights", "AFROBEAT-FAMILY", "Afrobeat Nights NYC"],
  ["brooklyn-suya", "SUYA-FAMILY", "Brooklyn Suya"],
  ["dept-of-culture", "CULTURE-FAMILY", "Dept of Culture"],
];

const HOUSE = ["PRM-P8Y7R2EP", "VEN-Y0FDJB9F", "STU-W1HK44BA"];
const REWRITES = ["/nyc", "/partners", "/places/:slug", "/e/:slug", "/admin"];

const codes = readFileSync(join(root, "src/directory/partnerCodes.ts"), "utf8");
const vercel = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
const banner = readFileSync(join(root, "src/directory/PartnerWelcomeBanner.tsx"), "utf8");
const seed = readFileSync(
  join(root, "supabase/migrations/20261130_partner_family_codes_seed.sql"),
  "utf8",
);
const rls = readFileSync(
  join(root, "supabase/migrations/20261130_partner_link_events_anon_insert.sql"),
  "utf8",
);

const houseBlock = codes.match(/export const HOUSE_PARTNER_CODES[\s\S]*?\n\};/);
assert.ok(houseBlock, "HOUSE_PARTNER_CODES block missing");
for (const code of HOUSE) {
  assert.match(houseBlock[0], new RegExp(`code: "${code}"`));
}
assert.doesNotMatch(houseBlock[0], /FAMILY/);

for (const [slug, code, name] of EXPECTED) {
  assert.match(codes, new RegExp(`slug: "${slug}"`));
  assert.match(codes, new RegExp(`code: "${code}"`));
  assert.match(codes, new RegExp(`displayName: "${name}"`));
  assert.match(seed, new RegExp(code));
  assert.match(seed, new RegExp(slug));

  const destination = `/nyc?ref=${code}&utm_source=partner&utm_medium=link&utm_campaign=${slug}`;
  for (const source of [`/${slug}`, `/${slug.toUpperCase()}`]) {
    const rule = vercel.redirects.find((item) => item.source === source);
    assert.ok(rule, `missing redirect ${source}`);
    assert.equal(rule.destination, destination);
    assert.equal(rule.statusCode, 302);
    assert.notEqual(rule.permanent, true);
  }

  const pngPath = join(root, "public/partner-qr", `${slug}.png`);
  const svgPath = join(root, "public/partner-qr", `${slug}.svg`);
  assert.ok(existsSync(pngPath), `missing ${pngPath}`);
  assert.ok(existsSync(svgPath), `missing ${svgPath}`);
  const png = PNG.sync.read(readFileSync(pngPath));
  assert.equal(png.width, 2000);
  assert.equal(png.height, 2000);
  const decoded = jsQR(
    new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.byteLength),
    png.width,
    png.height,
    { inversionAttempts: "dontInvert" },
  );
  const expectedUrl = `https://www.joinbawo.com/${slug}`;
  assert.ok(decoded, `${slug} QR did not decode`);
  assert.equal(decoded.data, expectedUrl);

  const svg = readFileSync(svgPath, "utf8");
  assert.match(svg, /<svg[\s\S]*<\/svg>/);
  assert.match(svg, /width="2000"/);
  const svgDecoded = decodeSvgModules(svg);
  assert.equal(svgDecoded, expectedUrl, `${slug} SVG decoded "${svgDecoded}"`);
}

function decodeSvgModules(svg) {
  const viewBox = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  assert.ok(viewBox, "SVG viewBox missing");
  const dim = Number(viewBox[1]);
  const scale = 8;
  const png = new PNG({ width: dim * scale, height: dim * scale });
  png.data.fill(255);
  for (const match of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="1" height="1"/g)) {
    const x = Number(match[1]) * scale;
    const y = Number(match[2]) * scale;
    for (let py = 0; py < scale; py++) {
      for (let px = 0; px < scale; px++) {
        const i = ((y + py) * png.width + (x + px)) << 2;
        png.data[i] = 0;
        png.data[i + 1] = 0;
        png.data[i + 2] = 0;
        png.data[i + 3] = 255;
      }
    }
  }
  const decoded = jsQR(
    new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.byteLength),
    png.width,
    png.height,
    { inversionAttempts: "dontInvert" },
  );
  return decoded ? decoded.data : null;
}

for (const source of REWRITES) {
  assert.ok(
    vercel.rewrites.some((item) => item.source === source),
    `rewrite missing ${source}`,
  );
}

assert.match(rls, /partner_link_events_anon_insert/);
assert.match(rls, /grant insert on table public\.partner_link_events to anon/);
assert.match(rls, /revoke select on table public\.partner_link_events from anon/);
assert.match(rls, /join_click/);
assert.match(rls, /waitlist_signup/);
assert.doesNotMatch(rls, /grant select on table public\.partner_link_events to anon/);

assert.match(banner, /you're part of the BawoSocial family\./);
assert.match(banner, /🇳🇬/);
assert.doesNotMatch(banner, /Bawo(?!Social)/);

console.log("partner-family.test.mjs: ok");
