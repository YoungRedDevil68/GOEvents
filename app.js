// Einstellung: Firmen-E-Mail-Adresse
const EMAIL = "go.events.sf@gmail.com";

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// ---- Events ----
(function () {
  const list = $("#event-list");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const parse = (d) => { const [y, m, t] = d.split("-").map(Number); return new Date(y, m - 1, t); };
  let items = (typeof EVENTS !== "undefined" ? EVENTS : []).filter((e) => e.datum && !isNaN(parse(e.datum)))
    .map((e) => ({ ...e, date: parse(e.datum) })).sort((a, b) => a.date - b.date);
  items.forEach((e) => (e.past = e.date < today));
  if (typeof SHOW_PAST_EVENTS !== "undefined" && !SHOW_PAST_EVENTS) items = items.filter((e) => !e.past);
  if (!items.length) {
    list.innerHTML = '<div class="empty">Aktuell sind keine Events geplant. Schau bald wieder vorbei!</div>';
    return;
  }
  const mon = new Intl.DateTimeFormat("de-DE", { month: "short" });
  const full = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  list.innerHTML = items.map((e) => `
    <article class="event reveal${e.past ? " past" : ""}">
      <div class="badge" aria-hidden="true"><b>${e.date.getDate()}</b><small>${mon.format(e.date).replace(".", "")}</small></div>
      <div>
        <h3>${esc(e.titel)}${e.past ? '<span class="tag">Vergangen</span>' : ""}</h3>
        <p class="meta">${full.format(e.date)}${e.uhrzeit ? " · " + esc(e.uhrzeit) : ""}${e.ort ? " · " + esc(e.ort) : ""}</p>
        <p>${esc(e.beschreibung)}</p>
      </div>
    </article>`).join("");
})();

// ---- Team ----
(function () {
  const initials = (n) => {
    const w = n.replace(/[\[\]]/g, "").trim().split(/\s+/).filter(Boolean);
    return ((w[0]?.[0] || "?") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
  };
  $("#team-list").innerHTML = (typeof TEAM !== "undefined" ? TEAM : []).map((p) => {
    const digits = (p.telefon || "").replace(/[^\d+]/g, "");
    const tel = !p.telefon ? "" : digits.length >= 6
      ? `<a href="tel:${digits}">${esc(p.telefon)}</a>` : `<span>${esc(p.telefon)}</span>`;
    return `<article class="member reveal"><div class="initials" aria-hidden="true">${esc(initials(p.name))}</div>
      <h3>${esc(p.name)}</h3><p class="role">${esc(p.rolle)}</p>${tel}</article>`;
  }).join("");
})();

// ---- Kontakt ----
const mail = $("#mail-link");
mail.href = "mailto:" + EMAIL; mail.textContent = EMAIL;
$("#copy-btn").addEventListener("click", async () => {
  const msg = $("#copy-msg");
  try { await navigator.clipboard.writeText(EMAIL); msg.textContent = "E-Mail-Adresse kopiert."; }
  catch { msg.textContent = "Kopieren hat nicht geklappt. Markiere die Adresse und kopiere sie von Hand."; }
  setTimeout(() => (msg.textContent = ""), 3000);
});

// ---- Menü (Smartphone) ----
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", (e) => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

// ---- Impressum / Datenschutz ----
document.querySelectorAll("[data-modal]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.modal).showModal()));
document.querySelectorAll("dialog").forEach((d) => {
  d.querySelector(".close").addEventListener("click", () => d.close());
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
});

// ---- Einblenden beim Scrollen ----
const io = "IntersectionObserver" in window ? new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target); } }), { threshold: .15 }) : null;
document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("show"));
$("#year").textContent = new Date().getFullYear();
