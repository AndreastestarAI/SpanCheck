/* © 2026 PLANERY (planeryapp.com) — Proprietary software & data. All rights reserved. */
const translations = {
  en: {
    eyebrow: "A TOOL BY PLANERY",
    title: "SpanCheck",
    desc: "Beam sizing & deflection for load-bearing wall openings",
    btnAdv: "Advanced",
    lblSpan: "Opening width / Span L",
    hintSpan: "Span (L) is the clear distance between the support studs on each side of the opening (shown by the green dimension line).",
    lblWall: "Select wall to open",
    optHeartRoof: "Central wall (Load-bearing) – supports floor + roof / purlin posts",
    optHeartNoRoof: "Central wall (Load-bearing) – clear truss / cold attic (floor load only)",
    optOuterEaves: "Exterior wall: Long side / Eaves (Load-bearing) – supports trusses + floor",
    optPointPost: "Central wall with point load (Load-bearing) – ridge post at mid-span",
    optOuterGable: "Exterior wall: Gable end (Usually non-load-bearing – roof transfers to eaves)",
    lblRoof: "Roof geometry",
    optMansard: "Mansard / Gambrel roof",
    optGable: "Gable roof",
    optShed: "Mono-pitch / Shed roof",
    lblFloor: "Above the wall",
    optAttic: "Uninhabited attic floor",
    optInhabited: "Habitable upper floor (2.0 kN/m²)",
    lblWidth: "Building width",
    lblSnow: "Snow zone (Eurocode / EKS 12)",
    lblCase: "Structural system / Load case",
    optSimpleUdl: "Simply supported – Uniformly distributed load (q)",
    optSimplePoint: "Simply supported – UDL + Center point load (q + P)",
    optCantilever: "Cantilever beam (fixed at one end)",
    lblGk: "Permanent line load g_k (kN/m)",
    lblQk: "Variable line load q_k (kN/m)",
    lblPk: "Point load P_k (kN)",
    lblDefl: "Deflection limit (SLS)",
    foldCalc: "Show full structural calculation & sources",
    foldGlossary: "Glossary, abbreviations & composite action (kN, C24, GL30c, HEA, L/300)",
    disclaimer: "Assumptions: Laterally restrained compression flange. Calculated per Eurocode 0, 1, 3 & 5 and Boverket EKS 12 (CC2, SC1). For preliminary sizing only — final design and foundation loads must be verified by a structural engineer.",
    backTools: "← Back to tools"
  },

  sv: {
    eyebrow: "A TOOL BY PLANERY",
    title: "SpanCheck",
    desc: "Balkberäkning & nedböjning vid öppning i bärande vägg",
    btnAdv: "Avancerat",
    lblSpan: "Öppningens bredd / Spännvidd L",
    hintSpan: "Spännvidd (L) är det fria avståndet mellan upplagsreglarna på vardera sidan av öppningen (se grön måttlinje i bilden).",
    lblWall: "Välj vägg som ska öppnas",
    optHeartRoof: "Hjärtvägg (Bärande) – bär mellanbjälklag + taklast / stödben",
    optHeartNoRoof: "Hjärtvägg (Bärande) – fri kallvind / självbärande takstol (endast bjälklag)",
    optOuterEaves: "Yttervägg: Långsida / Takfot (Bärande) – bär takstolar + bjälklag",
    optPointPost: "Hjärtvägg med punktlast (Bärande) – pelare från nockbalk i mitten",
    optOuterGable: "Yttervägg: Gavelvägg (Normalt ej bärande – taklast går till långsidor)",
    lblRoof: "Takform",
    optMansard: "Brutet tak (Mansardtak)",
    optGable: "Sadeltak",
    optShed: "Pulpettak",
    lblFloor: "Ovanför väggen",
    optAttic: "Oinredd vind / vindsbjälklag",
    optInhabited: "Inredd övervåning (bostadslast 2,0 kN/m²)",
    lblWidth: "Husets bredd",
    lblSnow: "Snözon (Boverket / EKS 12)",
    lblCase: "Statiskt system / Lastfall",
    optSimpleUdl: "Fritt upplagd balk – Jämnt utbredd last (q)",
    optSimplePoint: "Fritt upplagd balk – Utbredd last + Punktlast i mitt (q + P)",
    optCantilever: "Konsolbalk (fast inspänd i ena änden)",
    lblGk: "Permanent linjelast g_k (kN/m)",
    lblQk: "Variabel linjelast q_k (kN/m)",
    lblPk: "Punktlast i mitt/spets P_k (kN)",
    lblDefl: "Nedböjningskrav (Bruksgräns, SLS)",
    foldCalc: "Visa fullständig konstruktionsberäkning & källor",
    foldGlossary: "Ordlista, förkortningar & samverkan (kN, C24, GL30c, HEA, L/300)",
    disclaimer: "Förutsättningar: Sidostagad tryckt fläns. Beräknat enligt Eurokod 0, 1, 3 och 5 samt Boverkets EKS 12 (SK2, KK1). Avsett för tidiga skeden och förstudie — slutlig dimensionering och grundläggning ska alltid verifieras av ansvarig konstruktör.",
    backTools: "← Tillbaka till verktyg"
  }
};

const params = new URLSearchParams(window.location.search);
let currentLang = localStorage.getItem("planery_lang") || params.get("lang") || "sv";
let currentTheme = localStorage.getItem("planery_theme") || params.get("theme") || "light";
let isAdv = false;
let diagView = "3d";


const SECTIONS = {
  c24: [
    { name: "2 st 45×145 C24", b: 90, h: 145 },
    { name: "2 st 45×170 C24", b: 90, h: 170 },
    { name: "2 st 45×195 C24", b: 90, h: 195 },
    { name: "2 st 45×220 C24", b: 90, h: 220 },
    { name: "3 st 45×220 C24", b: 135, h: 220 }
  ],
  glulam: [
    { name: "Limträ 90×180 GL30c", b: 90, h: 180 },
    { name: "Limträ 90×225 GL30c", b: 90, h: 225 },
    { name: "Limträ 115×225 GL30c", b: 115, h: 225 },
    { name: "Limträ 115×270 GL30c", b: 115, h: 270 },
    { name: "Limträ 115×315 GL30c", b: 115, h: 315 },
    { name: "Limträ 115×360 GL30c", b: 115, h: 360 },
    { name: "Limträ 140×405 GL30c", b: 140, h: 405 }
  ],
  hea: [
    { name: "HEA 100 (S355)", h: 96, Iy: 349e4, Wy: 72.8e3, Av: 904 },
    { name: "HEA 120 (S355)", h: 114, Iy: 606e4, Wy: 106e3, Av: 1100 },
    { name: "HEA 140 (S355)", h: 133, Iy: 1033e4, Wy: 155e3, Av: 1310 },
    { name: "HEA 160 (S355)", h: 152, Iy: 1673e4, Wy: 220e3, Av: 1520 },
    { name: "HEA 180 (S355)", h: 171, Iy: 2510e4, Wy: 294e3, Av: 1710 },
    { name: "HEA 200 (S355)", h: 190, Iy: 3692e4, Wy: 389e3, Av: 1900 },
    { name: "HEA 220 (S355)", h: 210, Iy: 5410e4, Wy: 515e3, Av: 2100 }
  ],
  ipe: [
    { name: "IPE 120 (S355)", h: 120, Iy: 318e4, Wy: 53.0e3, Av: 631 },
    { name: "IPE 140 (S355)", h: 140, Iy: 541e4, Wy: 77.3e3, Av: 764 },
    { name: "IPE 160 (S355)", h: 160, Iy: 869e4, Wy: 109e3, Av: 966 },
    { name: "IPE 180 (S355)", h: 180, Iy: 1317e4, Wy: 146e3, Av: 1130 },
    { name: "IPE 200 (S355)", h: 200, Iy: 1943e4, Wy: 194e3, Av: 1400 },
    { name: "IPE 220 (S355)", h: 220, Iy: 2772e4, Wy: 252e3, Av: 1590 },
    { name: "IPE 240 (S355)", h: 240, Iy: 3892e4, Wy: 324e3, Av: 1910 }
  ]
};


function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) toggleBtn.textContent = theme === "light" ? "☀️" : "🌙";
  localStorage.setItem("planery_theme", theme);
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang]?.[key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  localStorage.setItem("planery_lang", lang);
  renderGlossary();
  update();
}

function toggleAdv() {
  isAdv = !isAdv;
  document.getElementById("btn-adv").classList.toggle("active", isAdv);
  document.getElementById("guide-fields").hidden = isAdv;
  document.getElementById("eng-fields").hidden = !isAdv;
  if (isAdv && diagView === "3d") setDiagView("2d");
  else if (!isAdv && diagView === "2d") setDiagView("3d");
  else update();
}

function setDiagView(v) {
  diagView = v;
  document.getElementById("btn-view-3d").classList.toggle("active", v === "3d");
  document.getElementById("btn-view-2d").classList.toggle("active", v === "2d");
  update();
}



function update() {
  const sep = currentLang === "sv" ? "," : ".";
  const L = parseFloat(document.getElementById("span").value);
  document.getElementById("span-val").textContent = L.toFixed(1).replace(".", sep) + " m";
  const wallType = document.getElementById("wallType").value;
  const roofType = document.getElementById("roofType").value;
  const upperFloor = document.getElementById("upperFloor").value;
  const W = parseFloat(document.getElementById("houseWidth").value);
  document.getElementById("width-val").textContent = W.toFixed(1).replace(".", sep) + " m";
  const snow = parseFloat(document.getElementById("snowZone").value);
  const deflRatio = isAdv ? parseFloat(document.getElementById("deflLimit").value) : 300;
  let gk = 0, qk = 0, pk_g = 0, pk_q = 0, sys = "simple", note = "", calcMeta = {};

  if (!isAdv) {
    const floorG = upperFloor === "inhabited" ? 1.0 : 0.7;
    const floorQ = upperFloor === "inhabited" ? 2.0 : 0.5;
    const roofG = 1.1;
    const mu = roofType === "mansard" ? 0.65 : 0.8;
    const roofS = mu * snow;
    if (wallType === "heart_no_roof") {
      const trib = W * 0.5;
      gk = floorG * trib; qk = floorQ * trib;
      calcMeta = { trib, floorG, floorQ, roofG: 0, roofS: 0, mu, snow };
      note = currentLang === "sv"
        ? `<strong>Lastväg (Hjärtvägg):</strong> Självbärande takstol leder tak- och snölasten ut till långsidorna (takfoten). Hjärtväggen bär enbart bjälklaget (lastbredd ${trib.toFixed(1).replace(".", ",")} m).`
        : `<strong>Load path (Central wall):</strong> Clear-span trusses transfer roof & snow loads to the eaves. Central wall carries floor load only (tributary width ${trib.toFixed(1)} m).`;
    } else if (wallType === "heart_with_roof") {
      const trib = W * 0.5;
      gk = (floorG + roofG) * trib; qk = (floorQ + roofS) * trib;
      calcMeta = { trib, floorG, floorQ, roofG, roofS, mu, snow };
      note = currentLang === "sv"
        ? `<strong>Lastväg (Hjärtvägg):</strong> Hjärtväggen bär både mellanbjälklag och taklast/stödben (lastbredd ${trib.toFixed(1).replace(".", ",")} m, snözon ${snow.toFixed(1).replace(".", ",")}).`
        : `<strong>Load path (Central wall):</strong> Central wall supports both floor and roof/purlin loads (tributary width ${trib.toFixed(1)} m, snow zone ${snow.toFixed(1)}).`;
    } else if (wallType === "point_post") {
      const trib = W * 0.5;
      gk = floorG * trib; qk = floorQ * trib;
      pk_g = roofG * trib * 2.5; pk_q = roofS * trib * 2.5;
      calcMeta = { trib, floorG, floorQ, roofG, roofS, mu, snow };
      note = currentLang === "sv"
        ? `<strong>Lastväg (Punktlast):</strong> Hjärtväggen bär bjälklaget samt en koncentrerad pelare i mitten från nockbalk (${(pk_g + pk_q).toFixed(1).replace(".", ",")} kN karakteristisk).`
        : `<strong>Load path (Point load):</strong> Central wall carries floor load plus a ridge post at mid-span (${(pk_g + pk_q).toFixed(1)} kN characteristic).`;
    } else if (wallType === "outer_eaves") {
      const trib = W * 0.25;
      gk = floorG * trib + roofG * (W * 0.5); qk = floorQ * trib + roofS * (W * 0.5);
      calcMeta = { trib, floorG, floorQ, roofG, roofS, mu, snow };
      note = currentLang === "sv"
        ? `<strong>Lastväg (Takfotsvägg / Långsida):</strong> Ytterväggen under takfoten bär takstolarnas upplag (halva takbredden) samt ytterkanten av mellanbjälklaget.`
        : `<strong>Load path (Eaves exterior wall):</strong> Long-side exterior wall carries roof trusses (half roof span) plus the outer edge of the upper floor.`;
    } else {
      gk = 1.2; qk = 0.5;
      calcMeta = { trib: 0.6, floorG: 0.5, floorQ: 0.5, roofG: 0.7, roofS: 0, mu, snow };
      note = currentLang === "sv"
        ? `<strong>Lastväg (Gavelvägg – normalt ej bärande):</strong> Tak- och golvlaster förs ner i <em>långsidorna (takfoten) och hjärtväggen</em> (se grå pilar i 3D). Gaveln bär normalt endast sin egen tyngd – <strong>förutsatt</strong> att ingen tung nockbalk vilar rakt över öppningen.`
        : `<strong>Load path (Gable wall – usually non-load-bearing):</strong> Roof & floor loads transfer to the <em>eaves and central wall</em> (grey arrows in 3D). Gable wall carries self-weight only unless supporting a heavy ridge beam.`;
    }
  } else {
    const sc = document.getElementById("supportCase").value;
    sys = sc === "cantilever" ? "cantilever" : "simple";
    gk = parseFloat(document.getElementById("gk").value) || 0;
    qk = parseFloat(document.getElementById("qk").value) || 0;
    const pkVal = sc === "simple_udl" ? 0 : (parseFloat(document.getElementById("pk").value) || 0);
    pk_g = pkVal * 0.4; pk_q = pkVal * 0.6;
    calcMeta = { trib: 0, floorG: 0, floorQ: 0, roofG: 0, roofS: 0, mu: 0, snow };
    note = currentLang === "sv"
      ? `<strong>Egen last (Avancerat):</strong> g<sub>k</sub> = ${gk.toFixed(1).replace(".", ",")} kN/m, q<sub>k</sub> = ${qk.toFixed(1).replace(".", ",")} kN/m, P<sub>k</sub> = ${pkVal.toFixed(1).replace(".", ",")} kN.`
      : `<strong>Custom load (Advanced):</strong> g<sub>k</sub> = ${gk.toFixed(1)} kN/m, q<sub>k</sub> = ${qk.toFixed(1)} kN/m, P<sub>k</sub> = ${pkVal.toFixed(1)} kN.`;
  }

  const qd = 0.91 * (1.35 * gk + 1.5 * qk);
  const Pd = 0.91 * (1.35 * pk_g + 1.5 * pk_q);
  const q_sls = gk + qk, P_sls = pk_g + pk_q;
  const q_qp = gk + 0.3 * qk, P_qp = pk_g + 0.3 * pk_q;
  const Md = sys === "cantilever" ? (qd * L * L) / 2 + Pd * L : (qd * L * L) / 8 + (Pd * L) / 4;
  const Vd = sys === "cantilever" ? qd * L + Pd : (qd * L) / 2 + Pd / 2;
  const maxDefl = (L * 1000) / deflRatio;

  document.getElementById("loadSummary").innerHTML = `
    <div style="font-size: 0.88rem;">${note}</div>
    <div class="load-metrics">
      <span><strong>q<sub>d</sub>:</strong> ${qd.toFixed(1).replace(".", sep)} kN/m</span>
      <span><strong>M<sub>d</sub>:</strong> ${Md.toFixed(1).replace(".", sep)} kNm</span>
      <span><strong>R<sub>d</sub>:</strong> ${Vd.toFixed(1).replace(".", sep)} kN (≈ ${Math.round(Vd * 102)} kg)</span>
      <span><strong>Krav δ:</strong> ≤ ${maxDefl.toFixed(1).replace(".", sep)} mm</span>
    </div>`;

  if (diagView === "3d") drawIso3D(L, wallType, roofType, Pd > 0, sep);
  else drawStatics2D(L, qd, Pd, Md, Vd, maxDefl, sys, sep);

  const chosen = renderResults(L, Md, Vd, q_sls, P_sls, q_qp, P_qp, maxDefl, sys, sep);
  renderFullCalc({ L, gk, qk, pk_g, pk_q, qd, Pd, q_sls, q_qp, Md, Vd, maxDefl, deflRatio, sys, calcMeta, chosen, sep });
}



function calcDefl(L_mm, q, P, E, I, sys) {
  if (sys === "cantilever") return (q * Math.pow(L_mm, 4)) / (8 * E * I) + (P * 1000 * Math.pow(L_mm, 3)) / (3 * E * I);
  return (5 * q * Math.pow(L_mm, 4)) / (384 * E * I) + (P * 1000 * Math.pow(L_mm, 3)) / (48 * E * I);
}

function renderResults(L, Md, Vd, q_sls, P_sls, q_qp, P_qp, maxDefl, sys, sep) {
  const L_mm = L * 1000;
  const pickWood = (list, fmd, fvd, E) => {
    for (const s of list) {
      const Wy = (s.b * s.h * s.h) / 6, Iy = (s.b * Math.pow(s.h, 3)) / 12;
      const w_inst = calcDefl(L_mm, q_sls, P_sls, E, Iy, sys);
      const w_creep = 0.6 * calcDefl(L_mm, q_qp, P_qp, E, Iy, sys);
      const w_fin = w_inst + w_creep;
      const sigma = (Md * 1e6) / Wy, tau = (1.5 * Vd * 1e3) / (s.b * s.h);
      const util = Math.max(sigma / fmd, tau / fvd, w_fin / maxDefl);
      if (util <= 1.0) return { ...s, Wy, Iy, sigma, fmd, tau, fvd, E, w_inst, w_creep, w_fin, util };
    }
    return null;
  };
  const pickSteel = (list) => {
    for (const s of list) {
      const Vpl = (s.Av * (355 / Math.sqrt(3))) / 1000;
      const w_fin = calcDefl(L_mm, q_sls, P_sls, 210000, s.Iy, sys);
      const sigma = (Md * 1e6) / s.Wy;
      const util = Math.max(sigma / 355, Vd / Vpl, w_fin / maxDefl);
      if (util <= 1.0) return { ...s, Wy: s.Wy, Iy: s.Iy, sigma, fmd: 355, tau: Vd, fvd: Vpl, E: 210000, w_inst: w_fin, w_creep: 0, w_fin, util };
    }
    return null;
  };

  const bestC24 = pickWood(SECTIONS.c24, 14.77, 2.46, 11000);
  const bestGL = pickWood(SECTIONS.glulam, 19.2, 2.24, 13000);
  const bestHEA = pickSteel(SECTIONS.hea);
  const bestIPE = pickSteel(SECTIONS.ipe);
  const studs = Math.max(2, Math.ceil(Vd / 16));

  const cards = currentLang === "sv"
    ? [
        { label: "Konstruktionsvirke C24", item: bestC24 },
        { label: "Limträ GL30c", item: bestGL, best: true },
        { label: "Stålbalk HEA (Bred fläns)", item: bestHEA },
        { label: "Stålbalk IPE (Smäckrare)", item: bestIPE }
      ]
    : [
        { label: "Timber C24", item: bestC24 },
        { label: "Glulam GL30c", item: bestGL, best: true },
        { label: "Steel HEA (Wide flange)", item: bestHEA },
        { label: "Steel IPE (Narrow flange)", item: bestIPE }
      ];

  document.getElementById("resultsContainer").innerHTML = cards.map(c => {
    if (!c.item) return `<div class="beam-card"><div class="beam-type">${c.label}</div><div class="beam-name" style="font-size:0.9rem;">${currentLang === "sv" ? "Överstiger standard" : "Exceeds standard"}</div><div class="beam-spec">${currentLang === "sv" ? "Kräver grövre profil." : "Requires deeper section."}</div></div>`;
    const name = currentLang === "sv" ? c.item.name : c.item.name.replace("2 st", "2×").replace("3 st", "3×").replace("Limträ", "Glulam");
    return `<div class="beam-card ${c.best ? "recommended" : ""}"><div class="beam-type">${c.label}</div><div class="beam-name">${name}</div><div class="util-pill">${currentLang === "sv" ? "Utnyttjande" : "Utilization"}: ${Math.round(c.item.util * 100)}%</div><div class="beam-spec">• <strong>${currentLang === "sv" ? "Bygghöjd" : "Depth"}:</strong> ${c.item.h} mm</div><div class="beam-spec">• <strong>${currentLang === "sv" ? "Nedböjning" : "Defl."}:</strong> ${c.item.w_fin.toFixed(1).replace(".", sep)} mm</div><div class="beam-spec">• <strong>${currentLang === "sv" ? "Upplag" : "Studs"}:</strong> ${studs}× 45×95 C24</div></div>`;
  }).join("");

  return { bestC24, bestGL, bestHEA, bestIPE, studs };
}


function drawIso3D(L, wallType, roofType, hasPoint, sep) {
  const svg = document.getElementById("diagSvg");
  const P = (u, v, z) => `${(70 + u * 150 + v * 150).toFixed(1)},${(200 + u * 65 - v * 65 - z).toFixed(1)}`;
  const isEaves = wallType === "outer_eaves";
  const isGable = wallType === "outer_gable";
  const ratio = Math.min(0.76, Math.max(0.18, L / 6.2));
  const wt = 0.035, rt = 5;

  const slab = `
    <polygon points="${P(0,0,0)} ${P(1,0,0)} ${P(1,1,0)} ${P(0,1,0)}" fill="var(--border)" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="${P(0,0,0)} ${P(1,0,0)} ${P(1,0,-8)} ${P(0,0,-8)}" fill="#94a3b8" opacity="0.5"/>
    <polygon points="${P(1,0,0)} ${P(1,1,0)} ${P(1,1,-8)} ${P(1,0,-8)}" fill="#94a3b8" opacity="0.32"/>`;

  const backOuterWalls = `
    <polygon points="${P(0,0,0)} ${P(0,1,0)} ${P(0,1,82)} ${P(0,0,82)}" fill="#94a3b8" fill-opacity="0.09" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="${P(0,0,82)} ${P(0,1,82)} ${P(wt,1,82)} ${P(wt,0,82)}" fill="#94a3b8" fill-opacity="0.22"/>
    <polygon points="${P(0,1,0)} ${P(1,1,0)} ${P(1,1,82)} ${P(0,1,82)}" fill="#94a3b8" fill-opacity="0.07" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="${P(0,1-wt,82)} ${P(1,1-wt,82)} ${P(1,1,82)} ${P(0,1,82)}" fill="#94a3b8" fill-opacity="0.22"/>`;

  const frontOuterWalls = `
    ${isEaves ? "" : `<polygon points="${P(0,0,0)} ${P(1,0,0)} ${P(1,0,82)} ${P(0,0,82)}" fill="#94a3b8" fill-opacity="0.05" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3 2"/>`}
    ${isGable ? "" : `<polygon points="${P(1,0,0)} ${P(1,1,0)} ${P(1,1,82)} ${P(1,0,82)}" fill="#94a3b8" fill-opacity="0.06" stroke="#94a3b8" stroke-width="0.9" stroke-dasharray="3 2"/>`}`;

  const floor = `
    <polygon points="${P(0,0,88)} ${P(1,0,88)} ${P(1,1,88)} ${P(0,1,88)}" fill="#059669" fill-opacity="0.07" stroke="#059669" stroke-width="1" stroke-dasharray="3 3"/>
    <polygon points="${P(0,0,82)} ${P(1,0,82)} ${P(1,0,88)} ${P(0,0,88)}" fill="#059669" fill-opacity="0.22"/>
    <polygon points="${P(1,0,82)} ${P(1,1,82)} ${P(1,1,88)} ${P(1,0,88)}" fill="#059669" fill-opacity="0.16"/>`;

  let roof = "";
  if (roofType === "mansard") {
    roof = `
      <polygon points="${P(0,0,88)} ${P(0,0.16,126)} ${P(0,0.5,146)} ${P(0,0.84,126)} ${P(0,1,88)}" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0,88)} ${P(1,0,88)} ${P(1,0.16,126)} ${P(0,0.16,126)}" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0.16,126)} ${P(1,0.16,126)} ${P(1,0.5,146)} ${P(0,0.5,146)}" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0.5,146)} ${P(1,0.5,146)} ${P(1,0.84,126)} ${P(0,0.84,126)}" fill="#64748b" fill-opacity="0.05" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(1,0,88)} ${P(1,0.16,126)} ${P(1,0.5,146)} ${P(1,0.84,126)} ${P(1,1,88)} ${P(1,1,88+rt)} ${P(1,0.84,126+rt)} ${P(1,0.5,146+rt)} ${P(1,0.16,126+rt)} ${P(1,0,88+rt)}" fill="#64748b" fill-opacity="0.28" stroke="#64748b" stroke-width="1.1"/>`;
  } else if (roofType === "shed") {
    roof = `
      <polygon points="${P(0,0,88)} ${P(0,1,88)} ${P(0,1,142)} ${P(0,0,88)}" fill="#64748b" fill-opacity="0.09" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0,88)} ${P(1,0,88)} ${P(1,1,142)} ${P(0,1,142)}" fill="#64748b" fill-opacity="0.11" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(1,0,88)} ${P(1,1,142)} ${P(1,1,142+rt)} ${P(1,0,88+rt)}" fill="#64748b" fill-opacity="0.28" stroke="#64748b" stroke-width="1.1"/>`;
  } else {
    roof = `
      <polygon points="${P(0,0,88)} ${P(0,0.5,144)} ${P(0,1,88)}" fill="#64748b" fill-opacity="0.08" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0,88)} ${P(1,0,88)} ${P(1,0.5,144)} ${P(0,0.5,144)}" fill="#64748b" fill-opacity="0.12" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(0,0.5,144)} ${P(1,0.5,144)} ${P(1,1,88)} ${P(0,1,88)}" fill="#64748b" fill-opacity="0.06" stroke="#64748b" stroke-width="1.1"/>
      <polygon points="${P(1,0,88)} ${P(1,0.5,144)} ${P(1,1,88)} ${P(1,1,88+rt)} ${P(1,0.5,144+rt)} ${P(1,0,88+rt)}" fill="#64748b" fill-opacity="0.28" stroke="#64748b" stroke-width="1.1"/>`;
  }

  const o1 = 0.5 - ratio / 2, o2 = 0.5 + ratio / 2;
  let activeWall = "", arrows = "", dimLine = "";
  if (isGable) {
    const d1 = P(1, o1, 14).split(","), d2 = P(1, o2, 14).split(","), dm = P(1, 0.5, 22).split(",");
    dimLine = `<line x1="${d1[0]}" y1="${d1[1]}" x2="${d2[0]}" y2="${d2[1]}" stroke="#059669" stroke-width="1.8"/><text x="${dm[0]}" y="${dm[1]}" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">L = ${L.toFixed(1).replace(".", sep)} m</text>`;
    activeWall = `
      <polygon points="${P(1-wt,0,0)} ${P(1,0,0)} ${P(1,1,0)} ${P(1,1,82)} ${P(1-wt,1,82)} ${P(1-wt,0,82)}" fill="#059669" fill-opacity="0.22" stroke="#059669" stroke-width="1.5"/>
      <polygon points="${P(1,o1,0)} ${P(1,o2,0)} ${P(1,o2,60)} ${P(1,o1,60)}" fill="var(--surface)" stroke="#059669" stroke-width="1.5"/>
      <polygon points="${P(1-wt,o1,0)} ${P(1,o1,0)} ${P(1,o1,60)} ${P(1-wt,o1,60)}" fill="#059669" fill-opacity="0.38"/>
      <line x1="${P(1,o1-0.02,63).split(',')[0]}" y1="${P(1,o1-0.02,63).split(',')[1]}" x2="${P(1,o2+0.02,63).split(',')[0]}" y2="${P(1,o2+0.02,63).split(',')[1]}" stroke="#059669" stroke-width="6"/>
      <line x1="${P(1,o1,0).split(',')[0]}" y1="${P(1,o1,0).split(',')[1]}" x2="${P(1,o1,60).split(',')[0]}" y2="${P(1,o1,60).split(',')[1]}" stroke="#d97706" stroke-width="3.5"/>
      <line x1="${P(1,o2,0).split(',')[0]}" y1="${P(1,o2,0).split(',')[1]}" x2="${P(1,o2,60).split(',')[0]}" y2="${P(1,o2,60).split(',')[1]}" stroke="#d97706" stroke-width="3.5"/>`;
    arrows = `<path d="M210,55 L155,105 M154,98 L154,106 L162,105" stroke="#94a3b8" stroke-width="2" fill="none"/><path d="M235,66 L290,42 M283,41 L291,42 L287,49" stroke="#94a3b8" stroke-width="2" fill="none"/>`;
  } else {
    const v = isEaves ? 0.0 : 0.5;
    const d1 = P(o1, v, 14).split(","), d2 = P(o2, v, 14).split(","), dm = P(0.5, v, 24).split(",");
    dimLine = `<line x1="${d1[0]}" y1="${d1[1]}" x2="${d2[0]}" y2="${d2[1]}" stroke="#059669" stroke-width="1.8"/><text x="${dm[0]}" y="${dm[1]}" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">L = ${L.toFixed(1).replace(".", sep)} m</text>`;
    activeWall = `
      <polygon points="${P(0,v,0)} ${P(1,v,0)} ${P(1,v,82)} ${P(0,v,82)}" fill="#059669" fill-opacity="0.28" stroke="#059669" stroke-width="1.6"/>
      <polygon points="${P(0,v+wt,82)} ${P(1,v+wt,82)} ${P(1,v,82)} ${P(0,v,82)}" fill="#059669" fill-opacity="0.48"/>
      <polygon points="${P(o1,v,0)} ${P(o2,v,0)} ${P(o2,v,60)} ${P(o1,v,60)}" fill="var(--surface)" stroke="#059669" stroke-width="1.5"/>
      <polygon points="${P(o2,v,0)} ${P(o2,v+wt,0)} ${P(o2,v+wt,60)} ${P(o2,v,60)}" fill="#059669" fill-opacity="0.4"/>
      <line x1="${P(o1-0.02,v,63).split(',')[0]}" y1="${P(o1-0.02,v,63).split(',')[1]}" x2="${P(o2+0.02,v,63).split(',')[0]}" y2="${P(o2+0.02,v,63).split(',')[1]}" stroke="#059669" stroke-width="6"/>
      <line x1="${P(o1,v,0).split(',')[0]}" y1="${P(o1,v,0).split(',')[1]}" x2="${P(o1,v,60).split(',')[0]}" y2="${P(o1,v,60).split(',')[1]}" stroke="#d97706" stroke-width="3.5"/>
      <line x1="${P(o2,v,0).split(',')[0]}" y1="${P(o2,v,0).split(',')[1]}" x2="${P(o2,v,60).split(',')[0]}" y2="${P(o2,v,60).split(',')[1]}" stroke="#d97706" stroke-width="3.5"/>`;
    if (isEaves) {
      arrows = `<path d="M122,95 L122,126 M117,120 L122,127 L127,120" stroke="#ef4444" stroke-width="2.5" fill="none"/><path d="M168,115 L168,146 M163,140 L168,147 L173,140" stroke="#ef4444" stroke-width="2.5" fill="none"/>`;
    } else if (wallType === "point_post" || hasPoint) {
      arrows = `<path d="M220,52 L220,116 M214,108 L220,117 L226,108" stroke="#ef4444" stroke-width="3.5" fill="none"/><path d="M185,90 L185,112" stroke="#ef4444" stroke-width="1.8" fill="none"/><path d="M255,120 L255,142" stroke="#ef4444" stroke-width="1.8" fill="none"/>`;
    } else if (wallType === "heart_no_roof") {
      arrows = `<path d="M195,88 L195,112 M190,106 L195,113 L200,106" stroke="#ef4444" stroke-width="2.5" fill="none"/><path d="M245,110 L245,134 M240,128 L245,135 L250,128" stroke="#ef4444" stroke-width="2.5" fill="none"/><path d="M195,48 L145,88 M144,81 L144,89 L152,88" stroke="#94a3b8" stroke-width="1.6" fill="none"/><path d="M245,48 L295,88 M288,88 L296,89 L295,81" stroke="#94a3b8" stroke-width="1.6" fill="none"/>`;
    } else {
      arrows = `<path d="M195,52 L195,112 M190,106 L195,113 L200,106" stroke="#ef4444" stroke-width="2.5" fill="none"/><path d="M245,74 L245,134 M240,128 L245,135 L250,128" stroke="#ef4444" stroke-width="2.5" fill="none"/>`;
    }
  }
  svg.innerHTML = `${slab}${backOuterWalls}${roof}${floor}${activeWall}${dimLine}${frontOuterWalls}<g class="pulse-arrow">${arrows}</g>`;
}


function drawStatics2D(L, qd, Pd, Md, Vd, maxDefl, sys, sep) {
  const svg = document.getElementById("diagSvg");
  const xL = 70, xR = 370, yB = 115, xM = (xL + xR) / 2;
  let udl = "";
  for (let x = xL; x <= xR; x += 30) {
    udl += `<line x1="${x}" y1="${yB-36}" x2="${x}" y2="${yB-6}" stroke="#ef4444" stroke-width="1.6"/>`;
    udl += `<polygon points="${x-3},${yB-10} ${x+3},${yB-10} ${x},${yB-4}" fill="#ef4444"/>`;
  }
  const pX = sys === "cantilever" ? xR : xM;
  const pt = Pd > 0
    ? `<line x1="${pX}" y1="${yB-64}" x2="${pX}" y2="${yB-6}" stroke="#dc2626" stroke-width="3"/><polygon points="${pX-5},${yB-12} ${pX+5},${yB-12} ${pX},${yB-4}" fill="#dc2626"/><text x="${pX}" y="${yB-69}" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">P_d = ${Pd.toFixed(1).replace(".", sep)} kN</text>`
    : "";
  const sup = sys === "cantilever"
    ? `<rect x="${xL-8}" y="${yB-24}" width="8" height="48" fill="#64748b"/><text x="${xL}" y="${yB+38}" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">R_d = ${Vd.toFixed(1).replace(".", sep)} kN</text>`
    : `<polygon points="${xL},${yB+3} ${xL-9},${yB+18} ${xL+9},${yB+18}" fill="#d97706"/><polygon points="${xR},${yB+3} ${xR-9},${yB+18} ${xR+9},${yB+18}" fill="#d97706"/><text x="${xL}" y="${yB+34}" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">R_A = ${Vd.toFixed(1).replace(".", sep)} kN</text><text x="${xR}" y="${yB+34}" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">R_B = ${Vd.toFixed(1).replace(".", sep)} kN</text>`;
  const yM = 195;
  const mom = sys === "cantilever"
    ? `<path d="M ${xL},${yM} Q ${xM},${yM+12} ${xR},${yM} L ${xL},${yM} Z" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="2"/><line x1="${xL}" y1="${yM}" x2="${xL}" y2="${yM+48}" stroke="#059669" stroke-width="2"/><text x="${xL+6}" y="${yM+44}" font-size="11" font-weight="700" fill="#059669">M_max = ${Md.toFixed(1).replace(".", sep)} kNm</text>`
    : `<path d="M ${xL},${yM} Q ${xM},${yM+92} ${xR},${yM}" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="2"/><text x="${xM}" y="${yM+58}" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">M_d = ${Md.toFixed(1).replace(".", sep)} kNm</text>`;
  svg.innerHTML = `<line x1="${xL}" y1="${yB-36}" x2="${xR}" y2="${yB-36}" stroke="#ef4444" stroke-width="1.8"/>${udl}${pt}<text x="${xM}" y="${yB-43}" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">q_d = ${qd.toFixed(1).replace(".", sep)} kN/m</text><line x1="${xL}" y1="${yB}" x2="${xR}" y2="${yB}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>${sup}<text x="${xM}" y="${yB+20}" text-anchor="middle" font-size="11" fill="#059669" font-weight="700">Spännvidd L = ${L.toFixed(1).replace(".", sep)} m (Krav δ ≤ ${maxDefl.toFixed(1).replace(".", sep)} mm)</text><line x1="${xL}" y1="${yM}" x2="${xR}" y2="${yM}" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 3"/>${mom}`;
}


function renderFullCalc({ L, gk, qk, pk_g, pk_q, qd, Pd, q_sls, q_qp, Md, Vd, maxDefl, deflRatio, sys, calcMeta, chosen, sep }) {
  const f = (n, d = 2) => n.toFixed(d).replace(".", sep);
  const items = [chosen.bestC24, chosen.bestGL, chosen.bestHEA, chosen.bestIPE].filter(Boolean).map(b =>
    `<li><strong>${b.name}:</strong> W_y = ${Math.round(b.Wy/1000)} cm³, I_y = ${Math.round(b.Iy/1e4)} cm⁴ • Böjspänning σ = ${f(b.sigma,1)} ≤ ${f(b.fmd,1)} MPa • Nedböjning = ${f(b.w_inst,1)} + ${f(b.w_creep,1)} = <strong>${f(b.w_fin,1)} mm</strong> (Utnyttjande: <strong>${Math.round(b.util*100)}%</strong>)</li>`
  ).join("");
  const sigmaPerp = (Vd * 1000) / (chosen.studs * 45 * 95);
  const h1 = `<h4>1. Lastnedräkning (SS-EN 1991-1-1 & 1-3)</h4><ul><li>Spännvidd L = <strong>${f(L, 1)} m</strong> (fri öppning mellan upplag) • System: <strong>${sys === "cantilever" ? "Konsolbalk" : "Fritt upplagd balk"}</strong></li>${calcMeta.trib > 0 ? `<li>Lastbredd b_last = <strong>${f(calcMeta.trib, 1)} m</strong> • Snözon s_k = <strong>${f(calcMeta.snow, 1)} kN/m²</strong> (formfaktor μ = ${f(calcMeta.mu, 2)})</li>` : ""}<li>Permanent last: g_k = <strong>${f(gk)} kN/m</strong> ${pk_g > 0 ? `(G_k = ${f(pk_g)} kN)` : ""} • Variabel last: q_k = <strong>${f(qk)} kN/m</strong> ${pk_q > 0 ? `(Q_k = ${f(pk_q)} kN)` : ""}</li></ul>`;
  const h2 = `<h4>2. Lastkombinationer & Snittkrafter (SS-EN 1990 & EKS 12)</h4><ul><li>Brottgräns (ULS, SK2, γ_d = 0,91): q_d = 0,91 · (1,35·${f(gk)} + 1,5·${f(qk)}) = <strong>${f(qd)} kN/m</strong> ${Pd > 0 ? `• P_d = <strong>${f(Pd)} kN</strong>` : ""}</li><li>Bruksgräns (SLS): Karakteristisk = <strong>${f(q_sls)} kN/m</strong> • Kvasipermanent (ψ_2 = 0,3) = <strong>${f(q_qp)} kN/m</strong></li><li>Böjmoment M_d = <strong>${f(Md)} kNm</strong> • Upplagsreaktion R_d = <strong>${f(Vd)} kN</strong> (ca ${Math.round(Vd * 102)} kg/sida) • Krav (L/${deflRatio}): ≤ <strong>${f(maxDefl, 1)} mm</strong></li></ul>`;
  const h3 = `<h4>3. Jämförande tvärsnittskontroll (SS-EN 1993-1-1 & 1995-1-1)</h4><ul>${items}</ul>`;
  const h4 = `<h4>4. Upplag, Sylltryck & Källor</h4><ul><li>Upplagsreglar: <strong>${chosen.studs} st 45×95 C24</strong> per sida • Sylltryck: σ_c,90,d = <strong>${f(sigmaPerp, 2)} MPa</strong> ≤ k_c,90·f_c,90,d (<strong>2,31 MPa</strong>)</li><li>Källor: Boverket EKS 12 (BFS 2022:4), Eurokod 0/1/3/5 (SS-EN 1990–1995), Svenskt Trä (Limträhandboken/TräGuiden) & Stålbyggnadsinstitutet (SBI).</li></ul>`;
  document.getElementById("fullCalcBody").innerHTML = h1 + h2 + h3 + h4;
}


function renderGlossary() {
  const g1 = `<li><strong>Spännvidd (L):</strong> Det fria avståndet i meter mellan upplagsreglarna på vardera sidan av öppningen (alltså själva hålets bredd där balken hänger fritt).</li><li><strong>kN (kilonewton):</strong> Enhet för kraft/tyngd. <strong>1 kN ≈ 100 kg</strong> (exakt 102 kg). 10 kN motsvarar ca 1 000 kg (1 ton) per sida.</li><li><strong>kN/m & kN/m²:</strong> Linjelast (tyngd per meter balk) respektive ytlast (tyngd per kvadratmeter golv/tak).</li>`;
  const g2 = `<li><strong>Samverkan (hopskruvade reglar):</strong> Två reglar bredvid varandra (t.ex. 2 st 45×220 C24) bär tillsammans endast om båda belastas jämnt och skruvas ihop (c/c 300 mm i sicksack). Stapla aldrig reglar på höjden utan konstruktionslimning.</li><li><strong>Upplagsreglar:</strong> Pelarna under balkändarna. Den inre regeln kapas så balken vilar rakt på ändträet, medan den yttre går hela vägen upp och stagar öppningen.</li><li><strong>Snözon (s_k) & Formfaktor (μ):</strong> Boverkets marksnölast för kommunen (1,0–5,5 kN/m²) multiplicerat med formfaktorn μ beroende på taklutning.</li>`;
  const g3 = `<li><strong>g_k, q_k, q_d, M_d & R_d:</strong> Permanent last, variabel last, dimensionerande last (säkerhetsfaktor 1,35/1,5), böjmoment (kNm) och upplagsreaktion (kN).</li><li><strong>Nedböjning (L/300) & Krypning (k_def):</strong> Max svikt på mitten (på 3 m öppning är L/300 = 10 mm) inkl. långtidssättning i trä.</li><li><strong>C24 / GL30c / HEA / IPE:</strong> Konstruktionsvirke (C24), limträ (GL30c) samt stålprofiler i S355 (HEA har bred fläns och lägre höjd; IPE är smäckrare).</li><li><strong>Sidostagning:</strong> Att balkens överkant hålls fast i sidled av bjälklaget så att den inte kan vippa.</li>`;
  document.getElementById("glossaryBody").innerHTML = `<ul>${g1}${g2}${g3}</ul>`;
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.onclick = () => applyTheme(currentTheme === "light" ? "dark" : "light");
  document.querySelectorAll(".lang-btn").forEach((btn) => { btn.onclick = () => applyLang(btn.dataset.lang); });
  document.getElementById("btn-adv").addEventListener("click", toggleAdv);
  document.getElementById("btn-view-3d").addEventListener("click", () => setDiagView("3d"));
  document.getElementById("btn-view-2d").addEventListener("click", () => setDiagView("2d"));
  ["span", "houseWidth", "gk", "qk", "pk"].forEach((id) => document.getElementById(id).addEventListener("input", update));
  ["wallType", "roofType", "upperFloor", "snowZone", "deflLimit", "supportCase"].forEach((id) => document.getElementById(id).addEventListener("change", update));
  applyLang(currentLang);
});
