const C = CONTENU;
const $ = id => document.getElementById(id);
const remplir = (cls, val) => document.querySelectorAll(cls).forEach(e => {
  e.textContent = cls === ".js-prenom" && e.closest(".pochette") ? val.toUpperCase() : val;
});
remplir(".js-prenom", C.prenom); remplir(".js-age", C.age); remplir(".js-date", C.date);
document.title = "Joyeux anniversaire " + C.prenom + " !";
$("message").textContent = C.message;
$("signature").textContent = C.signature;

// Perles avec le prénom
const perles = $("perles");
[...C.prenom.toUpperCase()].forEach((l, i) => {
  const s = document.createElement("span"); s.textContent = l; perles.appendChild(s);
  if (i === 1 || i === C.prenom.length - 3) { const c = document.createElement("span"); c.textContent = "♥"; c.className = "coeur"; perles.appendChild(c); }
});

// Mots croisés
const grille = $("grille"), mot = C.prenom.toUpperCase().slice(0, 8);
for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
  const d = document.createElement("div");
  const noir = (r * 3 + c * 5) % 7 === 0 && r !== 3;
  if (noir) d.className = "noir"; else if (r === 3 && mot[c]) d.textContent = mot[c];
  else if (c === 5 && r > 3 && r < 6) d.textContent = C.age[r - 4] || "";
  grille.appendChild(d);
}

// Polaroïds
const galerie = $("galerie");
const photos = C.photos.length ? C.photos : Array.from({ length: 6 }, (_, i) => ({ note: "photo " + (i + 1), legende: "Légende, Lieu", annee: "20…" }));
photos.forEach((p, i) => {
  const f = document.createElement("figure");
  f.style.setProperty("--r", [-2, 1.5, -1, 2, -1.5, 1][i % 6] + "deg");
  f.style.setProperty("--dy", [10, 30, 0, 20, 40, 5][i % 6] + "px");
  f.innerHTML = `<div class="cadre">${p.fichier ? `<img src="${p.fichier}" alt="" loading="lazy">` : `<div class="vide">photo à venir</div>`}<span class="note"></span></div><figcaption><span class="leg"></span><br><span class="an"></span></figcaption>`;
  f.querySelector(".note").textContent = p.note || "";
  f.querySelector(".leg").textContent = p.legende || "";
  f.querySelector(".an").textContent = p.annee || "";
  galerie.appendChild(f);
});

// Notes
const papiers = ["#f3df7c", "#f6c9d8", "#cfe0f7", "#f2efe6", "#e9b9a4"];
function note(parent, texte, auteur, i) {
  const n = document.createElement("div"); n.className = "note-papier";
  n.style.setProperty("--c", papiers[i % papiers.length]);
  n.style.setProperty("--r", [-3, 2, -1.5, 3, -2][i % 5] + "deg");
  const p = document.createElement("p"); p.textContent = texte; n.appendChild(p);
  if (auteur) { const a = document.createElement("span"); a.textContent = "— " + auteur; n.appendChild(a); }
  parent.appendChild(n);
}
if ($("raisons")) C.raisons.forEach((r, i) => note($("raisons"), r, null, i));
if (!C.proches.length) $("bloc-proches").remove();
else C.proches.forEach((p, i) => note($("proches"), p.mot, p.nom, i + 2));

// Objets déplaçables
document.querySelectorAll(".hero .objet").forEach(o => {
  let sx, sy, ox, oy, bouge;
  o.addEventListener("pointerdown", e => {
    sx = e.clientX; sy = e.clientY; ox = o.offsetLeft; oy = o.offsetTop; bouge = false;
    o.setPointerCapture(e.pointerId); o.classList.add("tenu");
  });
  o.addEventListener("pointermove", e => {
    if (!o.classList.contains("tenu")) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) bouge = true;
    o.style.left = ox + dx + "px"; o.style.top = oy + dy + "px";
  });
  o.addEventListener("pointerup", () => o.classList.remove("tenu"));
  o.addEventListener("click", e => { if (bouge) e.preventDefault(); });
});

// Confettis en papier
const cv = $("confettis"), ctx = cv.getContext("2d");
let parts = [];
const couleurs = ["#f3df7c", "#f6c9d8", "#c8102e", "#8fa9ef", "#f2efe6", "#e8735f"];
function taille() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", taille); taille();
function lancer(n) {
  for (let i = 0; i < n; i++) parts.push({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .6,
    vx: (Math.random() - .5) * 1.5, vy: 1.5 + Math.random() * 2.5,
    w: 6 + Math.random() * 8, a: Math.random() * 6, c: couleurs[i % couleurs.length]
  });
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
setTimeout(() => lancer(120), 600);
