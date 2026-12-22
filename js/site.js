/* Dakwerken RB: lekwijzer op een huis in de regen */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$, d = document;
  var PAN = "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="80" viewBox="0 0 60 80"><defs><linearGradient id="g" x2="1" y2="0"><stop offset="0" stop-color="#84382a"/><stop offset=".22" stop-color="#d4715a"/><stop offset=".45" stop-color="#bd5842"/><stop offset=".72" stop-color="#94402f"/><stop offset="1" stop-color="#7a3224"/></linearGradient></defs><path d="M0 0h60v66c-9-8-18-8-29 1S9 77 0 71Z" fill="url(#g)"/><path d="M0 71c9 6 20 5 31-4s20-9 29-1v-4c-9-8-18-8-29 1S9 73 0 67Z" fill="#5a2217"/></svg>') + "\")";
  d.documentElement.style.setProperty("--pan", PAN);

  /* laadscherm: rij voor rij pannen */
  var rij = [];
  Laad({ duur: 1750, weg: 1150,
    begin: function (b) { var r = innerWidth < 700 ? 50 : 70, n = Math.ceil(innerHeight / r) + 1, v = $("[data-rijen]", b), u = ""; b.style.setProperty("--r", r + "px"); for (var i = 0; i < n; i++) u += '<i style="bottom:' + (i * r - 14) + "px;z-index:" + i + ";--n:" + (n - i) + ";--weg:" + (i % 2 ? 104 : -104) + "vw;background-position-x:" + (i % 2 ? r * .45 : 0) + 'px"></i>'; v.innerHTML = u; rij = $$("i", v); rij.forEach(function (e) { e.style.transform = "translateX(104vw)"; }); },
    teken: function (v, s, b) { rij.forEach(function (e, i) { var a = i / rij.length * .74, q = Laad.zacht(Laad.deel(v, a, a + .24)); e.style.transform = "translateX(" + (1 - q) * (i % 2 ? 104 : -104) + "vw)"; }); $(".naam", b).style.opacity = Laad.deel(v, .5, .72); } });

  /* regen */
  var c = $("[data-regen]"), g = c.getContext("2d"), W, H, R = [], aan = false, bui = 1;
  function maat() { var q = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * q; c.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); R = []; for (var i = 0, n = Math.min(260, W * H / 5200); i < n; i++) R.push([Math.random() * (W + 200), Math.random() * H, .4 + Math.random() * .6]); }
  function stap() { g.clearRect(0, 0, W, H); g.lineCap = "round"; [.4, .7].forEach(function (laag) { g.beginPath(); R.forEach(function (r) { if ((r[2] > .7) !== (laag > .5)) return; var l = 26 * r[2]; g.moveTo(r[0], r[1]); g.lineTo(r[0] - l * .2, r[1] + l); if (aan) { r[1] += 17 * r[2] * bui; r[0] -= 3.4 * r[2] * bui; if (r[1] > H) { r[1] = -30; r[0] = Math.random() * (W + 200); } } }); g.strokeStyle = "rgba(214,232,250," + laag * .62 + ")"; g.lineWidth = laag * 2; g.stroke(); }); if (aan) requestAnimationFrame(stap); }
  maat(); stap(); addEventListener("resize", function () { maat(); if (!aan) stap(); });
  if (!K.rust) K.inbeeld(c, function (zie) { if (zie && !aan) { aan = true; stap(); } else if (!zie) aan = false; });

  /* lekwijzer: [naam, oorzaak, wat je nu doet, druppel x, y] */
  var D = {
    schouw: ["Bij de schouw", "Vaak zit het bij het lood rond de schouw of in de voegen. Regen loopt dan langs de binnenkant naar beneden.", "Zet er een emmer onder en maak een foto van de plek op het plafond.", 471, 150],
    pannen: ["Tussen de dakpannen", "Eén pan die verschoven of gebroken is, kan genoeg zijn. Dat gebeurt vooral na een storm.", "Kijk vanaf de straat of er een pan scheef ligt. Kruip er zelf niet op.", 505, 262],
    dakraam: ["Rond het dakraam", "Soms is het de aansluiting met de pannen, soms gewoon condens op koud glas.", "Veeg het raam droog. Komt er zonder regen toch water bij, dan is het condens.", 302, 300],
    goot: ["Aan de goot", "Bladeren of een naad die loskomt. Het water loopt dan over de rand en langs de muur.", "Kijk van beneden waar het overloopt en film dat even tijdens een bui.", 590, 362],
    plat: ["Op het plat dak", "Een scheur, een blaas of een afvoer die verstopt zit. Blijft er lang water staan, dan zoekt het een weg.", "Zet binnen alles weg wat niet nat mag worden. Prik nooit zelf in een blaas.", 736, 492],
    gevel: ["Door de gevel", "Oude voegen zuigen water op als de regen tegen de muur slaat. Binnen zie je dan een vochtplek.", "Teken de rand van de vlek af met potlood. Zo zie je of ze groeit.", 372, 520]
  }, gekozen = "", w = $("[data-wijzer]"), em = $("[data-emmer]"), dr = $("[data-druppels]");
  function kies(k, voorbeeld) {
    var x = D[k]; if (!voorbeeld) gekozen = k;
    $$(".tag").forEach(function (t) { t.setAttribute("aria-pressed", t.dataset.deel === k); }); $$(".deel").forEach(function (t) { t.classList.toggle("aan", t.dataset.deel === k); });
    w.innerHTML = "<h2>" + x[0] + "</h2><p>" + x[1] + '</p><p class="doe"><b>Nu zelf doen</b>' + x[2] + "</p>";
    if (!voorbeeld) $("[data-gekozen]").innerHTML = "Je duidde aan dat het lekt: <b>" + x[0].toLowerCase() + "</b>.";
    em.style.setProperty("--ex", x[3] + "px"); em.classList.remove("er"); em.getBoundingClientRect(); em.classList.add("er");
    dr.innerHTML = [0, .5, .95].map(function (q, i) { return '<path class="dr" style="--h:' + (668 - x[4]) + "px;--t:" + (.75 + (668 - x[4]) / 800).toFixed(2) + "s;--w:" + (q + .4) + 's;transform-box:fill-box;transform-origin:50% 0" d="M' + (x[3] + (i - 1) * 7) + " " + x[4] + 'c7 10 9 14 9 18a9 9 0 0 1-18 0c0-4 2-8 9-18Z"/>'; }).join("");
  }
  $("[data-scene]").addEventListener("click", function (e) { var b = e.target.closest("[data-deel]"); if (b) kies(b.dataset.deel); });
  kies("dakraam", true);

  /* bericht */
  var f = $("[data-form]"), hoe = "", fotos = K.fotos($("[data-fotos]"), $("[data-fotorij]"), 5);
  K.keuze($("[data-dringend]"), function (v) { hoe = v; });
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var q = function (n) { return f.elements[n].value.trim(); }, mis = [];
    if (!hoe) mis.push("kies hoe dringend het is"); if (!gekozen && !q("wat")) mis.push("duid de plek aan of schrijf wat je ziet"); if (!q("adres")) mis.push("vul je adres in"); if (!q("naam")) mis.push("vul je naam in"); if (!q("gsm")) mis.push("vul je nummer in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) return;
    K.bericht({ kop: "Je bericht voor Dakwerken RB", naar: "Dakwerken RB, 0471 90 65 38", via: "whatsapp", fotos: fotos, tekst: "Dag Dakwerken RB,\n\n" + hoe + "." + (gekozen ? "\nPlaats: " + D[gekozen][0].toLowerCase() + "." : "") + (q("wat") ? "\n" + q("wat") : "") + (fotos.length ? "\nIk stuur " + fotos.length + (fotos.length === 1 ? " foto" : " foto's") + " mee." : "") + "\n\nAdres: " + q("adres") + "\n" + q("naam") + ", " + q("gsm") });
  });
})();
