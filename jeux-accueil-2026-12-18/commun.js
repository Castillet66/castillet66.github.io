/* Aperçus « À vous de jouer » — données réelles de Werup (registre des jeux, barème des jetons). */
window.JEUX = [
  { id: "mot", nom: "Werup Mot", promesse: "Six essais pour un mot mystère.", etat: "Mot du jour · 2 min", jetons: 25, fond: "#613001", encre: "#FFFFFF", douce: "rgba(255,255,255,.86)" },
  { id: "connect", nom: "Werup Connect", promesse: "Seize mots. Trouvez les liens.", etat: "4 familles · 3 min", jetons: 30, fond: "#1F1254", encre: "#FFFFFF", douce: "rgba(255,255,255,.86)" },
  { id: "jackpot", nom: "Werup Jackpot", promesse: "Alignez trois symboles pareils.", etat: "3 chances par jour", jetons: 100, fond: "#450A18", encre: "#FFFFFF", douce: "rgba(255,255,255,.86)" },
  { id: "intrus", nom: "L’Intrus", promesse: "Même mot pour tous, sauf un ou deux.", etat: "À plusieurs · 25 min", jetons: 10, fond: "#0D402F", encre: "#FFFFFF", douce: "rgba(255,255,255,.86)" },
  { id: "qsj", nom: "Qui suis-je ?", promesse: "Devinez le mot sur votre front.", etat: "En famille · 20 min", jetons: 10, fond: "#0F2B52", encre: "#FFFFFF", douce: "rgba(255,255,255,.86)" },
];
/* Le jeu du jour : un par jour, à tour de rôle (date de Paris) ; ?jour=+1 montre celui de demain. */
window.jeuDuJour = function () {
  const decalage = Number(new URLSearchParams(location.search).get("jour") || 0);
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const n = Math.round(Date.parse(p + "T00:00:00Z") / 86400000) + decalage;
  return ((n % 5) + 5) % 5;
};
window.JETON = '<svg width="14" height="14" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="ja" x1=".22" y1="0" x2=".78" y2="1"><stop offset="0" stop-color="#9aa0a8"/><stop offset=".3" stop-color="#5a5f67"/><stop offset=".7" stop-color="#2e3137"/><stop offset="1" stop-color="#1b1d21"/></linearGradient><radialGradient id="jd" cx=".42" cy=".34" r=".85"><stop offset="0" stop-color="#2a2d33"/><stop offset=".55" stop-color="#1b1d21"/><stop offset="1" stop-color="#0f1113"/></radialGradient></defs><circle cx="100" cy="100" r="94" fill="url(#ja)"/><circle cx="100" cy="100" r="80" fill="url(#jd)"/><g transform="translate(100 100) scale(0.18125) translate(-400.001 -308.57)" fill="#FF5A00"><path d="M244.706,354.042v-120.447h-127.048c-25.259,0-43.344,24.395-36.002,48.563l57.226,188.384c4.185,13.776,16.888,23.193,31.285,23.193h108.6c14.572,0,27.638-8.976,32.866-22.578l46.384-120.684,38.012,120.015c4.384,13.841,17.229,23.247,31.748,23.247h99.052c21.541,0,40.935-13.051,49.049-33.006l144.118-354.464h-144.165c-18.713,0-35.398,11.784-41.656,29.419l-62.466,176.042-1.02-141.223h-116.804c-18.6,0-35.408,11.091-42.724,28.193l-66.453,155.346Z"/></g></svg>';
window.puce = (j) => `<span class="puce" style="--encre:${j.encre}">${window.JETON}<span>${j.jetons} jetons</span></span>`;
/* Le sélecteur des propositions, discret, en haut. */
window.barre = function (actif) {
  const b = document.createElement("nav");
  b.className = "barre-apercu";
  b.innerHTML = ["a", "b", "c"].map((k) => `<a href="${k}.html${location.search}" ${k === actif ? 'aria-current="page"' : ""}>${k.toUpperCase()}</a>`).join("") +
    `<a class="demain" href="?jour=${Number(new URLSearchParams(location.search).get("jour") || 0) + 1}">Demain ›</a>`;
  document.body.prepend(b);
};
