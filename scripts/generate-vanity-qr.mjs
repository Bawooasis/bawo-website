#!/usr/bin/env node
/**
 * Print-ready QR codes for family vanity links.
 * Uses the same `qrcode` package as src/directory/qr.ts, with error correction H
 * so a center logo can be knocked out. House kit QR settings stay at M.
 *
 * Output: public/partner-qr/<slug>.png (2000px) and .svg
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { PNG } from "pngjs";

const require = createRequire(import.meta.url);
const QRCode = require("qrcode");
const jsQR = require("jsqr");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/partner-qr");
const logoPath = join(root, "public/bawo-logo.png");
const TARGET = 2000;
const MARGIN = 4;
const FRACTIONS = [0.28, 0.22, 0.16, 0];

function loadPartners() {
  const source = readFileSync(join(root, "src/directory/partnerCodes.ts"), "utf8");
  const block = source.match(/export const FAMILY_PARTNERS[\s\S]*?= \[([\s\S]*?)\n\];/);
  if (!block) throw new Error("FAMILY_PARTNERS missing");
  const partners = [];
  const chunks = block[1].split(/\n  \},\n/).filter((chunk) => chunk.includes("slug:"));
  for (const chunk of chunks) {
    const slug = chunk.match(/slug:\s*"([^"]+)"/);
    const code = chunk.match(/code:\s*"([^"]+)"/);
    if (!slug || !code) throw new Error("partner entry missing slug or code");
    partners.push({ slug: slug[1], code: code[1] });
  }
  if (partners.length !== 6) {
    throw new Error(`expected 6 family partners, found ${partners.length}`);
  }
  return partners;
}

function fillModule(png, x, y, size, rgb) {
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const dx = x + px;
      const dy = y + py;
      if (dx < 0 || dy < 0 || dx >= png.width || dy >= png.height) continue;
      const i = (png.width * dy + dx) << 2;
      png.data[i] = rgb;
      png.data[i + 1] = rgb;
      png.data[i + 2] = rgb;
      png.data[i + 3] = 255;
    }
  }
}

function scaleLogo(logo, dw, dh) {
  const out = new PNG({ width: dw, height: dh });
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(logo.height - 1, Math.floor(((y + 0.5) * logo.height) / dh));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(logo.width - 1, Math.floor(((x + 0.5) * logo.width) / dw));
      const si = (logo.width * sy + sx) << 2;
      const di = (dw * y + x) << 2;
      out.data[di] = logo.data[si];
      out.data[di + 1] = logo.data[si + 1];
      out.data[di + 2] = logo.data[si + 2];
      out.data[di + 3] = logo.data[si + 3];
    }
  }
  return out;
}

function blitLogo(dest, logo, dx, dy, dw, dh) {
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(logo.height - 1, Math.floor(((y + 0.5) * logo.height) / dh));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(logo.width - 1, Math.floor(((x + 0.5) * logo.width) / dw));
      const si = (logo.width * sy + sx) << 2;
      const alpha = logo.data[si + 3] / 255;
      if (alpha < 0.05) continue;
      const destX = dx + x;
      const destY = dy + y;
      if (destX < 0 || destY < 0 || destX >= dest.width || destY >= dest.height) continue;
      const di = (dest.width * destY + destX) << 2;
      dest.data[di] = Math.round(logo.data[si] * alpha + dest.data[di] * (1 - alpha));
      dest.data[di + 1] = Math.round(logo.data[si + 1] * alpha + dest.data[di + 1] * (1 - alpha));
      dest.data[di + 2] = Math.round(logo.data[si + 2] * alpha + dest.data[di + 2] * (1 - alpha));
      dest.data[di + 3] = 255;
    }
  }
}

function decodePng(png) {
  const result = jsQR(
    new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.byteLength),
    png.width,
    png.height,
    { inversionAttempts: "dontInvert" },
  );
  return result ? result.data : null;
}

function render(url, logo, fraction) {
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const dim = n + MARGIN * 2;
  const scale = Math.max(1, Math.floor(TARGET / dim));
  const drawn = scale * dim;
  const offset = Math.floor((TARGET - drawn) / 2);
  const png = new PNG({ width: TARGET, height: TARGET });
  png.data.fill(255);

  const knockout = fraction > 0 ? Math.max(5, Math.round(n * fraction)) : 0;
  const k0 = Math.floor((n - knockout) / 2);
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const hidden =
        knockout > 0 &&
        col >= k0 &&
        col < k0 + knockout &&
        row >= k0 &&
        row < k0 + knockout;
      if (hidden || !qr.modules.get(row, col)) continue;
      fillModule(
        png,
        offset + (col + MARGIN) * scale,
        offset + (row + MARGIN) * scale,
        scale,
        0,
      );
    }
  }

  let logoHref = null;
  if (logo && knockout > 2) {
    const pad = 1;
    const inner = knockout - pad * 2;
    const dest = inner * scale;
    const dx = offset + (MARGIN + k0 + pad) * scale;
    const dy = offset + (MARGIN + k0 + pad) * scale;
    blitLogo(png, logo, dx, dy, dest, dest);
    const logoPng = scaleLogo(logo, dest, dest);
    const logoBuf = PNG.sync.write(logoPng);
    logoHref = `data:image/png;base64,${logoBuf.toString("base64")}`;
  }

  const svgParts = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${dim} ${dim}" width="${TARGET}" height="${TARGET}" shape-rendering="crispEdges">`,
    `<rect width="100%" height="100%" fill="#ffffff"/>`,
  ];
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const hidden =
        knockout > 0 &&
        col >= k0 &&
        col < k0 + knockout &&
        row >= k0 &&
        row < k0 + knockout;
      if (hidden || !qr.modules.get(row, col)) continue;
      svgParts.push(
        `<rect x="${col + MARGIN}" y="${row + MARGIN}" width="1" height="1" fill="#000000"/>`,
      );
    }
  }
  if (logoHref && knockout > 2) {
    const pad = 1;
    const inner = knockout - pad * 2;
    const x = MARGIN + k0 + pad;
    const y = MARGIN + k0 + pad;
    svgParts.push(
      `<image href="${logoHref}" xlink:href="${logoHref}" x="${x}" y="${y}" width="${inner}" height="${inner}"/>`,
    );
  }
  svgParts.push(`</svg>`);

  return {
    png,
    svg: `${svgParts.join("\n")}\n`,
    usedLogo: Boolean(logoHref),
    knockout,
  };
}

function decodeFile(buffer) {
  const png = PNG.sync.read(buffer);
  return decodePng(png);
}

mkdirSync(outDir, { recursive: true });
const logo = PNG.sync.read(readFileSync(logoPath));
const partners = loadPartners();
const report = [];

for (const partner of partners) {
  const url = `https://www.joinbawo.com/${partner.slug}`;
  let chosen = null;
  for (const fraction of FRACTIONS) {
    const rendered = render(url, fraction === 0 ? null : logo, fraction);
    const decoded = decodePng(rendered.png);
    if (decoded === url) {
      chosen = { ...rendered, decoded, fraction };
      break;
    }
  }
  if (!chosen) {
    console.error(`FAIL ${partner.slug}: no scannable render`);
    process.exitCode = 1;
    continue;
  }
  const pngPath = join(outDir, `${partner.slug}.png`);
  const svgPath = join(outDir, `${partner.slug}.svg`);
  const pngBuffer = PNG.sync.write(chosen.png);
  writeFileSync(pngPath, pngBuffer);
  writeFileSync(svgPath, chosen.svg);
  const fromDisk = decodeFile(pngBuffer);
  if (fromDisk !== url) {
    console.error(`FAIL ${partner.slug}: file decoded "${fromDisk}"`);
    process.exitCode = 1;
    continue;
  }
  report.push({
    slug: partner.slug,
    code: partner.code,
    url,
    decoded: fromDisk,
    logo: chosen.usedLogo,
    fraction: chosen.fraction,
    png: pngPath,
    svg: svgPath,
  });
  console.log(
    `PASS ${partner.slug} logo=${chosen.usedLogo} fraction=${chosen.fraction}`,
  );
  console.log(`  ${url}`);
}

mkdirSync(join(root, "tmp"), { recursive: true });
writeFileSync(join(root, "tmp/vanity-qr-report.json"), JSON.stringify(report, null, 2));
if (report.length !== partners.length) process.exit(1);
console.log(`\nWrote ${report.length} vanity QR pairs to public/partner-qr`);
