// Remplace le reseau: Supabase repond, le script Apps Script echoue, comme en production.
const vrai = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  const u = String(url);
  const json = (o) => new Response(JSON.stringify(o), { status: 200, headers: { "content-type": "application/json" } });
  if (u.includes("/rest/v1/perfumes")) {
    if ((opts?.headers?.Range || "").startsWith("1000")) return json([]);
    return json(Array.from({ length: 8 }, (_, i) => ({
      perfume_id: `FF-${100 + i}`, name: `Parfum ${i}`, brand: "Marque", gender: "women",
      character: "floral,sweet,musky", occasion: "daily", season: "summer", size: "100ml",
      size_type: "full", ref_price: 200, active: true, world: "arabian", image_url: "", image_key: "",
      concentration: "EDP", notes_top: "bergamote", notes_mid: "rose", notes_base: "musc", strength: "moderate" })));
  }
  if (u.includes("/rest/v1/stores")) {
    if ((opts?.headers?.Range || "").startsWith("1000")) return json([]);
    const cols = decodeURIComponent((u.match(/select=([^&]+)/) || [,""])[1]).split(",");
    // la vraie base refuse une colonne qui n'existe pas; ici elles existent toutes
    const s = { id: "boutique", name: "Boutique", city: "Kénitra", website: "", whatsapp: "212600000000",
      instagram: "", logo_url: "", color: "", active: true, welcome_title: "", welcome_text: "",
      cover_url: "", theme: "luxury", lang: "fr", sells: "women" };
    return json([Object.fromEntries(cols.map((c) => [c, s[c]]))]);
  }
  if (u.includes("/rest/v1/offers")) {
    if ((opts?.headers?.Range || "").startsWith("1000")) return json([]);
    return json(Array.from({ length: 8 }, (_, i) => ({
      store_id: "boutique", perfume_id: `FF-${100 + i}`, size: "100ml", size_type: "full",
      price: 200, url: "", in_stock: true, variants: null })));
  }
  if (u.includes("/rest/v1/rpc/")) return json([]);
  if (u.includes("script.google")) throw new Error("pas de Sheet (comme en production)");
  return vrai(url, opts);
};
