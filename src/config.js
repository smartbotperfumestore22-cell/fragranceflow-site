// ─────────────────────────────────────────────────────────────
//  RihaFlow — إعدادات الموقع
// ─────────────────────────────────────────────────────────────
//  للتجربة: اترك SHEETS_API_URL فارغاً، فيستعمل الموقع العطور الـ 41 الموجودة في src/data/perfumes.js
//  للربط بالقاعدة الحقيقية: ضع رابط Apps Script و STORE_KEY، فيجلب الكويز العطور من Master Database
import { IMG } from "./data/images.js";
import { buildCatalog } from "./data/perfumes.js";
import { FF_SCRIPT_URL } from "./ff-script-url.js";
import { applyStoreMode, storeIdFromUrl } from "./store-mode.js";

window.__FF_CONFIG__ = {
  STORE_NAME: "RihaFlow",
  STORE_ID: "",
  STORE_KEY: "",
  SHEETS_API_URL: "",
  // التحليلات (👍/👎، المشاركة، الشراء...) كتمشي لـ Apps Script ديال الـ Google Sheet (apps-script/fragranceflow.gs).
  // الرابط ف src/ff-script-url.js (ولا VITE_FF_SCRIPT_URL ف Vercel إلا تحط)، وهو نفسو لي كيجيب منو الموقع العطور فاش كيتبنى.
  ANALYTICS_URL: import.meta.env.VITE_FF_SCRIPT_URL || import.meta.env.VITE_ANALYTICS_URL || FF_SCRIPT_URL || "",
  DEFAULT_LANGUAGE: "ar",
  CURRENCY: "درهم",
  HAS_DECANT: false,
  HAS_FULL: true,
  DEFAULT_SIZE: "full",
  PAGE_MODE: true,     // الكويز صفحة من الموقع، ماشي نافذة
  HIDE_TRIGGER: true,  // بلا الزر العائم ديال الويدجت
  MARKETPLACE: true,   // زر الشراء كيدي لموقع المحل الشريك، بلا واتساب
};

// visit attribution for analytics: where the visitor came from (a shared link carries ?source= or utm_source), kept for this tab only
try {
  const q = new URLSearchParams(window.location.search);
  const utm = q.get("source") || q.get("utm_source");
  if (utm && /^[\w.-]{1,40}$/.test(utm)) sessionStorage.setItem("ff_utm", utm);
} catch (e) {}

// The catalogue is loaded, not bundled (scripts/catalog-files.mjs): a store link loads only that store's perfumes
// (catalog/s/<store>.json, 500 at most), the site without a store loads catalog/all.json. The site starts once it is here.
async function loadJson(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(url + " " + r.status);
  const data = await r.json();
  if (!Array.isArray(data) || !data.length) throw new Error(url + " empty");
  return data;
}
async function loadCatalog() {
  const id = storeIdFromUrl();
  try {
    if (id) return await loadJson(`/catalog/s/${id}.json`).catch(() => loadJson("/catalog/all.json"));
    return await loadJson("/catalog/all.json");
  } catch (e) { return null; }
}

export const catalogReady = loadCatalog().then((SHEET) => {
  // perfumes from Supabase when the build could read them, otherwise the built-in list
  const db = Array.isArray(SHEET) && SHEET.length
    ? SHEET.map(({ imageKey, imageUrl, ...p }) => ({ ...p, image: imageUrl || IMG[imageKey] || IMG.c2 }))
    : buildCatalog(IMG);
  // store link (?store=<store_id>): only that store's fragrances, at its prices; otherwise everything, neutral
  const { db: shown, store } = applyStoreMode(db);
  window.__ffDP__ = shown;
  window.__FF_STORE__ = store;
  // a store link asks "bottle or decant?" only when the store sells both; a decant-only store starts on decants
  if (store) {
    window.__FF_CONFIG__.HAS_FULL = store.hasFull;
    window.__FF_CONFIG__.HAS_DECANT = store.hasDecant;
    // both types: «ما مهمش» until the visitor says otherwise (the engine picks the best purchase in the budget)
    window.__FF_CONFIG__.DEFAULT_SIZE = store.hasFull && store.hasDecant ? "any" : store.hasFull ? "full" : "decant";
    // no budget question when too few of the store's perfumes have a price (fewer than 80%)
    window.__FF_CONFIG__.HAS_BUDGET_QUESTION = store.askBudget;
    // the store chooses the language its own customers meet; they can still switch it themselves
    if (store.lang === "fr") window.__FF_CONFIG__.DEFAULT_LANGUAGE = "fr";
    // un magasin d'un seul rayon: la question «pour qui ?» n'a personne a departager
    window.__FF_CONFIG__.STORE_SELLS = store.sells || "all";
  }
});
