/* =========================================================
   Deglou IA — Maquette de démonstration
   JavaScript vanilla : navigation commune, langue, simulations,
   graphiques SVG, mode présentation. Fonctionne hors ligne.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Pages et ordre du mode présentation ---------- */
  var PAGES = [
    { href: "index.html", titre: "Présentation" },
    { href: "patient.html", titre: "Conversation" },
    { href: "rappel.html", titre: "Rappel" },
    { href: "difficulte.html", titre: "Difficulté & relais" },
    { href: "soignant.html", titre: "Soignant" },
    { href: "aidant.html", titre: "Aidant" },
    { href: "ethique.html", titre: "Éthique" },
    { href: "feuille-de-route.html", titre: "Feuille de route" }
  ];

  // Dans Streamlit, la page est injectée en srcdoc : son nom est fourni par l'app.
  var pageActuelle = (window.DEGLOU_PAGE || location.pathname.split("/").pop() || "index.html").toLowerCase();
  var indexActuel = PAGES.findIndex(function (p) { return p.href === pageActuelle; });
  if (indexActuel < 0) indexActuel = 0;

  /* ---------- Navigation (site statique ou intégration Streamlit) ---------- */
  function routeurParent() {
    try {
      if (window.parent !== window && typeof window.parent.deglouNaviguer === "function") {
        return window.parent.deglouNaviguer;
      }
    } catch (e) { /* parent inaccessible */ }
    return null;
  }

  function naviguer(href) {
    var routeur = routeurParent();
    if (routeur) routeur(href); else location.href = href;
  }

  if (routeurParent()) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!/^[\w-]+\.html(#.*)?$/.test(href)) return;
      e.preventDefault();
      naviguer(href);
    }, true);
  }

  /* ---------- Stockage prudent (peut être indisponible) ---------- */
  function lire(cle) {
    try { return window.localStorage.getItem(cle); } catch (e) { return null; }
  }
  function ecrire(cle, val) {
    try { window.localStorage.setItem(cle, val); } catch (e) { /* ignoré */ }
  }
  function lireSession(cle) {
    try { return window.sessionStorage.getItem(cle); } catch (e) { return null; }
  }
  function ecrireSession(cle, val) {
    try {
      if (val === null) window.sessionStorage.removeItem(cle);
      else window.sessionStorage.setItem(cle, val);
    } catch (e) { /* ignoré */ }
  }

  /* ---------- Icônes (SVG inline, sans dépendance) ---------- */
  var ICONES = {
    micro: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
    coche: '<path d="M5 12l5 5 9-10"/>',
    horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    tel: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    raccrocher: '<path d="M3 15c5-4.5 13-4.5 18 0l-2.5 2.5-3.5-1.5v-2.5a10 10 0 0 0-6 0V16l-3.5 1.5z"/>',
    coeur: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    oreille: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
    pilule: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/>',
    alerte: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18h.01"/>',
    personnes: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14a5 5 0 0 1 6 6"/>',
    graphique: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
    bouclier: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    cadenas: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    bulle: '<path d="M4 5h16v11H9l-5 4z"/>',
    hopital: '<path d="M4 21V7l8-4 8 4v14"/><path d="M12 9v6"/><path d="M9 12h6"/><path d="M4 21h16"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5h.01"/>',
    fleche: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    fleche_g: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    lecture: '<path d="M7 4l12 8-12 8z"/>',
    rejouer: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/>',
    objet: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M10 8h4"/><circle cx="12" cy="15" r="2"/>',
    famille: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 21a5 5 0 0 1 10 0"/><path d="M14 21a3.5 3.5 0 0 1 7 0"/>',
    soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lune: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    son: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>'
  };

  function svg(nom) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONES[nom] || "") + "</svg>";
  }
  window.deglouIcone = svg;

  function remplirIcones(racine) {
    (racine || document).querySelectorAll("[data-i]").forEach(function (el) {
      if (!el.dataset.iOk) {
        el.innerHTML = svg(el.getAttribute("data-i"));
        el.dataset.iOk = "1";
      }
    });
  }

  /* ---------- En-tête, navigation et pied de page communs ---------- */
  function construireEntete() {
    var cible = document.querySelector("[data-entete]");
    if (!cible) return;
    var liens = PAGES.map(function (p, i) {
      var courant = i === indexActuel ? ' aria-current="page"' : "";
      return '<a href="' + p.href + '"' + courant + ">" + p.titre + "</a>";
    }).join("");
    cible.outerHTML =
      '<header class="entete">' +
        '<div class="entete-inner">' +
          '<a class="marque" href="index.html">' +
            '<img src="img/logo.svg" alt="" width="40" height="40">' +
            '<span>Deglou IA<small>Assistant vocal · wolof &amp; français</small></span>' +
          "</a>" +
          '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-principale">Menu</button>' +
          '<nav class="nav" id="nav-principale" aria-label="Navigation principale">' + liens + "</nav>" +
        "</div>" +
        '<div class="bande-motif" aria-hidden="true"></div>' +
      "</header>";

    var bouton = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav-principale");
    bouton.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
  }

  function construirePied() {
    var cible = document.querySelector("[data-pied]");
    if (!cible) return;
    cible.outerHTML =
      '<footer class="pied">' +
        '<div class="conteneur pied-flex">' +
          '<span class="mention-demo">' + svg("info").replace("<svg", '<svg width="18" height="18"') +
            "Maquette de démonstration – données fictives</span>" +
          "<span>Deglou IA · Projet présenté au jury · Aucun logo officiel reproduit</span>" +
        "</div>" +
      "</footer>";
  }

  /* ---------- Mode présentation ---------- */
  function construirePresentation() {
    var actif = lireSession("deglou-presentation") === "1" ||
      new URLSearchParams(location.search).get("presentation") === "1";
    if (actif) ecrireSession("deglou-presentation", "1");

    var prec = PAGES[indexActuel - 1];
    var suiv = PAGES[indexActuel + 1];

    var barre = document.createElement("div");
    barre.className = "barre-presentation";
    barre.setAttribute("role", "navigation");
    barre.setAttribute("aria-label", "Mode présentation");
    barre.hidden = !actif;
    barre.innerHTML =
      (prec ? '<a class="bp-prec" href="' + prec.href + '">' + svg("fleche_g").replace("<svg", '<svg width="20" height="20"') + '<span class="bp-etape-titre">Précédent</span></a>'
            : '<span class="bp-prec" style="opacity:.35;display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:999px">' + svg("fleche_g").replace("<svg", '<svg width="20" height="20"') + "</span>") +
      '<span class="bp-etape">' + (indexActuel + 1) + " / " + PAGES.length + " · " + PAGES[indexActuel].titre + "</span>" +
      (suiv ? '<a class="bp-suiv" href="' + suiv.href + '"><span>Suivant</span>' + svg("fleche").replace("<svg", '<svg width="20" height="20"') + "</a>"
            : '<a class="bp-suiv" href="index.html"><span>Recommencer</span>' + svg("rejouer").replace("<svg", '<svg width="20" height="20"') + "</a>") +
      '<button class="bp-quitter" type="button">Quitter</button>';
    document.body.appendChild(barre);

    var lancer = document.createElement("button");
    lancer.type = "button";
    lancer.className = "btn btn-vert lancer-presentation";
    lancer.innerHTML = svg("lecture") + '<span class="txt-long">Mode présentation</span>';
    lancer.setAttribute("aria-label", "Lancer le mode présentation");
    lancer.hidden = actif;
    document.body.appendChild(lancer);

    if (actif) document.body.classList.add("presentation");

    lancer.addEventListener("click", function () {
      ecrireSession("deglou-presentation", "1");
      if (indexActuel !== 0) { naviguer("index.html"); return; }
      document.body.classList.add("presentation");
      barre.hidden = false;
      lancer.hidden = true;
      window.scrollTo(0, 0);
    });

    barre.querySelector(".bp-quitter").addEventListener("click", function () {
      ecrireSession("deglou-presentation", null);
      document.body.classList.remove("presentation");
      barre.hidden = true;
      lancer.hidden = false;
    });

    document.addEventListener("keydown", function (e) {
      if (!document.body.classList.contains("presentation")) return;
      if (e.target.closest && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        naviguer(suiv ? suiv.href : "index.html");
      } else if ((e.key === "ArrowLeft" || e.key === "PageUp") && prec) {
        naviguer(prec.href);
      } else if (e.key === "Escape") {
        barre.querySelector(".bp-quitter").click();
      }
    });
  }

  /* ---------- Langue Wolof / Français (côté patient) ---------- */
  var langue = lire("deglou-langue") === "fr" ? "fr" : "wo";
  var abonnesLangue = [];

  function appliquerLangue() {
    document.documentElement.setAttribute("data-langue", langue);
    document.querySelectorAll("[data-fr]").forEach(function (el) {
      var txt = el.getAttribute(langue === "wo" && el.hasAttribute("data-wo") ? "data-wo" : "data-fr");
      el.textContent = txt;
    });
    document.querySelectorAll(".langue button[data-langue]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-langue") === langue ? "true" : "false");
    });
  }

  function brancherLangue() {
    document.querySelectorAll(".langue button[data-langue]").forEach(function (b) {
      b.addEventListener("click", function () {
        var nouvelle = b.getAttribute("data-langue");
        if (nouvelle === langue) return;
        langue = nouvelle;
        ecrire("deglou-langue", langue);
        appliquerLangue();
        abonnesLangue.forEach(function (fn) { fn(langue); });
      });
    });
    appliquerLangue();
  }

  window.deglouLangue = {
    get: function () { return langue; },
    surChangement: function (fn) { abonnesLangue.push(fn); }
  };

  /* ---------- Voix : lecture des messages vocaux ---------- */
  /*
   * Les fichiers sont dans audio/<langue>/<id>.mp3. Dans Streamlit, l'app les
   * fournit déjà encodés dans window.parent.DEGLOU_AUDIO.
   */
  var audioActuel = null;

  function srcAudio(id, lng) {
    var cle = (lng || langue) + "/" + id;
    try {
      var carte = window.parent && window.parent.DEGLOU_AUDIO;
      if (carte && carte[cle]) return carte[cle];
    } catch (e) { /* parent inaccessible */ }
    return "audio/" + cle + ".mp3";
  }

  // Coupe la lecture en cours et libère la conversation qui l'attendait.
  function arreterAudio() {
    var a = audioActuel;
    if (!a) return;
    audioActuel = null;
    a.pause();
    a.onended = a.onerror = a.ontimeupdate = null;
    if (a.terminer) a.terminer();
  }

  // Les navigateurs bloquent le son tant que la personne n'a pas cliqué :
  // on affiche alors un grand bouton « Écouter » sur l'écran du téléphone.
  function demanderSon() {
    return new Promise(function (resolve) {
      var ecran = document.querySelector(".ecran") || document.body;
      var voile = document.createElement("button");
      voile.type = "button";
      voile.className = "voile-son";
      voile.innerHTML = svg("son") + "<span>" + (langue === "wo" ? "Bësal ngir déglu" : "Appuyez pour écouter") + "</span>";
      voile.addEventListener("click", function () { voile.remove(); resolve(); });
      ecran.appendChild(voile);
    });
  }

  /*
   * Joue un message vocal. Résout à la fin de la lecture ; résout aussi si le
   * fichier manque (la démonstration continue alors en texte seul).
   * options : { lng, surProgression(fraction), surDuree(secondes) }
   */
  function jouer(id, options) {
    options = options || {};
    arreterAudio();
    return new Promise(function (resolve) {
      var a = new Audio(srcAudio(id, options.lng));
      audioActuel = a;
      var fini = false;
      function terminer() {
        if (fini) return;
        fini = true;
        if (options.surProgression) options.surProgression(1);
        if (audioActuel === a) audioActuel = null;
        resolve();
      }
      a.terminer = terminer;
      a.onended = terminer;
      a.onerror = function () { setTimeout(terminer, 1200); };
      a.onloadedmetadata = function () { if (options.surDuree) options.surDuree(a.duration); };
      a.ontimeupdate = function () {
        if (options.surProgression && a.duration) options.surProgression(a.currentTime / a.duration);
      };
      a.play().catch(function (err) {
        if (err && err.name === "NotAllowedError") {
          demanderSon().then(function () {
            if (audioActuel !== a) { terminer(); return; }
            a.play().catch(function () { setTimeout(terminer, 1200); });
          });
        } else {
          setTimeout(terminer, 1200);
        }
      });
    });
  }

  function formaterDuree(s) {
    s = Math.max(1, Math.round(s || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  // Forme d'onde stable pour un même message (pseudo-aléatoire selon son id).
  function barresOnde(id, n) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    var html = "";
    for (var k = 0; k < n; k++) {
      h = (h * 1103515245 + 12345) >>> 0;
      var hauteur = 25 + (h % 75);
      html += '<span style="height:' + hauteur + '%"></span>';
    }
    return html;
  }

  /*
   * Crée une bulle « message vocal » (style messagerie) et la renvoie.
   * etape : { qui, audio, fr, wo } ; auteur : nom affiché.
   */
  function bulleVocale(etape, auteur) {
    var ia = etape.qui === "ia";
    var b = document.createElement("div");
    b.className = "bulle bulle-vocale " + (ia ? "bulle-ia" : "bulle-patient");
    b.innerHTML =
      '<span class="auteur"></span>' +
      '<div class="vocal">' +
        '<button type="button" class="vocal-lire" aria-label="' + (langue === "wo" ? "Déglu" : "Écouter") + '">' + svg("lecture") + "</button>" +
        '<div class="vocal-onde" aria-hidden="true">' + barresOnde(etape.audio || etape.fr, 26) + "</div>" +
        '<span class="vocal-duree">0:0…</span>' +
      "</div>" +
      '<span class="transcription"></span>';
    b.querySelector(".auteur").textContent = auteur;
    b.querySelector(".transcription").textContent = etape[langue] || etape.fr;

    var barres = b.querySelectorAll(".vocal-onde span");
    var duree = b.querySelector(".vocal-duree");
    b.progression = function (f) {
      var nb = Math.round(f * barres.length);
      barres.forEach(function (s, i) { s.classList.toggle("lu", i < nb); });
      b.classList.toggle("en-lecture", f > 0 && f < 1);
    };
    b.duree = function (s) { duree.textContent = formaterDuree(s); };
    b.lire = function () {
      return jouer(etape.audio, { surProgression: b.progression, surDuree: b.duree });
    };
    b.querySelector(".vocal-lire").addEventListener("click", function () {
      if (etape.audio) b.lire();
    });
    return b;
  }

  window.deglouVoix = {
    jouer: jouer,
    arreter: arreterAudio,
    bulle: bulleVocale
  };

  /* ---------- Moteur de conversation vocale simulée ---------- */
  /*
   * script : [{ qui: "ia" | "patient", audio: "id", fr: "...", wo: "..." }]
   * options : { conteneur, micro, microLabel, auteurIa, auteurPatient, avant, fin }
   */
  function Conversation(script, options) {
    this.script = script;
    this.o = options;
    this.jeton = 0;
  }

  Conversation.prototype.attendre = function (ms, jeton) {
    var self = this;
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (jeton !== self.jeton) reject("annulé"); else resolve();
      }, ms);
    });
  };

  Conversation.prototype.verifier = function (jeton) {
    if (jeton !== this.jeton) throw "annulé";
  };

  Conversation.prototype.defiler = function () {
    var c = this.o.conteneur;
    c.scrollTop = c.scrollHeight;
  };

  Conversation.prototype.indicateurParle = function () {
    var p = document.createElement("div");
    p.className = "parle";
    p.setAttribute("role", "status");
    p.innerHTML = '<span class="onde" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></span>' +
      "<span>" + (langue === "wo" ? "Deglou mungi wax…" : "L'assistant parle…") + "</span>";
    this.o.conteneur.appendChild(p);
    this.defiler();
    return p;
  };

  // L'assistant répond par un message vocal, lu automatiquement.
  Conversation.prototype.tourIa = async function (etape, jeton) {
    var ind = this.indicateurParle();
    await this.attendre(700, jeton);
    ind.remove();
    var b = bulleVocale(etape, this.o.auteurIa || "Deglou");
    this.o.conteneur.appendChild(b);
    this.defiler();
    await b.lire();
    this.verifier(jeton);
  };

  // Pa Modou appuie sur le micro et enregistre un message vocal ; on entend sa voix
  // pendant l'enregistrement, puis le message part dans la conversation.
  Conversation.prototype.tourPatient = async function (etape, jeton) {
    var self = this;
    var micro = this.o.micro;
    var label = this.o.microLabel;
    if (micro) {
      await new Promise(function (resolve) {
        var minuteur = setTimeout(fin, 2600); // en démonstration, avance seul
        function fin() {
          clearTimeout(minuteur);
          micro.removeEventListener("click", fin);
          resolve();
        }
        micro.addEventListener("click", fin);
      });
      this.verifier(jeton);
      micro.classList.add("ecoute");
    }
    var debut = Date.now();
    var chrono = setInterval(function () {
      if (label) label.textContent = (langue === "wo" ? "Mangi dégg… " : "Enregistrement… ") +
        formaterDuree((Date.now() - debut) / 1000);
    }, 250);
    try {
      await jouer(etape.audio);
    } finally {
      clearInterval(chrono);
      if (micro) micro.classList.remove("ecoute");
      if (label) label.textContent = langue === "wo" ? "Bësal ngir wax" : "Appuyez pour parler";
    }
    this.verifier(jeton);
    var b = bulleVocale(etape, this.o.auteurPatient || "Vous");
    b.duree((Date.now() - debut) / 1000);
    b.progression(0);
    b.classList.add("envoye");
    self.o.conteneur.appendChild(b);
    self.defiler();
    await this.attendre(500, jeton);
  };

  Conversation.prototype.demarrer = async function () {
    var jeton = ++this.jeton;
    arreterAudio();
    this.o.conteneur.innerHTML = "";
    if (this.o.avant) this.o.avant();
    try {
      await this.attendre(500, jeton);
      for (var i = 0; i < this.script.length; i++) {
        var etape = this.script[i];
        if (etape.qui === "ia") await this.tourIa(etape, jeton);
        else await this.tourPatient(etape, jeton);
        await this.attendre(350, jeton);
      }
      if (this.o.fin) this.o.fin(langue);
    } catch (e) {
      /* conversation relancée ou interrompue */
    }
  };

  window.DeglouConversation = Conversation;

  /* ---------- Graphiques SVG simples ---------- */
  function couleurHumeur(v) {
    if (v <= 2) return "#b3261e";
    if (v < 3.5) return "#c98a1a";
    return "#2f6b4f";
  }

  window.deglouSparkline = function (valeurs, largeur, hauteur) {
    largeur = largeur || 130; hauteur = hauteur || 40;
    var pad = 5;
    var pas = (largeur - pad * 2) / (valeurs.length - 1);
    var y = function (v) { return hauteur - pad - ((v - 1) / 4) * (hauteur - pad * 2); };
    var pts = valeurs.map(function (v, i) { return [pad + i * pas, y(v)]; });
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
    var der = valeurs[valeurs.length - 1];
    var dernier = pts[pts.length - 1];
    return '<svg class="sparkline" viewBox="0 0 ' + largeur + " " + hauteur + '" role="img" aria-label="Humeur sur 7 jours : ' + valeurs.join(", ") + ' sur 5">' +
      '<line x1="' + pad + '" x2="' + (largeur - pad) + '" y1="' + y(3) + '" y2="' + y(3) + '" stroke="#e3e8e5" stroke-dasharray="3 3"/>' +
      '<path d="' + d + '" fill="none" stroke="#5b655f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + dernier[0] + '" cy="' + dernier[1] + '" r="4.5" fill="' + couleurHumeur(der) + '" stroke="#fff" stroke-width="1.5"/>' +
      "</svg>";
  };

  window.deglouGrapheHumeur = function (valeurs, jours) {
    var L = 560, H = 220, g = 44, d = 16, h = 18, b = 34;
    var largeurUtile = L - g - d;
    var pas = largeurUtile / (valeurs.length - 1);
    var y = function (v) { return h + (1 - (v - 1) / 4) * (H - h - b); };
    var x = function (i) { return g + i * pas; };
    var lignes = "";
    var libelles = { 1: "Très mal", 3: "Moyen", 5: "Très bien" };
    for (var n = 1; n <= 5; n++) {
      lignes += '<line x1="' + g + '" x2="' + (L - d) + '" y1="' + y(n) + '" y2="' + y(n) + '" stroke="#eef1ef"/>';
      if (libelles[n]) lignes += '<text x="' + (g - 8) + '" y="' + (y(n) + 4) + '" text-anchor="end" font-size="11" fill="#5b655f">' + n + "</text>";
    }
    var aire = "M" + x(0) + " " + y(valeurs[0]);
    var trace = aire;
    valeurs.forEach(function (v, i) { if (i) { trace += " L" + x(i) + " " + y(v); } });
    aire = trace + " L" + x(valeurs.length - 1) + " " + (H - b) + " L" + x(0) + " " + (H - b) + " Z";
    var points = valeurs.map(function (v, i) {
      return '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="6" fill="' + couleurHumeur(v) + '" stroke="#fff" stroke-width="2"><title>' + jours[i] + " : " + v + "/5</title></circle>" +
        '<text x="' + x(i) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="#5b655f">' + jours[i] + "</text>";
    }).join("");
    return '<svg class="graphe-humeur" viewBox="0 0 ' + L + " " + H + '" role="img" aria-label="Humeur déclarée sur 7 jours : ' + valeurs.join(", ") + ' sur 5">' +
      lignes +
      '<path d="' + aire + '" fill="#2f6b4f" opacity=".08"/>' +
      '<path d="' + trace + '" fill="none" stroke="#2f6b4f" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      points + "</svg>";
  };

  /* ---------- Démarrage ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    construireEntete();
    construirePied();
    construirePresentation();
    remplirIcones();
    brancherLangue();
    document.dispatchEvent(new CustomEvent("deglou:pret"));
  });

  window.deglouRemplirIcones = remplirIcones;
})();
