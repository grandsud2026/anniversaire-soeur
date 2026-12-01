const C = CONTENU;
const $ = id => document.getElementById(id);
const fill = (sel, v) => document.querySelectorAll(sel).forEach(e => e.textContent = v);
fill(".js-prenom", C.prenom); fill(".js-age", C.age); fill(".js-date", C.date); fill(".js-naissance", C.naissance);
document.title = C.prenom + " / Archive";
$("message").textContent = C.message;
$("signature").textContent = C.signature;

// Grand titre avec mots en rouge
C.titre.forEach(l => {
  const ligne = document.createElement("span");
  l.split(/(\*[^*]+\*)/).forEach(m => {
    if (!m) return;
    const s = document.createElement("span");
    if (m.startsWith("*")) { s.className = "rouge"; m = m.slice(1, -1); }
    s.textContent = m; ligne.appendChild(s);
  });
  $("titre").appendChild(ligne);
});

// Sommaire
C.qualites.forEach(([mot, sup], i) => {
  const li = document.createElement("li");
  if (i % 2) li.className = "it";
  li.textContent = mot;
  const s = document.createElement("sup"); s.textContent = "[ " + sup + " ]"; li.appendChild(s);
  $("sommaire").appendChild(li);
});

// Photos
document.querySelectorAll("figure.ph").forEach(f => {
  const i = +f.dataset.i, p = C.photos[i] || {};
  const zone = document.createElement("div"); zone.className = "img";
  if (p.fichier) { const im = document.createElement("img"); im.src = p.fichier; im.alt = p.titre || ""; im.loading = "lazy"; zone.appendChild(im); }
  else zone.innerHTML = `<span class="mono">photo ${String(i + 1).padStart(2, "0")}</span>`;
  f.prepend(zone);
  if (p.tag || p.titre) {
    const cap = document.createElement("figcaption"); cap.className = "mono";
    cap.innerHTML = `<span class="t"></span><span class="l"><b></b><i></i></span>`;
    cap.querySelector(".t").textContent = p.tag || "";
    cap.querySelector("b").textContent = p.titre || "";
    cap.querySelector("i").textContent = [p.lieu, p.annee].filter(Boolean).join(" /");
    f.appendChild(cap);
  }
});

// Proches
if (!C.proches.length) $("bloc-proches").remove();
else C.proches.forEach(p => {
  const d = document.createElement("blockquote"); d.className = "mono";
  const t = document.createElement("p"); t.textContent = p.mot;
  const c = document.createElement("cite"); c.textContent = p.nom;
  d.append(t, c); $("proches").appendChild(d);
});

// Confettis rouges / crème / noirs
const cv = $("confettis"), ctx = cv.getContext("2d");
let parts = [];
const couleurs = ["#c8102e", "#e23b3b", "#f1ece1", "#111", "#8a0d1f"];
function taille() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", taille); taille();
function lancer(n) {
  for (let i = 0; i < n; i++) parts.push({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .6,
    vx: (Math.random() - .5) * 1.5, vy: 1.5 + Math.random() * 2.5, w: 6 + Math.random() * 8, a: Math.random() * 6, c: couleurs[i % couleurs.length] });
}
(function boucle() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => { p.x += p.vx + Math.sin(p.a) * .5; p.y += p.vy; p.a += .05;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.cos(p.a * 2));
    ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.w / 3, p.w, p.w * .66); ctx.restore(); });
  parts = parts.filter(p => p.y < cv.height + 20);
  requestAnimationFrame(boucle);
})();
$("bouton-fete").addEventListener("click", () => lancer(260));
setTimeout(() => lancer(100), 700);
