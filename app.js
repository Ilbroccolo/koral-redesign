/* ==========================================================================
   KORAL — Interactive Logic (Detailed Case Study Popups, IVA Toggle, Configurator)
   ========================================================================== */

const PROJECTS = [
  {
    id: "londi",
    cat: "foto-sito",
    cfgParam: "sito",
    tag: "Foto · Video · Sito live",
    title: "Londi Arredamenti",
    loc: "Fauglia (PI) · Arredamento & Showroom",
    img: "assets/proj-londi.jpg",
    liveUrl: "https://londiarredamenti.it",
    liveDomain: "londiarredamenti.it",
    kpis: [
      ["14 giorni", "Consegna completa"],
      ["45 foto", "Showroom, arredi e team"],
      ["1 video + 3 reel", "Formati 16:9 e 9:16"],
      ["Sito Live", "Prenotazione visita"],
    ],
    brief: "Londi Arredamenti aveva uno showroom curatissimo a Valtriano di Fauglia, ma un sito web lento e fotografie scure che non trasmettevano la qualità reale dei materiali. Ci hanno chiesto di rifare tutta l'immagine visiva (ambienti + ritratti del team) e costruire un sito rapido pensato per portare richieste di appuntamento in negozio.",
    steps: [
      ["01 · Sopralluogo & Direzione", "Abbiamo mappato gli ambienti dello showroom con la luce migliore del mattino e definito la scaletta degli scatti e del percorso utente sul sito."],
      ["02 · Shooting & Sviluppo", "Mezza giornata di riprese foto/video in sede con Ilaria e Manuel, mentre Federico ha sviluppato il sito con dati strutturati SEO/AI e pannello Kontent."],
      ["03 · Consegna & Lancio", "Consegna di tutte le foto già tagliate per web e social, messa online del sito veloce da mobile e formazione di 20 minuti per aggiornare i contenuti in autonomia."],
    ],
    deliverables: [
      "Sito istituzionale veloce con form prenotazione visita",
      "45 fotografie ad alta risoluzione (showroom, dettagli, team)",
      "Video presentazione showroom 60s + 3 reel verticali",
    ],
    gallery: [
      ["assets/proj-londi.jpg", "01 · Showroom principale — luce naturale"],
      ["assets/hero-studio.jpg", "02 · Consulenza e ritratti del team"],
      ["assets/proj-hotel.jpg", "03 · Dettagli materiali e finiture"],
    ],
    quote: "«Finalmente il sito rispecchia davvero quello che trovano i clienti quando entrano in showroom. Tutto fatto in due settimane senza farci perdere giornate dietro a 4 fornitori diversi.» — Team Londi Arredamenti",
  },
  {
    id: "hotel",
    cat: "foto-sito",
    cfgParam: "sito",
    tag: "Foto · Sito live",
    title: "Hotel Massimo",
    loc: "Livorno · Ospitalità & Turismo",
    img: "assets/proj-hotel.jpg",
    liveUrl: "https://koral.li/progetti/hotel-massimo/",
    liveDomain: "hotelmassimo.it",
    kpis: [
      ["12 giorni", "Consegna completa"],
      ["38 foto", "Camere, terrazza e mare"],
      ["Mobile-First", "Prenotazione diretta"],
      ["SEO Locale", "Dati strutturati AI"],
    ],
    brief: "L'hotel dipendeva troppo dalle commissioni dei portali esterni (Booking/Expedia). L'obiettivo era rinnovare le foto di camere, colazione e terrazza al tramonto e lanciare un sito immediato da smartphone per aumentare le richieste dirette.",
    steps: [
      ["01 · Pianificazione luce", "Shooting diviso tra mattina (camere e colazione) e golden hour (terrazza sul mare) per valorizzare la vista reale senza filtri artificiali."],
      ["02 · Architettura sito", "Struttura essenziale in 5 pagine chiare: camere, servizi, posizione, prezzi trasparenti e pulsante diretto WhatsApp / disponibilità."],
      ["03 · Velocità & Google", "Ottimizzazione immagini WebP, tempi di caricamento sotto 1 secondo e schema Hotel per farsi trovare su Google e nelle risposte AI."],
    ],
    deliverables: [
      "38 fotografie ambienti, camere e vista mare",
      "Nuovo sito mobile-first per prenotazioni dirette",
      "Schede camera ottimizzate per Google e AI",
    ],
    gallery: [
      ["assets/proj-hotel.jpg", "01 · Terrazza vista mare al tramonto"],
      ["assets/proj-londi.jpg", "02 · Interni camere e luce naturale"],
      ["assets/hero-studio.jpg", "03 · Accoglienza e staff"],
    ],
    quote: "«I clienti ci dicono spesso che ci hanno scelto proprio dalle foto della terrazza sul sito. Semplice, veloce e gestibile da noi.» — Direzione Hotel Massimo",
  },
  {
    id: "calamai",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Video · Foto prodotto",
    title: "Orologi Calamai",
    loc: "Toscana · Orologeria Artigianale",
    img: "assets/proj-watch.jpg",
    liveUrl: null,
    liveDomain: null,
    kpis: [
      ["8 giorni", "Consegna completa"],
      ["30 foto macro", "Still-life e indossato"],
      ["1 video 1:20", "Storytelling prodotto"],
      ["3 Reel 9:16", "Pronti per ADV & IG"],
    ],
    brief: "Raccontare la cura meccanica e i materiali dei cronografi da aviazione realizzati in Toscana. Serviva un video breve emozionale e un set macro ad altissima definizione per schede e-commerce e campagne sponsorizzate.",
    steps: [
      ["01 · Lighting & Set", "Allestimento set in studio su pietra ardesia con luce direzionale morbida per esaltare acciaio spazzolato, vetro zaffiro e cinturino in pelle."],
      ["02 · Riprese Macro & Foto", "Sessione dedicata con ottiche macro e slider motorizzato per catturare il movimento delle lancette e i dettagli del quadrante."],
      ["03 · Post-produzione & Tagli", "Ritocco certosino anti-riflesso su 30 scatti + montaggio video con sound design meccanico e 3 tagli verticali pronti per i social."],
    ],
    deliverables: [
      "Video storytelling 1:20 + sound design dedicato",
      "30 scatti macro still-life ad alta risoluzione",
      "3 tagli verticali 9:16 pronti per Instagram e Meta ADV",
    ],
    gallery: [
      ["assets/proj-watch.jpg", "01 · Macro quadrante su pietra ardesia"],
      ["assets/proj-londi.jpg", "02 · Ambientazione lifestyle"],
      ["assets/hero-studio.jpg", "03 · Dietro le quinte in studio"],
    ],
    quote: "«Fotografare l'acciaio e il vetro senza riflessi fastidiosi è difficilissimo: il risultato è da catalogo svizzero.» — Orologi Calamai",
  },
  {
    id: "sottotono",
    cat: "foto",
    cfgParam: "foto",
    tag: "Fotografia",
    title: "Agriturismo Sottotono",
    loc: "Colline Pisane · Ospitalità & Ristorazione",
    img: "assets/proj-hotel.jpg",
    liveUrl: null,
    liveDomain: null,
    kpis: [
      ["7 giorni", "Consegna completa"],
      ["55 foto", "Camere, cucina e colline"],
      ["4 ore", "Shooting in location"],
      ["Multi-formato", "Sito, Booking e Social"],
    ],
    brief: "Rinnovare completamente l'archivio fotografico prima della stagione estiva: servivano scatti caldi e autentici di camere, piatti della cucina toscana e panorami sulle colline pisane, eliminando le vecchie foto amatoriali.",
    steps: [
      ["01 · Scaletta ambienti & piatti", "Organizzazione della mezza giornata per riprendere interni, esterni e piatti appena usciti dalla cucina."],
      ["02 · Shooting naturale", "Luce naturale valorizzata in ogni stanza per trasmettere quiete e autenticità senza saturazioni finte."],
      ["03 · Consegna pronta all'uso", "55 file esportati sia in alta risoluzione per stampa/sito sia nei tagli corretti per Booking e Instagram."],
    ],
    deliverables: [
      "55 fotografie finite e post-prodotte",
      "Cartella dedicata con tagli pronti per sito e social",
      "Consegna in 7 giorni lavorativi",
    ],
    gallery: [
      ["assets/proj-hotel.jpg", "01 · Esterni e luce del tramonto"],
      ["assets/proj-londi.jpg", "02 · Dettagli camere e materiali"],
      ["assets/hero-studio.jpg", "03 · Atmosfera e accoglienza"],
    ],
    quote: "«In una sola mattina ci hanno rifatto l'immagine di tutta la stagione. Foto vere, zero pose forzate.» — Agriturismo Sottotono",
  },
  {
    id: "mura85",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Video · Foto ambienti",
    title: "Le Mura 85",
    loc: "Livorno · Spazi & Eventi",
    img: "assets/proj-londi.jpg",
    liveUrl: null,
    liveDomain: null,
    kpis: [
      ["9 giorni", "Consegna completa"],
      ["25 foto", "Spazi e ritratti"],
      ["Video Intervista", "Presentazione autentica"],
      ["Color Uniforme", "Coerenza foto + video"],
    ],
    brief: "Raccontare l'atmosfera reale degli spazi di Le Mura 85 e le persone che lo animano, creando un kit visivo coerente tra video di presentazione e fotografie per sito e social.",
    steps: [
      ["01 · Micro-intervista guidata", "Abbiamo preparato 5 domande semplici per far parlare il titolare in modo naturale, senza copioni recitati."],
      ["02 · Riprese integrate", "Foto e video girati nello stesso giorno con la stessa palette luci per avere un'identità uniforme."],
      ["03 · Montaggio & Consegna", "Video principale + estratti brevi sottotitolati e 25 scatti pronti per sito e Google Business Profile."],
    ],
    deliverables: [
      "Video presentazione spazi + formato intervista",
      "25 fotografie ambienti e ritratti naturali",
      "Sottotitoli pronti per fruizione mobile senza audio",
    ],
    gallery: [
      ["assets/proj-londi.jpg", "01 · Spazi interni e architettura"],
      ["assets/hero-studio.jpg", "02 · Intervista e team al lavoro"],
      ["assets/proj-hotel.jpg", "03 · Dettagli luce e atmosfera"],
    ],
    quote: "«Temevo di bloccarmi davanti alla telecamera, invece è sembrata una chiacchierata tra amici.» — Le Mura 85",
  },
  {
    id: "versilia",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Video · Foto azione",
    title: "Versilia Watersport",
    loc: "Versilia · Sport & Turismo",
    img: "assets/proj-watch.jpg",
    liveUrl: null,
    liveDomain: null,
    kpis: [
      ["7 giorni", "Consegna pre-stagione"],
      ["6 Reel 9:16", "Montaggio dinamico"],
      ["40 foto azione", "In acqua e in spiaggia"],
      ["Pronti ADV", "Instagram & TikTok"],
    ],
    brief: "Realizzare contenuti ad alta energia in mare per il lancio dei corsi estivi: reel dinamici che fermino lo scroll sui social e fotografie nitide per la pagina prenotazioni.",
    steps: [
      ["01 · Pianificazione meteo & vento", "Scelta della finestra ideale di vento e luce per massimizzare l'azione in mare."],
      ["02 · Riprese dinamiche", "Riprese ad alto frame rate per slow-motion puliti + scatti d'azione e sorrisi degli istruttori."],
      ["03 · Editing ritmato", "6 reel brevi (15–30s) con tagli veloci e musica energica pronti per le campagne estive."],
    ],
    deliverables: [
      "6 reel verticali montati con sound design",
      "40 fotografie d'azione e ritratti istruttori",
      "Consegna lampo in 7 giorni",
    ],
    gallery: [
      ["assets/proj-watch.jpg", "01 · Dettaglio attrezzatura e azione"],
      ["assets/proj-hotel.jpg", "02 · Costa tirrenica al tramonto"],
      ["assets/hero-studio.jpg", "03 · Team e briefing"],
    ],
    quote: "«I reel hanno fatto il triplo delle visualizzazioni solite e riempito i turni di luglio.» — Versilia Watersport",
  },
];

let ivaInclusa = true;
let currentProjectIndex = 0;

function formatEuro(netAmount) {
  const val = ivaInclusa ? Math.round(netAmount * 1.22) : netAmount;
  return "€" + val.toLocaleString("it-IT");
}

function updateAllPrices() {
  document.querySelectorAll("[data-net]").forEach(el => {
    const net = parseFloat(el.dataset.net);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const showLabel = el.dataset.ivaLabel === "true";
    const lbl = showLabel ? (ivaInclusa ? " IVA incl." : " + IVA") : "";
    el.textContent = `${prefix}${formatEuro(net)}${suffix}${lbl}`;
  });
  document.querySelectorAll(".seg-iva-incl").forEach(b => b.classList.toggle("active", ivaInclusa));
  document.querySelectorAll(".seg-iva-escl").forEach(b => b.classList.toggle("active", !ivaInclusa));
  if (typeof recalcConfigurator === "function") recalcConfigurator();
}

function setIva(incl) {
  ivaInclusa = incl;
  updateAllPrices();
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
  localStorage.setItem("koral_theme", isDark ? "light" : "dark");
  document.querySelectorAll(".theme-btn").forEach(b => b.textContent = isDark ? "☾" : "☀");
}

function toggleMobileMenu() {
  const d = document.getElementById("mobileDrawer");
  if (d) d.classList.toggle("open");
}

function switchPmTab(tabName) {
  document.querySelectorAll(".pm-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
  document.querySelectorAll(".pm-panel").forEach(p => p.classList.toggle("active", p.dataset.panel === tabName));
}

function openProjectPopup(index) {
  currentProjectIndex = (index + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[currentProjectIndex];
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  document.getElementById("pmTag").textContent = `CASO STUDIO 0${currentProjectIndex + 1} / 0${PROJECTS.length} · ${p.tag.toUpperCase()}`;
  document.getElementById("pmTitle").textContent = p.title;
  document.getElementById("pmLoc").textContent = p.loc;
  document.getElementById("pmBrief").textContent = p.brief;
  document.getElementById("pmQuote").textContent = p.quote;

  const liveBtn = document.getElementById("pmLiveBtn");
  if (p.liveUrl) {
    liveBtn.style.display = "inline-flex";
    liveBtn.href = p.liveUrl;
  } else {
    liveBtn.style.display = "none";
  }

  document.getElementById("pmCfgBtn").href = `configura.html?servizio=${p.cfgParam}`;

  // KPIs
  document.getElementById("pmKpis").innerHTML = p.kpis
    .map(([val, lbl]) => `<div class="pm-kpi"><strong>${val}</strong><span>${lbl}</span></div>`)
    .join("");

  // 3-Step Process
  document.getElementById("pmSteps").innerHTML = p.steps
    .map(([title, desc]) => `<div class="pm-step"><span class="pm-step-num">${title.split("·")[0]}</span><h4>${title.split("·")[1] || title}</h4><p>${desc}</p></div>`)
    .join("");

  // Deliverables
  document.getElementById("pmDeliv").innerHTML = p.deliverables
    .map(d => `<li style="padding:10px 12px;border-radius:10px;background:var(--bg-warm);border:1px solid var(--border-subtle);font-size:12.5px;">✓ ${d}</li>`)
    .join("");

  // Gallery Tab
  document.getElementById("pmGallery").innerHTML = p.gallery
    .map(([src, cap]) => `<div class="pm-gal-card"><img src="${src}" alt="${cap}" /><span>${cap}</span></div>`)
    .join("");

  // Preview Tab (Site Browser vs Video Player)
  const previewWrap = document.getElementById("pmPreviewWrap");
  if (p.liveUrl) {
    previewWrap.innerHTML = `
      <div class="pm-browser">
        <div class="pm-browser-bar">
          <span>● ● ● &nbsp; https://${p.liveDomain}</span>
          <a href="${p.liveUrl}" target="_blank" style="color:var(--brand-coral);font-weight:600;">Apri sito in nuova scheda ↗</a>
        </div>
        <img src="${p.img}" alt="Anteprima sito ${p.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;" />
      </div>`;
  } else {
    previewWrap.innerHTML = `
      <div style="border-radius:14px;overflow:hidden;background:#0D0D0F;color:#fff;position:relative;">
        <img src="${p.img}" alt="Anteprima video ${p.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;opacity:.55;" />
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center;">
          <a class="btn btn-coral" href="configura.html?servizio=${p.cfgParam}">▶ Richiedi showreel completo su WhatsApp</a>
          <span style="font-size:12px;color:#D4D4D8;">Include tagli orizzontali 16:9 per sito web e verticali 9:16 per Instagram/LinkedIn</span>
        </div>
      </div>`;
  }

  const prev = PROJECTS[(currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(currentProjectIndex + 1) % PROJECTS.length];
  document.getElementById("pmPrev").textContent = `← ${prev.title}`;
  document.getElementById("pmNext").textContent = `${next.title} →`;

  switchPmTab("overview");
  modal.classList.add("open");
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
}

function openWaModal() {
  const m = document.getElementById("waModal");
  if (m) m.classList.add("open");
}

function filterProjects(cat, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".proj-card[data-cat]").forEach(card => {
    card.style.display = (cat === "all" || card.dataset.cat === cat) ? "flex" : "none";
  });
}

// Configurator (Zero Math Bugs)
const cfgState = { foto: 390, video: 350, sito: 2490, rottama: true, trasferta: 0 };

function selectCfg(group, netVal, btn) {
  cfgState[group] = netVal;
  btn.closest(".cfg-options").querySelectorAll(".cfg-opt").forEach(o => o.classList.remove("selected"));
  btn.classList.add("selected");
  recalcConfigurator();
}

function toggleRottama(btn) {
  cfgState.rottama = !cfgState.rottama;
  btn.classList.toggle("selected", cfgState.rottama);
  recalcConfigurator();
}

function recalcConfigurator() {
  const sumBox = document.getElementById("cfgLines");
  if (!sumBox) return;
  const line = (net) => ivaInclusa ? Math.round(net * 1.22) : net;
  const items = [];
  if (cfgState.foto > 0) items.push({ name: "Fotografia", val: line(cfgState.foto) });
  if (cfgState.video > 0) items.push({ name: "Video & Reel", val: line(cfgState.video) });
  if (cfgState.sito > 0) items.push({ name: cfgState.sito > 3000 ? "E-commerce Kommerce" : "Sito Web Completo", val: line(cfgState.sito) });
  if (cfgState.trasferta > 0) items.push({ name: "Trasferta fuori raggio 1h", val: line(cfgState.trasferta) });

  const subtotal = items.reduce((acc, x) => acc + x.val, 0);
  const activeServices = (cfgState.foto > 0 ? 1 : 0) + (cfgState.video > 0 ? 1 : 0) + (cfgState.sito > 0 ? 1 : 0);
  const comboBase = (cfgState.foto > 0 ? line(cfgState.foto) : 0) + (cfgState.video > 0 ? line(cfgState.video) : 0);
  const comboDisc = activeServices >= 2 ? Math.round(comboBase * 0.10) : 0;
  const rottamaDisc = (cfgState.sito > 0 && cfgState.rottama) ? line(200) : 0;
  const total = Math.max(0, subtotal - comboDisc - rottamaDisc);

  let html = items.length
    ? items.map(i => `<div class="cfg-line"><span>${i.name}</span><strong>€${i.val.toLocaleString("it-IT")}</strong></div>`).join("")
    : `<div class="cfg-line"><span>Seleziona almeno un servizio</span><strong>€0</strong></div>`;
  if (comboDisc > 0) html += `<div class="cfg-line discount"><span>Sconto Combo (−10%)</span><span>−€${comboDisc.toLocaleString("it-IT")}</span></div>`;
  if (rottamaDisc > 0) html += `<div class="cfg-line discount"><span>Sconto Rottamazione sito</span><span>−€${rottamaDisc.toLocaleString("it-IT")}</span></div>`;
  if (cfgState.trasferta === 0) html += `<div class="cfg-line"><span>Trasferta (&lt; 1h da Livorno)</span><span>Inclusa</span></div>`;

  sumBox.innerHTML = html;
  document.getElementById("cfgTotalLabel").textContent = ivaInclusa ? "Totale finale (IVA inclusa)" : "Totale finale (+ IVA)";
  document.getElementById("cfgTotalVal").textContent = "€" + total.toLocaleString("it-IT");

  const waLink = document.getElementById("cfgWaSend");
  if (waLink) {
    const msg = encodeURIComponent(`Ciao Koral! Ho configurato questo preventivo (${ivaInclusa ? "IVA inclusa" : "+ IVA"}): ${items.map(i => i.name).join(" + ")} — Totale stimato €${total.toLocaleString("it-IT")}.`);
    waLink.href = `https://wa.me/393519790746?text=${msg}`;
  }
}

function mountSharedModals() {
  const wrap = document.createElement("div");
  wrap.innerHTML = `
  <div id="waModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Scegli con chi parlare su WhatsApp">
    <div class="modal-box sm">
      <div class="modal-top">
        <div>
          <span class="eyebrow" style="margin-bottom:4px;">WHATSAPP DIRETTO</span>
          <h3 style="font-size:22px;">Di cosa hai bisogno oggi?</h3>
        </div>
        <button class="modal-close" onclick="closeModals()" aria-label="Chiudi">×</button>
      </div>
      <div class="grid-2">
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:10px;">
          <span class="price-label">Parla con Ilaria</span>
          <h3>Foto, video e immagine</h3>
          <p class="price-desc">Shooting, ritratti, ambienti, piatti o video per sito e social.</p>
          <a class="btn btn-coral btn-full" href="https://wa.me/393772258608?text=Ciao%20Ilaria%20di%20Koral%2C%20vorrei%20info%20su%20foto%20e%20video" target="_blank">Scrivi a Ilaria →</a>
        </div>
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:10px;">
          <span class="price-label" style="color:var(--brand-blue);">Parla con Federico</span>
          <h3>Siti web, shop e preventivi</h3>
          <p class="price-desc">Nuovo sito, e-commerce, rottamazione vecchio sito o SEO/AI.</p>
          <a class="btn btn-dark btn-full" href="https://wa.me/393519790746?text=Ciao%20Federico%20di%20Koral%2C%20vorrei%20info%20su%20un%20sito%20o%20preventivo" target="_blank">Scrivi a Federico →</a>
        </div>
      </div>
      <a href="call-conoscitiva.html" style="display:flex;justify-content:space-between;align-items:center;padding:13px 16px;border-radius:10px;background:var(--bg-warm);border:1px solid var(--border-subtle);font-size:12.5px;font-weight:500;">
        <span>Ti servono entrambi o preferisci una call di 15 min?</span>
        <strong style="color:var(--brand-coral);">Prenota call →</strong>
      </a>
    </div>
  </div>

  <div id="projectModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Dettaglio caso studio">
    <div class="modal-box">
      <div class="modal-top">
        <div>
          <span id="pmTag" class="eyebrow" style="margin-bottom:4px;">CASO STUDIO</span>
          <h3 id="pmTitle" style="font-size:26px;">Progetto</h3>
          <p id="pmLoc" style="font-size:13px;color:var(--text-muted);"></p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <a id="pmLiveBtn" class="btn btn-coral" href="#" target="_blank">Visita il sito live ↗</a>
          <button class="modal-close" onclick="closeModals()" aria-label="Chiudi">×</button>
        </div>
      </div>

      <div id="pmKpis" class="pm-kpis"></div>

      <div class="pm-tabs" role="tablist">
        <button class="pm-tab active" data-tab="overview" onclick="switchPmTab('overview')">Panoramica &amp; Processo</button>
        <button class="pm-tab" data-tab="gallery" onclick="switchPmTab('gallery')">Galleria Foto (3)</button>
        <button class="pm-tab" data-tab="preview" onclick="switchPmTab('preview')">Anteprima Sito / Video</button>
      </div>

      <div class="pm-panel active" data-panel="overview">
        <div class="modal-brief">
          <span class="eyebrow" style="margin-bottom:4px;">01 · LA SFIDA — COSA CI È STATO RICHIESTO</span>
          <p id="pmBrief" style="font-size:13.5px;color:var(--text-secondary);line-height:1.65;"></p>
        </div>
        <div>
          <span class="eyebrow">02 · COME ABBIAMO LAVORATO</span>
          <div id="pmSteps" class="pm-steps"></div>
        </div>
        <div>
          <span class="eyebrow">03 · DELIVERABLE CONSEGNATI</span>
          <ul id="pmDeliv" style="list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;"></ul>
        </div>
        <div id="pmQuote" class="pm-quote"></div>
      </div>

      <div class="pm-panel" data-panel="gallery">
        <div id="pmGallery" class="pm-gallery"></div>
      </div>

      <div class="pm-panel" data-panel="preview">
        <div id="pmPreviewWrap"></div>
      </div>

      <div class="modal-foot">
        <button id="pmPrev" class="btn btn-outline" onclick="openProjectPopup(currentProjectIndex - 1)">← Precedente</button>
        <a id="pmCfgBtn" class="btn btn-coral" href="configura.html">✦ Voglio un progetto simile</a>
        <button id="pmNext" class="btn btn-outline" onclick="openProjectPopup(currentProjectIndex + 1)">Successivo →</button>
      </div>
    </div>
  </div>`;
  document.body.appendChild(wrap);

  document.querySelectorAll(".modal-backdrop").forEach(m => {
    m.addEventListener("click", (e) => { if (e.target === m) closeModals(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("koral_theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  mountSharedModals();

  document.querySelectorAll(".faq-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  const params = new URLSearchParams(window.location.search);
  const srv = params.get("servizio");
  if (srv && document.getElementById("cfgLines")) {
    if (srv === "foto") { cfgState.foto = 390; cfgState.video = 0; cfgState.sito = 0; }
    if (srv === "video") { cfgState.foto = 0; cfgState.video = 350; cfgState.sito = 0; }
    if (srv === "sito") { cfgState.foto = 0; cfgState.video = 0; cfgState.sito = 2490; }
    if (srv === "shop") { cfgState.foto = 0; cfgState.video = 0; cfgState.sito = 4990; }
  }

  updateAllPrices();

  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
});
