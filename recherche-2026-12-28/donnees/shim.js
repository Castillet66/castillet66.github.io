/* Aperçu statique : ce script tient la place du serveur, avec des réponses enregistrées. */
(function () {
  var P = "/recherche-2026-12-28", R = P + "/donnees/", F = window.fetch.bind(window), vides = null;
  /* la proposition choisie : lue dans l'adresse, puis retirée pour que la page démarre comme elle a été enregistrée */
  var choix = (/[?&]p=([12])(&|$)/.exec(location.search) || [])[1], memoire = null;
  try { if (choix) sessionStorage.setItem("proposition", choix); memoire = sessionStorage.getItem("proposition"); } catch (e) {}
  choix = choix || memoire || "1";
  /* l'aperçu s'ouvre à Perpignan, là où ses réponses ont été enregistrées */
  try { if (!sessionStorage.getItem("lieu-pose")) { localStorage.setItem("pulse:lieu:v1", JSON.stringify({ perpignan: { choix: { mode: "commune", insee: "66136" }, maj: Date.now(), vu: { live: null, route: null } } })); sessionStorage.setItem("lieu-pose", "1"); } } catch (e) {}
  if (location.search) history.replaceState(history.state, "", location.pathname + location.hash);
  function poser() { var h = document.documentElement; if (h && h.dataset.proposition !== choix) h.dataset.proposition = choix; }
  poser(); new MutationObserver(poser).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-proposition"] });
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  async function cle(m, u, b) { return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(m + " " + u + "\n" + b))).slice(0, 32); }
  async function rejouer(r) { var e = await r.json(); return new Response(e.corps, { status: e.statut, headers: e.entetes }); }
  window.fetch = async function (input, init) {
    var u = new URL(typeof input === "string" ? input : input.url || String(input), location.href);
    if (u.origin !== location.origin) return F(input, init);
    if (/^\/(geo|agenda-national)\//.test(u.pathname)) return F(P + u.pathname, init);
    var srv = u.pathname.indexOf(P + "/_serverFn/") === 0, api = u.pathname.indexOf("/api/") === 0 || u.pathname.indexOf(P + "/api/") === 0;
    if (!srv && !api) return F(input, init);
    var m = (init && init.method) || input.method || "GET", corps = "";
    try { if (init && typeof init.body === "string") corps = init.body; else if (input && input.clone && m !== "GET") corps = await input.clone().text(); } catch (e) {}
    vides = vides || (await (await F(R + "index.json")).json());
    var k = await cle(m, u.pathname + u.search, corps), id = srv ? u.pathname.split("/")[3] : u.pathname;
    if (vides.connues.indexOf(k) < 0) k = vides.repli[id];
    if (k) { var r = await F(R + k + ".json"); if (r.ok) return rejouer(r); }
    return new Response("{}", { status: 503, headers: { "content-type": "application/json" } });
  };
  /* tout ce qui sort de la Recherche ouvre la vraie rubrique */
  function dehors(adresse) {
    var u = new URL(adresse, location.href);
    if (u.origin !== location.origin) return null;
    var c = u.pathname.indexOf(P) === 0 ? u.pathname.slice(P.length) : u.pathname;
    return /^\/recherche\/?$/.test(c) ? null : "https://werup.app" + (c || "/") + u.search + u.hash;
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented) return;
    var d = dehors(a.href);
    if (d) { e.preventDefault(); e.stopPropagation(); location.assign(d); }
  }, true);
  ["pushState", "replaceState"].forEach(function (n) {
    var o = history[n];
    history[n] = function (s, t, adresse) {
      if (adresse == null) return o.apply(this, arguments);
      var d = dehors(adresse);
      if (d) { location.assign(d); return; }
      var u = new URL(adresse, location.href);
      return o.call(this, s, t, u.pathname + u.search + u.hash);
    };
  });
})();
