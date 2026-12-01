const C = CONTENU;
document.getElementById("prenom").textContent = C.prenom;
if (C.age) document.getElementById("age").textContent = C.age + " ans";
document.getElementById("message").textContent = C.message;
document.querySelector(".signature").textContent = "— " + C.signature;
document.title = "Joyeux anniversaire " + C.prenom + " !";

const galerie = document.getElementById("galerie");
const photos = C.photos.length ? C.photos : [{}, {}, {}].map((_, i) => ({ legende: "Photo " + (i + 1) + " à venir" }));
photos.forEach((p, i) => {
  const f = document.createElement("figure");
  f.style.setProperty("--r", (i % 2 ? 3 : -3) + "deg");
  f.innerHTML = p.fichier ? `<img src="${p.fichier}" alt="" loading="lazy">` : `<div class="vide">📷</div>`;
  const cap = document.createElement("figcaption"); cap.textContent = p.legende || "";
  f.appendChild(cap); galerie.appendChild(f);
});

const ul = document.getElementById("raisons");
C.raisons.forEach(r => { const li = document.createElement("li"); li.textContent = r; ul.appendChild(li); });

const proches = document.getElementById("proches");
if (!C.proches.length) document.getElementById("bloc-proches").remove();
C.proches.forEach(p => {
  const d = document.createElement("blockquote");
  d.innerHTML = `<p></p><cite></cite>`;
  d.querySelector("p").textContent = p.mot; d.querySelector("cite").textContent = "— " + p.nom;
  proches.appendChild(d);
});

// Confettis
const cv = document.getElementById("confettis"), ctx = cv.getContext("2d");
let parts = [];
const couleurs = ["#ff6fa5", "#ffd166", "#7bdff2", "#b388ff", "#95e06c"];
function taille() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", taille); taille();
function lancer(n) {
  for (let i = 0; i < n; i++) parts.push({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.5,
    vx: (Math.random() - .5) * 2, vy: 2 + Math.random() * 3,
    r: 4 + Math.random() * 5, a: Math.random() * 6, c: couleurs[i % couleurs.length]
  });
}
(function boucle() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += .1;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
    ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore(); });
  parts = parts.filter(p => p.y < cv.height + 20);
  requestAnimationFrame(boucle);
})();
lancer(150);
document.getElementById("bouton-fete").onclick = () => lancer(250);
