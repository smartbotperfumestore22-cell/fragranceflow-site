// Store link: <site>/?store=<store_id>
// The whole visit shows only the fragrances that store has in stock (Offers tab), at the store's price, with its
// buy link. The quiz and the engine are unchanged: they simply run on this smaller catalogue.
// An unknown store, or a store without offers, leaves the site in its normal, neutral mode.

export function storeIdFromUrl() {
  try {
    const id = new URLSearchParams(window.location.search).get("store");
    return id && /^[\w-]{1,60}$/.test(id) ? id.toLowerCase() : "";
  } catch (e) { return ""; }
}

// WhatsApp links get a ready message naming the perfume. Through a store link, the message speaks of
// the store's own quiz (the visitor never left the store's experience).
function withMessage(url, name, inStore, fr) {
  if (!/^https:\/\/wa\.me\/\d+$/.test(url)) return url;
  // le message part dans la langue du magasin: c'est son client qui l'envoie
  const text = inStore === "demo"
    ? (fr ? `Bonjour, j'ai essayé la démo de RihaFlow et j'ai obtenu ${name}. J'aimerais en savoir plus sur le service pour ma boutique.`
          : `السلام عليكم، جربت الديمو ديال RihaFlow وطلع ليا ${name}. بغيت نعرف أكثر على الخدمة للمتجر ديالي.`)
    : inStore
    ? (fr ? `Bonjour, j'ai fait votre test de parfums et j'ai obtenu ${name}. Est-il disponible chez vous ?`
          : `السلام عليكم، دوزت اختبار العطور ديالكم وطلع ليا ${name}. واش متوفر عندكم؟`)
    : (fr ? `Bonjour, j'ai vu ${name} sur RihaFlow. Est-il disponible chez vous ?`
          : `السلام عليكم، شفت ${name} ف RihaFlow. واش متوفر عندكم؟`);
  return url + "?text=" + encodeURIComponent(text);
}

// the budget question shows on a store link only when at least this share of its perfumes has a price
export const BUDGET_MIN_PRICED = 0.8;

// what the store sells for one offer, with or without a price: ["full"], ["decant"] or both
export function offerTypes(offer) {
  const out = new Set();
  for (const v of Array.isArray(offer.variants) ? offer.variants : []) if (v && v.size) out.add(v.type === "decant" ? "decant" : "full");
  if (!out.size) for (const f of Array.isArray(offer.formats) && offer.formats.length ? offer.formats : ["full"]) out.add(f === "decant" ? "decant" : "full");
  return [...out];
}

// cheapest price per purchase type for one store offer: { full?: number, decant?: number }
// from its sizes (decants 3ml, 5ml… and bottles), or, for an offer saved before sizes existed, from its formats and price
export function offerTypePrices(offer) {
  const out = {};
  const sizes = Array.isArray(offer.variants) ? offer.variants.filter((v) => v && Number(v.price) > 0) : [];
  if (sizes.length) {
    for (const v of sizes) { const t = v.type === "decant" ? "decant" : "full"; if (out[t] == null || v.price < out[t]) out[t] = Number(v.price); }
    return out;
  }
  const price = Number(offer.price) || null;
  const formats = Array.isArray(offer.formats) && offer.formats.length ? offer.formats : ["full"];
  for (const f of formats) out[f === "decant" ? "decant" : "full"] = price;
  return out;
}

// returns { db, store } — db is the catalogue to use, store is null in normal mode
export function applyStoreMode(db) {
  const id = storeIdFromUrl();
  const inStore = !!id && db.some((p) => (p.stores || []).some((s) => s.storeId === id));
  // la langue du magasin, lue avant de fabriquer les liens: le message WhatsApp en depend
  let storeFr = false;
  if (id) for (const p of db) { const o = (p.stores || []).find((s) => s.storeId === id); if (o) { storeFr = o.storeLang === "fr"; break; } }
  const all = db.map((p) => (p.stores && p.stores.length
    ? { ...p, stores: p.stores.map((s) => ({ ...s, url: withMessage(s.url, p.name, inStore && id === "demo" ? "demo" : inStore, storeFr), whatsapp: s.whatsapp ? withMessage(s.whatsapp, p.name, inStore && id === "demo" ? "demo" : inStore, storeFr) : "" })) }
    : p));
  if (!id) return { db: all, store: null };
  const mine = [];
  let store = null;
  for (const p of all) {
    const offer = (p.stores || []).find((s) => s.storeId === id);
    if (!offer) continue;
    store = store || { id, name: offer.name, city: offer.city, website: offer.storeWebsite || "", instagram: offer.storeInstagram || "",
      logo: offer.storeLogo || "", color: offer.storeColor || "",
      welcomeTitle: offer.storeWelcomeTitle || "", welcomeText: offer.storeWelcomeText || "", cover: offer.storeCover || "", theme: offer.storeTheme || "",
      lang: offer.storeLang === "fr" ? "fr" : "ar",
      sells: offer.storeSells === "men" || offer.storeSells === "women" ? offer.storeSells : "all",
      whatsapp: /^https:\/\/wa\.me\/\d+/.test(offer.whatsapp || "") ? offer.whatsapp.split("?")[0] : "" };
    // the store's own price and link; "where to buy" lists only this store
    // Rule: through a store link the budget uses THIS store's prices, by purchase type: the cheapest full bottle
    // when the visitor buys a bottle, the cheapest decant when they buy decants (typePrices; read by the quiz).
    // A perfume the merchant added without a price keeps no price here (never the catalogue's reference price):
    // it is shown to visitors who set no budget ceiling, and the store answers about the price on WhatsApp.
    const typePrices = offerTypePrices(offer);
    const price = typePrices.full || typePrices.decant || Number(offer.price) || null;
    mine.push({ ...p, price, typePrices, types: offerTypes(offer), stores: [offer] });
  }
  if (!mine.length) return { db: all, store: null };
  const live = mine.filter((p) => p.active !== false);
  store.count = live.length;
  // which purchase types this store sells, priced or not (the quiz asks bottle / decant only when it sells both)
  store.hasFull = mine.some((p) => p.types.includes("full"));
  store.hasDecant = mine.some((p) => p.types.includes("decant"));
  // the budget question only when at least 80% of the store's perfumes have a price
  const priced = live.filter((p) => Object.values(p.typePrices).some((v) => Number(v) > 0)).length;
  store.askBudget = live.length > 0 && priced / live.length >= BUDGET_MIN_PRICED;
  return { db: mine, store };
}
