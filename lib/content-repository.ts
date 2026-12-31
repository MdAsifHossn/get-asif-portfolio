import { getDatabase } from "@/lib/mongodb";
import legacyContent from "@/lib/legacy-content.json";
import { defaultSiteContent, SiteContent } from "@/lib/site-content";

const DOCUMENT_ID = "main";
const SCHEMA_VERSION = 2;

function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const left = a as Record<string, unknown>, right = b as Record<string, unknown>;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length && keys.every(key => sameValue(left[key], right[key]));
}

/**
 * Fills gaps in the saved content with the defaults. When `legacy` is given, saved values that were
 * never edited (still equal to the pre-redesign defaults) also move to the new defaults.
 */
export function mergeDefaults<T>(defaults: T, saved: unknown, legacy?: unknown): T {
  if (saved === undefined || saved === null) return defaults;
  if (legacy !== undefined && sameValue(saved, legacy)) return defaults;
  if (Array.isArray(defaults)) return (Array.isArray(saved) ? saved : defaults) as T;
  if (defaults && typeof defaults === "object") {
    if (typeof saved !== "object") return defaults;
    const source = saved as Record<string, unknown>;
    const old = (legacy && typeof legacy === "object" ? legacy : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(defaults as Record<string, unknown>).map(([key, value]) => [key, mergeDefaults(value, source[key], old[key])])) as T;
  }
  return saved as T;
}

/** Throws when the database can't be read. The dashboard needs this: editing the defaults and publishing would wipe the saved content. */
export async function getSavedContent(): Promise<SiteContent> {
  const db = await getDatabase();
  const document = await db.collection("siteContent").findOne({ _id: DOCUMENT_ID as never });
  if (!document?.content) return defaultSiteContent;
  return mergeDefaults(defaultSiteContent, document.content, document.schemaVersion ? undefined : legacyContent);
}

export async function getSiteContent(): Promise<SiteContent> {
  try {
    return await getSavedContent();
  } catch (error) {
    console.error("Could not load CMS content; using defaults.", error);
    return defaultSiteContent;
  }
}

export async function saveSiteContent(submitted: SiteContent) {
  const db = await getDatabase();
  // Sections that match the defaults are left out, so they keep following the code (a new project, for example).
  const content = Object.fromEntries(Object.entries(submitted).filter(([key, value]) => !sameValue(value, defaultSiteContent[key as keyof SiteContent])));
  await db.collection("siteContent").updateOne(
    { _id: DOCUMENT_ID as never },
    { $set: { content, schemaVersion: SCHEMA_VERSION, updatedAt: new Date() }, $setOnInsert: { createdAt: new Date() } },
    { upsert: true },
  );
}
