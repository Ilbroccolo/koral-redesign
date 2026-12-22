/* ==========================================================================
   KORAL — Interactive Logic (Real Portfolio Photos, Case Studies, IVA, Configurator)
   ========================================================================== */

const PROJECTS = [
  {
    id: "londi",
    cat: "foto-sito",
    cfgParam: "sito",
    tag: "Foto · Video · Sito live",
    title: "Londi Arredamenti",
    loc: "Fauglia (PI) · Arredamento & Showroom",
    img: "assets/projects/londi_2.webp",
    liveUrl: "https://www.londiarreda.com/",
    liveDomain: "londiarreda.com",
    kpis: [
      ["14 giorni", "Consegna completa"],
      ["45 foto", "Showroom, arredi e team"],
      ["1 video + 3 reel", "Formati 16:9 e 9:16"],
      ["Sito Live", "Prenotazione visita"],
    ],
    brief: "Londi Arredamenti aveva uno showroom curatissimo a Valtriano di Fauglia, ma un sito web lento e fotografie scure che non trasmettevano la qualità reale dei materiali. Ci hanno chiesto di rifare tutta l'immagine visiva (ambienti + ritratti del team) e costruire un sito rapido pensato per portare richieste di appuntamento in negozio.",
    steps: [
      ["01 · Sopralluogo & Direzione", "Mappatura degli ambienti dello showroom con la luce migliore del mattino e scaletta degli scatti e del percorso utente sul sito."],
      ["02 · Shooting & Sviluppo", "Mezza giornata di riprese foto/video in sede con Ilaria e Manuel, mentre Federico ha sviluppato il sito con dati strutturati SEO/AI e pannello Kontent."],
      ["03 · Consegna & Lancio", "Consegna di tutte le foto già tagliate per web e social, messa online del sito veloce da mobile e formazione per aggiornare i contenuti in autonomia."],
    ],
    deliverables: [
      "Sito istituzionale veloce con prenotazione visita",
      "45 fotografie showroom, materiali e team",
      "Video presentazione showroom 60s + 3 reel social",
    ],
    gallery: [
      ["assets/projects/londi_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/londi_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/londi_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/londi_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/londi_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/londi_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "hotel",
    cat: "foto-sito",
    cfgParam: "sito",
    tag: "Foto · Sito live",
    title: "Hotel Massimo",
    loc: "Costa Toscana · Ospitalità & Turismo",
    img: "assets/projects/hotel_2.webp",
    liveUrl: "https://hotel-massimo.com/?lang=it",
    liveDomain: "hotel-massimo.com",
    kpis: [
      ["12 giorni", "Consegna completa"],
      ["38 foto", "Camere, spazi e accoglienza"],
      ["Mobile-First", "Prenotazione diretta"],
      ["SEO Locale", "Dati strutturati AI"],
    ],
    brief: "Ridurre la dipendenza dalle commissioni dei portali esterni rinnovando completamente le fotografie di camere e spazi comuni e lanciando un sito rapido da smartphone pensato per le richieste dirette.",
    steps: [
      ["01 · Pianificazione luce", "Shooting diviso nei momenti di luce migliore per valorizzare camere, colazione e spazi comuni senza filtri artificiali."],
      ["02 · Architettura sito", "Struttura essenziale e chiara: camere, servizi, posizione e contatto diretto rapido da iPhone e desktop."],
      ["03 · Velocità & Google", "Immagini ottimizzate WebP, caricamento istantaneo e dati strutturati per Google e risposte AI."],
    ],
    deliverables: [
      "38 fotografie ambienti e camere",
      "Nuovo sito mobile-first per prenotazioni dirette",
      "Ottimizzazione velocità e dati strutturati SEO/AI",
    ],
    gallery: [
      ["assets/projects/hotel_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/hotel_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/hotel_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/hotel_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/hotel_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/hotel_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "calamai",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Foto prodotto · Sito live",
    title: "Orologi Calamai",
    loc: "Toscana · Orologeria Artigianale",
    img: "assets/projects/calamai_2.webp",
    liveUrl: "https://orologicalamai.com",
    liveDomain: "orologicalamai.com",
    kpis: [
      ["8 giorni", "Consegna completa"],
      ["30 foto macro", "Still-life e dettagli"],
      ["High-Res", "Pronte per e-commerce"],
      ["Catalogo", "Zero riflessi su vetro"],
    ],
    brief: "Valorizzare la cura meccanica e i materiali dei cronografi artigianali con un set fotografico still-life macro ad altissima definizione, pronto per le schede prodotto dell'e-commerce e le campagne social.",
    steps: [
      ["01 · Lighting & Set", "Allestimento in studio con luce direzionale controllata per esaltare acciaio, quadrante e cinturino senza riflessi fastidiosi."],
      ["02 · Scatti Macro", "Sessione dedicata con ottiche macro per catturare ogni incisione e dettaglio meccanico."],
      ["03 · Post-produzione", "Ritocco di precisione su 30 scatti ed esportazione nei tagli pronti per shop online e ADV."],
    ],
    deliverables: [
      "30 scatti macro still-life ad alta risoluzione",
      "Tagli pronti per schede prodotto e-commerce",
      "Coerenza cromatica su tutta la collezione",
    ],
    gallery: [
      ["assets/projects/calamai_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/calamai_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/calamai_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/calamai_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/calamai_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/calamai_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "sottotono",
    cat: "foto",
    cfgParam: "foto",
    tag: "Fotografia · Sito live",
    title: "Agriturismo Sottotono",
    loc: "Toscana · Ospitalità & Natura",
    img: "assets/projects/sottotono_2.webp",
    liveUrl: "https://www.agriturismosottotono.com/",
    liveDomain: "agriturismosottotono.com",
    kpis: [
      ["7 giorni", "Consegna completa"],
      ["55 foto", "Camere, esterni e dettagli"],
      ["4 ore", "Shooting in location"],
      ["Multi-formato", "Sito, Booking e Social"],
    ],
    brief: "Rinnovare completamente l'archivio fotografico prima della stagione estiva: scatti caldi e autentici di camere, atmosfera e natura circostante, eliminando le vecchie foto amatoriali.",
    steps: [
      ["01 · Scaletta location", "Organizzazione della mezza giornata per riprendere interni, dettagli e luce esterna."],
      ["02 · Shooting naturale", "Luce naturale valorizzata in ogni ambiente per trasmettere quiete e autenticità."],
      ["03 · Consegna pronta", "55 file esportati sia in alta risoluzione sia nei tagli corretti per sito, portali e Instagram."],
    ],
    deliverables: [
      "55 fotografie finite e post-prodotte",
      "Tagli già pronti per sito web e social",
      "Consegna in 7 giorni lavorativi",
    ],
    gallery: [
      ["assets/projects/sottotono_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/sottotono_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/sottotono_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/sottotono_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/sottotono_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/sottotono_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "mura85",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Video · Foto spazi",
    title: "Le Mura 85",
    loc: "Livorno · Spazi & Ospitalità",
    img: "assets/projects/mura85_2.webp",
    liveUrl: null,
    liveDomain: null,
    kpis: [
      ["9 giorni", "Consegna completa"],
      ["25 foto", "Spazi e dettagli"],
      ["Video Spazi", "Riprese + montaggio"],
      ["Color Uniforme", "Coerenza foto + video"],
    ],
    brief: "Raccontare l'atmosfera reale degli spazi di Le Mura 85 creando un kit visivo coerente tra video di presentazione e fotografie per sito web, Google Business e social.",
    steps: [
      ["01 · Direzione visiva", "Definizione inquadrature chiave e sequenze video per valorizzare architettura e comfort."],
      ["02 · Riprese integrate", "Foto e video girati nello stesso giorno con la stessa palette luce per un'identità uniforme."],
      ["03 · Montaggio & Consegna", "Video principale + estratti brevi verticali e 25 scatti pronti per pubblicazione immediata."],
    ],
    deliverables: [
      "Video presentazione spazi montato",
      "25 fotografie ambienti e dettagli",
      "Formati 16:9 e 9:16 pronti per social",
    ],
    gallery: [
      ["assets/projects/mura85_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/mura85_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/mura85_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/mura85_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/mura85_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/mura85_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "versilia",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Video · Foto in mare",
    title: "Versilia Watersport",
    loc: "Versilia · Sport & Mare",
    img: "assets/projects/versilia_2.webp",
    liveUrl: "https://www.versiliawatersport.com/",
    liveDomain: "versiliawatersport.com",
    kpis: [
      ["7 giorni", "Consegna pre-stagione"],
      ["6 Reel 9:16", "Montaggio dinamico"],
      ["40 foto azione", "In acqua e in spiaggia"],
      ["Pronti ADV", "Instagram & TikTok"],
    ],
    brief: "Realizzare contenuti ad alta energia in mare per il lancio dei corsi estivi: reel dinamici che fermino lo scroll sui social e fotografie nitide d'azione per il sito.",
    steps: [
      ["01 · Pianificazione meteo", "Scelta della finestra ideale di vento e luce per massimizzare l'azione in acqua."],
      ["02 · Riprese dinamiche", "Riprese ad alto frame rate per slow-motion puliti + scatti d'azione e ritratti istruttori."],
      ["03 · Editing ritmato", "6 reel brevi (15–30s) con tagli veloci pronti per le campagne estive."],
    ],
    deliverables: [
      "6 reel verticali montati con sound design",
      "40 fotografie d'azione e ritratti",
      "Consegna lampo in 7 giorni",
    ],
    gallery: [
      ["assets/projects/versilia_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/versilia_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/versilia_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/versilia_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/versilia_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/versilia_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },,
  {
    id: "nocentini",
    cat: "video-foto",
    cfgParam: "video",
    tag: "Personal Branding · Foto & Video",
    title: "Francesco Nocentini",
    loc: "Toscana · Personal Branding Professionista",
    img: "assets/projects/nocentini_1.webp",
    liveUrl: "https://koral.li/progetti/francesco-nocentini/",
    liveDomain: "koral.li/progetti/francesco-nocentini",
    kpis: [
      ["8 giorni", "Consegna completa"],
      ["35 foto", "Ritratti & backstage"],
      ["Video & Reel", "Personal branding"],
      ["Multi-canale", "LinkedIn, Sito & IG"],
    ],
    brief: "Costruire un'identità visiva personale forte, naturale e autorevole per LinkedIn, sito personale e canali social, unendo ritratti editoriali e video brevi in formato intervista.",
    steps: [
      ["01 · Direzione immagine", "Definizione del tono visivo e degli outfit per risultare autorevoli ma umani e accessibili."],
      ["02 · Shooting Foto + Video", "Sessione integrata con ritratti in luce naturale e riprese video guidate senza copioni rigidi."],
      ["03 · Consegna pronta", "Scatti post-prodotti e video montati già pronti per LinkedIn, sito e presentazioni."],
    ],
    deliverables: [
      "35 ritratti editoriali e ambientati",
      "Video presentazione e clip brevi per LinkedIn/IG",
      "Tagli pronti per profilo, banner e sito web",
    ],
    gallery: [
      ["assets/projects/nocentini_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/nocentini_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/nocentini_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/nocentini_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/nocentini_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/nocentini_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "foglietta",
    cat: "foto",
    cfgParam: "foto",
    tag: "Fotografia Opere d'Arte",
    title: "Gianluca Foglietta",
    loc: "Toscana · Arte & Catalogo",
    img: "assets/projects/foglietta_1.webp",
    liveUrl: "https://koral.li/progetti/gianluca-foglietta/",
    liveDomain: "koral.li/progetti/gianluca-foglietta",
    kpis: [
      ["7 giorni", "Consegna completa"],
      ["Colori Fedeli", "Calibrazione opere"],
      ["Alta Risoluzione", "Stampa & Catalogo"],
      ["Dettagli", "Texture e materia"],
    ],
    brief: "Fotografare opere d'arte con fedeltà cromatica assoluta, senza riflessi né distorsioni prospettiche, per archivio d'artista, cataloghi stampati e galleria online.",
    steps: [
      ["01 · Illuminazione controllata", "Luci polarizzate e bilanciamento cromatico rigoroso per rispettare ogni sfumatura originale."],
      ["02 · Scatti frontali & macro", "Riprese ortogonali di ogni opera più dettagli ravvicinati su pennellate e materia."],
      ["03 · Post-produzione fedele", "Esportazione in alta risoluzione per stampa e versioni ottimizzate per il web."],
    ],
    deliverables: [
      "Archivio fotografico completo ad alta risoluzione",
      "Fedeltà cromatica calibrata per cataloghi e stampa",
      "Versioni leggere pronte per sito e social",
    ],
    gallery: [
      ["assets/projects/foglietta_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/foglietta_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/foglietta_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/foglietta_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/foglietta_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/foglietta_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  },
  {
    id: "zei",
    cat: "foto",
    cfgParam: "foto",
    tag: "Ritratti Professionali",
    title: "Samuele Zei",
    loc: "Toscana · Nutrizionista & Studio",
    img: "assets/projects/zei_1.webp",
    liveUrl: "https://koral.li/progetti/samuele-zei/",
    liveDomain: "koral.li/progetti/samuele-zei",
    kpis: [
      ["7 giorni", "Consegna completa"],
      ["25 foto", "Ritratti e studio"],
      ["2 ore", "Shooting mirato"],
      ["Pronte Web", "Sito, MioDottore, IG"],
    ],
    brief: "Creare ritratti professionali e foto dello studio per un nutrizionista, trasmettendo competenza medica ma anche empatia e accoglienza fin dal primo sguardo online.",
    steps: [
      ["01 · Preparazione studio", "Scelta degli angoli più luminosi dello studio per trasmettere ordine e fiducia."],
      ["02 · Ritratti guidati", "Sessione rilassata e guidata passo passo per eliminare ogni rigidità davanti all'obiettivo."],
      ["03 · Consegna rapida", "25 scatti finiti nei formati giusti per sito, portali medici e social."],
    ],
    deliverables: [
      "25 ritratti professionali e foto dello studio",
      "Tagli pronti per sito, Google e profili social",
      "Consegna in 7 giorni lavorativi",
    ],
    gallery: [
      ["assets/projects/zei_full_1.webp", "01 · Scatto reale del progetto"],
      ["assets/projects/zei_full_2.webp", "02 · Scatto reale del progetto"],
      ["assets/projects/zei_full_3.webp", "03 · Scatto reale del progetto"],
      ["assets/projects/zei_full_4.webp", "04 · Scatto reale del progetto"],
      ["assets/projects/zei_full_5.webp", "05 · Scatto reale del progetto"],
      ["assets/projects/zei_full_6.webp", "06 · Scatto reale del progetto"]
    ],
    quote: "Progetto reale documentato nel portfolio Koral Studio. Nessuna recensione sintetica o non verificata.",
  }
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
  if (typeof recalcConfigurator === "function") syncModuleUI();
  recalcConfigurator();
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

  document.getElementById("pmTag").textContent = `Caso studio 0${currentProjectIndex + 1} / 0${PROJECTS.length} · ${p.tag}`;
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

  document.getElementById("pmKpis").innerHTML = p.kpis
    .map(([val, lbl]) => `<div class="pm-kpi"><strong>${val}</strong><span>${lbl}</span></div>`)
    .join("");

  document.getElementById("pmSteps").innerHTML = p.steps
    .map(([title, desc]) => `<div class="pm-step"><span class="pm-step-num">${title.split("·")[0]}</span><h4>${title.split("·")[1] || title}</h4><p>${desc}</p></div>`)
    .join("");

  document.getElementById("pmDeliv").innerHTML = p.deliverables
    .map(d => `<li style="padding:10px 12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-subtle);font-size:12.5px;">${d}</li>`)
    .join("");

  const galHtml = p.gallery.map(([src, cap]) => `<div class="pm-gal-card" onclick="openLightbox('${src}', '${cap}')" style="cursor:zoom-in;"><img src="${src}" alt="${cap}" loading="lazy" /><span>${cap}</span></div>`).join("");
  const ovHtml = p.gallery.slice(0, 3).map(([src, cap]) => `<div class="pm-gal-card" onclick="openLightbox('${src}', '${cap}')" style="cursor:zoom-in;"><img src="${src}" alt="${cap}" loading="lazy" /><span>${cap}</span></div>`).join("");
  document.getElementById("pmGallery").innerHTML = galHtml;
  const ovGal = document.getElementById("pmOverviewGallery");
  if (ovGal) ovGal.innerHTML = ovHtml;
  const galTabBtn = document.querySelector('.pm-tab[data-tab="gallery"]');
  if (galTabBtn) galTabBtn.textContent = `Galleria Foto (${p.gallery.length})`;

  const previewWrap = document.getElementById("pmPreviewWrap");
  if (p.liveUrl) {
    previewWrap.innerHTML = `
      <div class="pm-browser">
        <div class="pm-browser-bar">
          <span>● ● ● &nbsp; https://${p.liveDomain}</span>
          <a href="${p.liveUrl}" target="_blank" style="color:var(--text-primary);font-weight:600;">Apri sito live ↗</a>
        </div>
        <img src="${p.img}" alt="Anteprima ${p.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;" />
      </div>`;
  } else {
    previewWrap.innerHTML = `
      <div style="border-radius:14px;overflow:hidden;background:#0A0A0A;color:#fff;position:relative;">
        <img src="${p.img}" alt="Anteprima video ${p.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;opacity:.5;" />
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center;">
          <a class="btn btn-white" href="configura.html?servizio=${p.cfgParam}">▶ Richiedi showreel completo</a>
          <span style="font-size:12px;color:#D4D4D8;">Include tagli 16:9 per sito web e 9:16 per Instagram e LinkedIn</span>
        </div>
      </div>`;
  }

  const prev = PROJECTS[(currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(currentProjectIndex + 1) % PROJECTS.length];
  document.getElementById("pmPrev").textContent = `← ${prev.title}`;
  document.getElementById("pmNext").textContent = `${next.title} →`;

  switchPmTab("overview");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openLightbox(src, cap) {
  const lb = document.getElementById("imgLightbox");
  if (!lb) return;
  document.getElementById("lbImg").src = src;
  document.getElementById("lbCap").textContent = cap || "";
  lb.classList.add("open");
}

function closeLightbox() {
  const lb = document.getElementById("imgLightbox");
  if (lb) lb.classList.remove("open");
}

function closeModals() {
  closeLightbox();
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
  document.body.style.overflow = "";
}

function openLinksModal() {
  const m = document.getElementById("linksModal");
  if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
}

function openWaModal() {
  const m = document.getElementById("waModal");
  if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
}

function filterProjects(cat, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".proj-card[data-cat]").forEach(card => {
    card.style.display = (cat === "all" || card.dataset.cat === cat) ? "flex" : "none";
  });
}

// Configurator (Zero Math Bugs)
const cfgState = { foto: 390, video: 0, sito: 2490, rottama: true, logo: false, trasferta: 0 };

function selectCfg(group, netVal, btn) {
  cfgState[group] = netVal;
  btn.closest(".cfg-options, .cfg-options-auto").querySelectorAll(".cfg-opt").forEach(o => o.classList.remove("selected"));
  btn.classList.add("selected");
  syncModuleUI();
  recalcConfigurator();
}

function toggleTrasferta(btn) {
  cfgState.trasferta = cfgState.trasferta === 0 ? 190 : 0;
  btn.classList.toggle("selected", cfgState.trasferta > 0);
  syncModuleUI();
  recalcConfigurator();
}


function syncModuleUI() {
  const line = (n) => ivaInclusa ? Math.round(n * 1.22) : n;
  const setMod = (id, badgeId, val) => {
    const m = document.getElementById(id);
    const b = document.getElementById(badgeId);
    if (!m || !b) return;
    m.classList.toggle("on", val > 0);
    b.textContent = val > 0 ? "€" + line(val).toLocaleString("it-IT") : "Spento";
    b.style.color = val > 0 ? "var(--text-primary)" : "var(--text-muted)";
  };
  setMod("modFoto", "modFotoBadge", cfgState.foto);
  setMod("modVideo", "modVideoBadge", cfgState.video);
  setMod("modSito", "modSitoBadge", cfgState.sito);
}

function toggleModule(group) {
  const defaults = { foto: 390, video: 350, sito: 2490 };
  cfgState[group] = cfgState[group] > 0 ? 0 : defaults[group];
  syncModuleUI();
  syncModuleUI();
  recalcConfigurator();
}

function selectTrasf(netVal, btn) {
  cfgState.trasferta = netVal;
  btn.parentNode.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  syncModuleUI();
  recalcConfigurator();
}

function applyPreset(name, btn) {
  document.querySelectorAll(".cfg-presets .cfg-preset").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  if (name === "combo") { cfgState.foto = 390; cfgState.video = 0; cfgState.sito = 2490; cfgState.rottama = true; }
  if (name === "media") { cfgState.foto = 490; cfgState.video = 350; cfgState.sito = 0; cfgState.rottama = false; }
  if (name === "full")  { cfgState.foto = 690; cfgState.video = 490; cfgState.sito = 2490; cfgState.rottama = true; }
  if (name === "zero")  { cfgState.foto = 0; cfgState.video = 0; cfgState.sito = 0; cfgState.rottama = false; cfgState.logo = false; }
  syncModuleUI();
  syncModuleUI();
  recalcConfigurator();
}

function initProtectionShield() { /* Accessibility-safe mode: keyboard navigation & screen readers fully enabled */ }

function toggleLogo(btn) {
  cfgState.logo = !cfgState.logo;
  btn.classList.toggle("active", cfgState.logo);
  syncModuleUI();
  recalcConfigurator();
}

function toggleRottama(btn) {
  cfgState.rottama = !cfgState.rottama;
  btn.classList.toggle("active", cfgState.rottama);
  syncModuleUI();
  recalcConfigurator();
}

function recalcConfigurator() {
  const sumBox = document.getElementById("cfgLines");
  if (!sumBox) return;
  const line = (net) => ivaInclusa ? Math.round(net * 1.22) : net;
  const fotoNames = { 390: "Fotografia (1 ora)", 490: "Fotografia (2 ore)", 690: "Fotografia (4 ore)", 1290: "Fotografia (8 ore)" };
  const videoNames = { 350: "Video Personal (1–3)", 490: "Video Business (5–8)", 1290: "Video PRO+ (8 ore)" };
  const items = [];
  if (cfgState.foto > 0) items.push({ name: fotoNames[cfgState.foto] || "Fotografia", val: line(cfgState.foto) });
  if (cfgState.video > 0) items.push({ name: videoNames[cfgState.video] || "Video & Reel", val: line(cfgState.video) });
  if (cfgState.sito > 0) items.push({ name: cfgState.sito > 3000 ? "E-commerce Kommerce" : "Sito Web Kontent", val: line(cfgState.sito) });
  if (cfgState.logo) items.push({ name: "Creazione Logo", val: line(590) });
  if (cfgState.trasferta > 0) items.push({ name: cfgState.trasferta > 250 ? "Trasferta (2–3h)" : "Trasferta (1–2h)", val: line(cfgState.trasferta) });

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

  const canoneNote = document.getElementById("cfgCanoneNote");
  if (canoneNote) {
    if (cfgState.sito > 0) {
      const isShop = cfgState.sito > 3000;
      const baseM = line(isShop ? 49 : 39);
      const careM = line(isShop ? 159 : 109);
      const lbl = ivaInclusa ? "IVA incl." : "+ IVA";
      canoneNote.style.display = "block";
      canoneNote.innerHTML = `<strong>Canone piattaforma:</strong> 1° anno incluso. Dal 2° anno Base €${baseM}/mese o Care €${careM}/mese (${lbl}).`;
    } else {
      canoneNote.style.display = "none";
    }
  }

  const waLink = document.getElementById("cfgWaSend");
  if (waLink) {
    const msg = encodeURIComponent(`Ciao Koral! Ho configurato questo preventivo (${ivaInclusa ? "IVA inclusa" : "+ IVA"}): ${items.map(i => i.name).join(" + ")} — Totale stimato €${total.toLocaleString("it-IT")}.`);
    waLink.href = `https://wa.me/393519790746?text=${msg}`;
  }
}

function mountSharedModals() {
  const wrap = document.createElement("div");
  wrap.innerHTML = `
  <button id="toTopBtn" class="to-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Torna su">↑</button>

  
  <div id="linksModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Tutti i link e le risorse Koral">
    <div class="modal-box">
      <div class="modal-top">
        <div>
          <span class="kicker">Mappa completa</span>
          <h3 style="font-size:22px;">Tutti i link, risorse e social</h3>
        </div>
        <button class="modal-close" onclick="closeModals()" aria-label="Chiudi">×</button>
      </div>
      <div class="grid-2" style="gap:16px;">
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
          <strong>Servizi &amp; Pagine</strong>
          <a href="index.html">Homepage</a>
          <a href="servizi-creativi.html">Servizi creativi (Foto, Video, Siti)</a>
          <a href="progetti.html">Progetti (Single-Page)</a>
          <a href="listino.html">Listino prezzi trasparente</a>
          <a href="configura.html">Configuratore preventivo</a>
          <a href="faq.html">Tutte le 17 Domande Frequenti (FAQ)</a>
          <a href="call-conoscitiva.html">Call conoscitiva 15 min</a>
          <a href="https://koral.li/white-label-agenzie/" target="_blank">White label per agenzie e professionisti ↗</a>
        </div>
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
          <strong>Risorse, Promo &amp; Zone</strong>
          <a href="https://koral.li/blog.php" target="_blank">Blog ↗</a>
          <a href="https://koral.li/porta-un-amico.html" target="_blank">Porta un amico: il passaparola ↗</a>
          <a href="https://koral.li/rottama-il-tuo-sito.html" target="_blank">Rottama il tuo sito: 200 € di sconto ↗</a>
          <a href="https://koral.li/questionario.html" target="_blank">Questionario di orientamento ↗</a>
          <a href="https://koral.li/questionario-clienti.html" target="_blank">Questionario per clienti ↗</a>
          <a href="https://koral.li/livorno.html" target="_blank">Studio creativo a Livorno ↗</a>
          <a href="https://koral.li/pisa.html" target="_blank">Studio creativo a Pisa ↗</a>
        </div>
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
          <strong>Contatti, Studio &amp; Social</strong>
          <a href="mailto:koral@binatomy.com">koral@binatomy.com</a>
          <a href="tel:+393519790746">+39 351 979 0746</a>
          <a href="tel:+390507917112">+39 050 791 7112 (studio)</a>
          <a href="https://maps.app.goo.gl/pjif2sqSuy1ynXdL6" target="_blank">Scheda Google Maps · Via della Bastia 85 ↗</a>
          <a href="https://www.instagram.com/koral.binatomy/" target="_blank">Instagram Koral ↗</a>
          <a href="https://www.instagram.com/ilarialippi_atelierfotografico/" target="_blank">Instagram Ilaria ↗</a>
          <a href="https://www.linkedin.com/in/federico-boggia" target="_blank">LinkedIn Federico ↗</a>
          <a href="https://bink4.me/agency" target="_blank">Bink · Tutti i link ↗</a>
        </div>
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
          <strong>Pagine di stato &amp; Legali</strong>
          <a href="401.html">401 · Area riservata clienti</a>
          <a href="404.html">404 · Pagina non trovata</a>
          <a href="500.html">500 · Errore temporaneo</a>
          <a href="grazie.html">Conferma / Pagina Grazie</a>
          <a href="https://koral.li/privacy-policy.html" target="_blank">Privacy Policy ↗</a>
          <a href="https://koral.li/cookie-policy.html" target="_blank">Cookie Policy ↗</a>
          <a href="https://koral.li/termini-condizioni.html" target="_blank">Termini e Condizioni ↗</a>
        </div>
      </div>
    </div>
  </div>

  <div id="waModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Scegli con chi parlare su WhatsApp">
    <div class="modal-box sm">
      <div class="modal-top">
        <div>
          <span class="kicker">WhatsApp diretto</span>
          <h3 style="font-size:22px;">Di cosa hai bisogno oggi?</h3>
        </div>
        <button class="modal-close" onclick="closeModals()" aria-label="Chiudi">×</button>
      </div>
      <div class="grid-2">
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:10px;">
          <span class="price-label">Parla con Ilaria</span>
          <h3>Foto, video e immagine</h3>
          <p class="price-desc">Shooting, ritratti, ambienti, piatti o video per sito e social.</p>
          <a class="btn btn-outline btn-full" href="https://wa.me/393772258608?text=Ciao%20Ilaria%20di%20Koral%2C%20vorrei%20info%20su%20foto%20e%20video" target="_blank">Scrivi a Ilaria →</a>
        </div>
        <div class="card-dashed" style="display:flex;flex-direction:column;gap:10px;">
          <span class="price-label">Parla con Federico</span>
          <h3>Siti web, shop e preventivi</h3>
          <p class="price-desc">Nuovo sito, e-commerce, rottamazione vecchio sito o SEO/AI.</p>
          <a class="btn btn-dark btn-full" href="https://wa.me/393519790746?text=Ciao%20Federico%20di%20Koral%2C%20vorrei%20info%20su%20un%20sito%20o%20preventivo" target="_blank">Scrivi a Federico →</a>
        </div>
      </div>
      <a href="call-conoscitiva.html" style="display:flex;justify-content:space-between;align-items:center;padding:13px 16px;border-radius:10px;background:var(--bg-subtle);font-size:12.5px;font-weight:500;">
        <span>Ti servono entrambi o preferisci una call di 15 min?</span>
        <strong>Prenota call →</strong>
      </a>
    </div>
  </div>

  <div id="imgLightbox" class="modal-backdrop" style="z-index:160;" onclick="closeLightbox()">
    <div style="max-width:92vw;max-height:90dvh;display:flex;flex-direction:column;align-items:center;gap:10px;" onclick="event.stopPropagation()">
      <img id="lbImg" src="" alt="" style="max-width:92vw;max-height:82dvh;border-radius:14px;object-fit:contain;box-shadow:0 24px 64px rgba(0,0,0,.5);" />
      <div style="display:flex;align-items:center;gap:16px;color:#fff;font-size:13px;">
        <span id="lbCap"></span>
        <button onclick="closeLightbox()" style="padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;font-weight:600;">Chiudi ×</button>
      </div>
    </div>
  </div>

  <div id="projectModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Dettaglio caso studio">
    <div class="modal-box">
      <div class="modal-top">
        <div>
          <span id="pmTag" class="kicker">Caso studio</span>
          <h3 id="pmTitle" style="font-size:24px;">Progetto</h3>
          <p id="pmLoc" style="font-size:13px;color:var(--text-muted);"></p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <a id="pmLiveBtn" class="btn btn-dark" href="#" target="_blank">Visita il sito live ↗</a>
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
        <div id="pmOverviewGallery" class="pm-gallery"></div>
        <div class="modal-brief">
          <span class="kicker">01 · Cosa ci è stato richiesto</span>
          <p id="pmBrief" style="font-size:13.5px;color:var(--text-secondary);line-height:1.65;"></p>
        </div>
        <div>
          <span class="kicker">02 · Come abbiamo lavorato</span>
          <div id="pmSteps" class="pm-steps"></div>
        </div>
        <div>
          <span class="kicker">03 · Deliverable consegnati</span>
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
        <a id="pmCfgBtn" class="btn btn-dark" href="configura.html">✦ Voglio un progetto simile</a>
        <button id="pmNext" class="btn btn-outline" onclick="openProjectPopup(currentProjectIndex + 1)">Successivo →</button>
      </div>
    </div>
  </div>`;
  document.body.appendChild(wrap);

  document.querySelectorAll(".modal-backdrop").forEach(m => {
    m.addEventListener("click", (e) => { if (e.target === m) closeModals(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });

  // Back to top button visibility
  const topBtn = document.getElementById("toTopBtn");
  window.addEventListener("scroll", () => {
    if (topBtn) topBtn.classList.toggle("show", window.scrollY > 420);
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("koral_theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  mountSharedModals();
  mountCookieBanner();
  initProtectionShield();
  syncModuleUI();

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
  }, { threshold: 0.06 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  document.querySelectorAll(".proj-card, .hero-tile").forEach(el => { el.setAttribute("tabindex","0"); el.setAttribute("role","button"); el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); el.click(); } }); });
});

function filterFaqs(cat, btn) {
  document.querySelectorAll(".faq-fbtn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".faq-item[data-fcat]").forEach(el => {
    el.style.display = (cat === "all" || el.dataset.fcat === cat) ? "" : "none";
  });
}

function searchFaqs(q) {
  const term = q.trim().toLowerCase();
  document.querySelectorAll(".faq-item").forEach(el => {
    const txt = el.textContent.toLowerCase();
    el.style.display = (!term || txt.includes(term)) ? "" : "none";
  });
}

// ==========================================================================
// GDPR COOKIE CONSENT (Blocks trackers until explicit consent · Zero Dark Patterns)
// ==========================================================================
function getCookieConsent() {
  try { return JSON.parse(localStorage.getItem("koral_cookie_consent") || "null"); } catch { return null; }
}

function saveCookieConsent(stats, marketing) {
  const record = {
    necessary: true,
    analytics: !!stats,
    marketing: !!marketing,
    timestamp: new Date().toISOString(),
    version: "v1.0-2026",
    expiresDays: 180,
  };
  localStorage.setItem("koral_cookie_consent", JSON.stringify(record));
  const b = document.getElementById("cookieBanner");
  if (b) b.classList.remove("open");
  // Third-party trackers remain strictly blocked unless record.analytics / record.marketing is true
}

function openCookieSettings() {
  const b = document.getElementById("cookieBanner");
  const p = document.getElementById("cookiePrefs");
  if (b) b.classList.add("open");
  if (p) p.classList.add("open");
}

function mountCookieBanner() {
  const div = document.createElement("div");
  div.innerHTML = `
  <aside id="cookieBanner" class="cookie-banner" role="region" aria-label="Preferenze cookie e privacy">
    <div class="cookie-head">
      <div style="max-width:680px;">
        <strong style="font-size:15px;">Rispettiamo la tua privacy (zero tracciamenti senza consenso)</strong>
        <p style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.55;">
          Questo sito utilizza solo cookie tecnici essenziali per funzionare. Nessun tracker o cookie di terze parti viene attivato senza il tuo consenso esplicito. Puoi cambiare scelta in qualsiasi momento da <a href="privacy.html" style="text-decoration:underline;font-weight:600;">Privacy Policy</a>.
        </p>
      </div>
    </div>
    <div id="cookiePrefs" class="cookie-prefs">
      <label class="cookie-row"><span><strong>Cookie tecnici necessari</strong> (preferenza tema e consenso · sempre attivi)</span><input type="checkbox" checked disabled /></label>
      <label class="cookie-row"><span><strong>Statistiche anonime</strong> (disattivate di default · nessun dato venduto a terzi)</span><input id="ckStats" type="checkbox" /></label>
      <label class="cookie-row"><span><strong>Marketing</strong> (disattivato di default · nessun retargeting senza consenso)</span><input id="ckMkt" type="checkbox" /></label>
      <div><button class="btn btn-dark" onclick="saveCookieConsent(document.getElementById('ckStats').checked, document.getElementById('ckMkt').checked)">Salva le mie preferenze</button></div>
    </div>
    <div class="cookie-actions">
      <button class="btn btn-outline" onclick="saveCookieConsent(false, false)">Rifiuta tutti</button>
      <button class="btn btn-outline" onclick="document.getElementById('cookiePrefs').classList.toggle('open')">Personalizza</button>
      <button class="btn btn-outline" onclick="saveCookieConsent(true, true)">Accetta tutti</button>
    </div>
  </aside>`;
  document.body.appendChild(div);
  if (!getCookieConsent()) {
    document.getElementById("cookieBanner").classList.add("open");
  }
}

// Record Terms & Privacy Acceptance (Audit Log)
function recordConsentSubmission(formId, marketingOptIn, isAdultOrGuardian) {
  const log = JSON.parse(localStorage.getItem("koral_consent_log") || "[]");
  log.push({
    form: formId,
    termsVersion: "v1.0-2026",
    privacyVersion: "v1.0-2026",
    privacyTermsAccepted: true,
    marketingOptIn: !!marketingOptIn,
    ageOrGuardianConfirmed: !!isAdultOrGuardian,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem("koral_consent_log", JSON.stringify(log));
}

// DSAR (Data Access / Deletion / Unsubscribe) Handler
function submitDsar(e) {
  e.preventDefault();
  const type = document.getElementById("dsarType").value;
  const email = document.getElementById("dsarEmail").value.trim();
  const ts = new Date().toISOString();
  recordConsentSubmission("dsar_" + type, false, true);
  const out = document.getElementById("dsarResult");
  if (out) {
    out.style.display = "block";
    out.innerHTML = `<strong>Richiesta registrata (${ts.slice(0,16).replace("T"," ")} UTC)</strong><br/>Tipo: <em>${type}</em> per <strong>${email}</strong>. Per completare l'invio immediato al Titolare (risposta garantita entro 30 giorni ex art. 12 GDPR): <a href="mailto:koral@binatomy.com?subject=${encodeURIComponent("Richiesta GDPR: " + type)}&body=${encodeURIComponent("Richiesta: " + type + "\nEmail interessato: " + email + "\nTimestamp: " + ts)}" style="text-decoration:underline;font-weight:600;">Invia ora a koral@binatomy.com →</a>`;
  }
}
