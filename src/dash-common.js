// shared by the store dashboard and the monthly report
export const FAMILY = { floral: "زهري", woody: "خشبي", fresh: "منعش وحمضي", aquatic: "أكواتيك وبحري", oriental: "شرقي وعميق",
  sweet: "حلو ودافئ", clean: "نظيف", musky: "مسكي وناعم", fruity: "فاكهي وحيوي", heavy: "عميق" };
export const IMPRESSION = { firstlook: "يتذكرونك من أول لقاء", attractive: "حضور جذاب", elegant: "أناقة هادئة", confident: "قوة وثقة",
  mysterious: "غموض يثير الفضول", longlast: "أثر يبقى", luxury: "فخامة وثراء", fresh_imp: "حضور خفيف ومريح" };
// who the perfume is for: the quiz's first question
export const GENDER = { women: "نسائي", men: "رجالي", unisex: "للجميع" };
export const SOURCE = { instagram: "Instagram", whatsapp: "WhatsApp", qr: "QR في المحل", website: "موقعك", facebook: "Facebook",
  tiktok: "TikTok", direct: "مباشر (بدون مصدر)", other: "مصادر أخرى" };

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const fmt = (n) => Number(n || 0).toLocaleString("en-US");
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const sorted = (obj) => Object.entries(obj || {}).sort((a, b) => b[1] - a[1]);
export const dayLabel = (d) => { const [, m, dd] = d.split("-"); return Number(dd) + "/" + Number(m); };

// En dessous de ce nombre de reponses, une barre ment: avec deux reponses elle affiche deux fois 50%
// et remplit la ligne. On montre alors les nombres eux-memes, et ce qui manque pour que la part ait un sens.
export const MIN_PART = 10;
export const fewNote = (total, min = MIN_PART) =>
  `<p class="d-few">الأرقام قليلة بعد: ${fmt(total)} ${total === 1 ? "جواب" : "أجوبة"}. النِّسَب تظهر بعد ${fmt(min)}.</p>`;

export function bars(obj, labels, max = 6) {
  const list = sorted(obj).slice(0, max);
  if (!list.length) return '<p class="d-empty">لا توجد معلومات بعد.</p>';
  const top = list[0][1] || 1, total = Object.values(obj || {}).reduce((s, v) => s + (Number(v) || 0), 0);
  if (total < MIN_PART) {
    return '<ul class="d-counts">' + list.map(([k, v]) =>
      `<li><span>${esc(labels[k] || k)}</span><b>${fmt(v)}</b></li>`).join("") + "</ul>" + fewNote(total);
  }
  return '<ul class="d-bars">' + list.map(([k, v]) =>
    `<li><span class="d-bar-name">${esc(labels[k] || k)}</span><span class="d-bar"><i style="width:${Math.max(4, (v / top) * 100)}%"></i></span><b>${pct(v, total)}%</b></li>`
  ).join("") + "</ul>";
}

export function line(days, a, b) {
  // two series (experiences, completed) as a small SVG chart, oldest on the left
  const W = 640, H = 180, P = 24, n = days.length, max = Math.max(1, ...a, ...b);
  const x = (i) => (n === 1 ? W / 2 : P + (i * (W - 2 * P)) / (n - 1));
  const y = (v) => H - P - (v / max) * (H - 2 * P);
  const path = (s) => s.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
  const area = path(a) + ` L${x(n - 1).toFixed(1)} ${H - P} L${x(0).toFixed(1)} ${H - P} Z`;
  const ticks = [0, Math.floor((n - 1) / 2), n - 1].filter((v, i, arr) => arr.indexOf(v) === i);
  return `<svg class="d-line" viewBox="0 0 ${W} ${H}" role="img" aria-label="التجارب والتجارب المكملة يوم بيوم" dir="ltr">
    <line x1="${P}" y1="${H - P}" x2="${W - P}" y2="${H - P}" stroke="#E5DCFB"/>
    <path d="${area}" style="fill:var(--line-area, rgba(91,53,200,.10))"/>
    <path d="${path(a)}" fill="none" style="stroke:var(--line-a, #5B35C8)" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${path(b)}" fill="none" style="stroke:var(--line-b, #B9A3F7)" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>
    ${ticks.map((i) => `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#5F5873">${dayLabel(days[i])}</text>`).join("")}
    <text x="${P}" y="14" font-size="11" fill="#5F5873">${fmt(max)}</text>
  </svg>`;
}

// "↗ 12%" against the period just before (nothing when there is no earlier period to compare with).
// En dessous de 5, le pourcentage est du bruit: passer de 1 a 2 n'est pas "+100%".
export function delta(now, before) {
  if (before == null || !before || before < 5) return "";
  const p = Math.round(((now - before) / before) * 100);
  if (p === 0) return '<em class="d-delta is-flat">= 0%</em>';   // stable n'est ni une hausse ni une baisse
  return `<em class="d-delta ${p > 0 ? "is-up" : "is-down"}">${p > 0 ? "↗" : "↘"} ${Math.abs(p)}%</em>`;
}


// women / men / for everyone as one split bar with the share of each (finished quizzes only)
export function genderSplit(obj) {
  const order = ["women", "men", "unisex"], vals = order.map((k) => Number((obj || {})[k]) || 0), total = vals.reduce((a, b) => a + b, 0);
  if (!total) return '<p class="d-empty">لا توجد معلومات بعد.</p>';
  if (total < MIN_PART) {
    return '<ul class="d-counts">' + order.map((k, i) => `<li><span>${GENDER[k]}</span><b>${fmt(vals[i])}</b></li>`).join("") + "</ul>" + fewNote(total);
  }
  return `<div class="d-split" role="img" aria-label="${order.map((k, i) => `${GENDER[k]} ${pct(vals[i], total)}%`).join("، ")}">
    ${order.map((k, i) => (vals[i] ? `<i class="g-${k}" style="flex:${vals[i]}"></i>` : "")).join("")}</div>
    <ul class="d-split-legend">${order.map((k, i) => `<li><i class="g-${k}"></i><span>${GENDER[k]}</span><b>${pct(vals[i], total)}%</b><small>${fmt(vals[i])}</small></li>`).join("")}</ul>`;
}
