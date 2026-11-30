import {
  familyPartnerByCode,
  type FamilyPartner,
} from "./partnerCodes";
import {
  recordPartnerLinkEvent,
  type PartnerLinkEventType,
} from "./partnerEvents";

const STORAGE_KEY = "bawo.partnerAttribution";
const ANON_KEY = "bawo.anonId";
const DISMISS_KEY = "bawo.partnerBannerDismissed";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

export type StoredPartnerAttribution = {
  code: string;
  slug: string;
  displayName: string;
  anonId: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  landingPath: string;
  storedAt: number;
};

const loggedLandings = new Set<string>();
let lastJoinTrackedAt = 0;

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getAnonymousId(): string {
  if (!canUseStorage()) return "anon-unavailable";
  try {
    const existing = window.localStorage.getItem(ANON_KEY);
    if (existing && /^[A-Za-z0-9-]{8,80}$/.test(existing)) return existing;
    const created =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `anon-${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(ANON_KEY, created);
    return created;
  } catch {
    return "anon-unavailable";
  }
}

export function readPartnerAttribution(): StoredPartnerAttribution | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredPartnerAttribution;
    const partner = familyPartnerByCode(parsed?.code);
    if (!partner) return null;
    if (!parsed.storedAt || Date.now() - parsed.storedAt > TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return {
      code: partner.code,
      slug: partner.slug,
      displayName: partner.displayName,
      anonId: parsed.anonId || getAnonymousId(),
      utmSource: parsed.utmSource || "partner",
      utmMedium: parsed.utmMedium || "link",
      utmCampaign: parsed.utmCampaign || partner.slug,
      landingPath: parsed.landingPath || "/nyc",
      storedAt: parsed.storedAt,
    };
  } catch {
    return null;
  }
}

export function storedPartnerRef(): string | null {
  return readPartnerAttribution()?.code ?? null;
}

export function isPartnerBannerDismissed(code: string): boolean {
  if (!canUseStorage()) return false;
  try {
    return window.localStorage.getItem(DISMISS_KEY) === code;
  } catch {
    return false;
  }
}

export function dismissPartnerBanner(code: string): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(DISMISS_KEY, code);
  } catch {
    /* storage blocked */
  }
}

function writeAttribution(record: StoredPartnerAttribution): void {
  if (!canUseStorage()) return;
  try {
    const previousDismiss = window.localStorage.getItem(DISMISS_KEY);
    if (previousDismiss && previousDismiss !== record.code) {
      window.localStorage.removeItem(DISMISS_KEY);
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    /* storage blocked */
  }
}

function track(
  eventType: PartnerLinkEventType,
  stored: StoredPartnerAttribution,
  path: string,
): void {
  void recordPartnerLinkEvent({
    code: stored.code,
    eventType,
    anonId: stored.anonId || getAnonymousId(),
    path,
    utmSource: stored.utmSource,
    utmMedium: stored.utmMedium,
    utmCampaign: stored.utmCampaign,
  });
}

/** Persist a valid ?ref= and log one click for this page load. */
export function capturePartnerLanding(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const partner = familyPartnerByCode(params.get("ref"));
  if (!partner) return;

  const record: StoredPartnerAttribution = {
    code: partner.code,
    slug: partner.slug,
    displayName: partner.displayName,
    anonId: getAnonymousId(),
    utmSource: params.get("utm_source") || "partner",
    utmMedium: params.get("utm_medium") || "link",
    utmCampaign: params.get("utm_campaign") || partner.slug,
    landingPath: window.location.pathname,
    storedAt: Date.now(),
  };
  writeAttribution(record);

  const dedupeKey = `${partner.code}|${window.location.pathname}|${window.location.search}`;
  if (loggedLandings.has(dedupeKey)) return;
  loggedLandings.add(dedupeKey);
  track(
    "click",
    record,
    `${window.location.pathname}${window.location.search}`.slice(0, 500),
  );
}

export function currentWelcomePartner(): FamilyPartner | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const fromUrl = familyPartnerByCode(params.get("ref"));
  const stored = readPartnerAttribution();
  const partner = fromUrl || (stored ? familyPartnerByCode(stored.code) : undefined);
  if (!partner) return null;
  if (isPartnerBannerDismissed(partner.code)) return null;
  return partner;
}

/** Existing event-page rule, plus a stored family code after the query string is gone. */
export function hasSharedByPartner(search: string): boolean {
  const params = new URLSearchParams(search);
  if (params.get("ref")) return true;
  return Boolean(readPartnerAttribution());
}

export function trackJoinClick(): void {
  const stored = readPartnerAttribution();
  if (!stored || typeof window === "undefined") return;
  track("join_click", stored, window.location.pathname);
}

/** Collapse the directory Join button and the delayed scroll into one click. */
export function trackJoinClickFromCta(): void {
  const now = Date.now();
  if (now - lastJoinTrackedAt < 1500) return;
  lastJoinTrackedAt = now;
  trackJoinClick();
}

export function trackWaitlistSignup(): void {
  const stored = readPartnerAttribution();
  if (!stored || typeof window === "undefined") return;
  track("waitlist_signup", stored, window.location.pathname);
}
