import assert from "node:assert/strict";
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "api/partner-event.ts"), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
});
const modulePath = join(root, "scripts/.partner-event.generated.cjs");
writeFileSync(modulePath, outputText);
const require = createRequire(import.meta.url);
const { parsePartnerEventBody, messageForDbError } = require(modulePath);
unlinkSync(modulePath);

const now = Date.parse("2027-01-02T12:00:00Z");
const valid = {
  name: "Ada Partner",
  email: "Ada@Example.com ",
  organization: "Culture Nights",
  partnerType: "Promoters & DJs",
  title: "  Amapiano   Sunday ",
  startsAt: "2027-01-10T23:00:00.000Z",
  endsAt: "2027-01-11T04:00:00.000Z",
  venueName: "Boho Oasis",
  location: "264 Canal St",
  city: "",
  url: "https://tickets.example.com/e/1",
  imageUrl: "",
  description: "Line one\r\nLine   two",
  category: "Nightlife",
  company_site: "",
};

// A good event is cleaned up and accepted.
const ok = parsePartnerEventBody(valid, now);
assert.equal(ok.ok, true);
assert.equal(ok.value.contact_email, "ada@example.com");
assert.equal(ok.value.title, "Amapiano Sunday");
assert.equal(ok.value.city, "New York");
assert.equal(ok.value.category, "nightlife");
assert.equal(ok.value.description, "Line one\nLine two");
assert.equal(ok.value.starts_at, "2027-01-10T23:00:00.000Z");

// The hidden bot field means nothing is saved, quietly.
const bot = parsePartnerEventBody({ ...valid, company_site: "spam.biz" }, now);
assert.equal(bot.ok, false);
assert.equal(bot.spam, true);

// Each missing or bad field gets a plain message.
const refuse = (patch, message) => {
  const result = parsePartnerEventBody({ ...valid, ...patch }, now);
  assert.equal(result.ok, false, JSON.stringify(patch));
  assert.equal(result.error, message);
  assert.notEqual(result.spam, true);
};
refuse({ name: "" }, "Please add your name");
refuse({ email: "nope" }, "Please add a valid email");
refuse({ organization: "" }, "Please add your organization or brand");
refuse({ title: "" }, "Please add the event name");
refuse({ startsAt: "" }, "Please add when the event starts");
refuse({ startsAt: "2026-12-30T20:00:00Z", endsAt: "" }, "That start time has already passed");
refuse({ startsAt: "2028-06-01T20:00:00Z", endsAt: "" }, "That start time is too far ahead");
refuse({ endsAt: "2027-01-10T20:00:00Z" }, "End time should be after the start and within a week");
refuse({ venueName: "", location: "" }, "Please add the venue or address");
refuse({ url: "http://tickets.example.com" }, "Ticket link should start with https://");
refuse({ url: "javascript:alert(1)" }, "Ticket link should start with https://");
refuse({ imageUrl: "ftp://flyer.example.com/a.png" }, "Flyer link should start with https://");

// Database refusals become partner-facing words; anything else stays generic.
assert.deepEqual(messageForDbError({ code: "22023", message: "Please add the venue or address" }), {
  status: 400,
  message: "Please add the venue or address",
});
assert.equal(messageForDbError({ code: "54000", message: "Try tomorrow" }).status, 429);
assert.deepEqual(messageForDbError({ code: "42501", message: "internal detail" }), {
  status: 403,
  message: "We can't list this event",
});
assert.equal(messageForDbError({ code: "XX000", message: "stack trace" }).message, "Could not send your event. Please try again.");
assert.equal(messageForDbError(null).status, 500);

console.log("partner-event-api.test.mjs: ok");
