import { POINTS } from "./referentiel.js";
import {
  ONGLETS, AVEC_MC, REPONSES, E1, E1D, E3, PHOTOS_GENERALES, PHOTOS_TABLEAU, PRESETS, EQUIPEMENTS, POINTS_PIECE,
  MENTION_NON_EXHAUSTIVE, JUSTIFS_NV, SEUIL_CPP_OHM, seuilTerre, correspond, pointsDuSousOnglet, repartition,
} from "./onglets.js";
import * as db from "./db.js";
import { exporterZip, ficheRecopie, remarquePoint } from "./export.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PT = new Map(POINTS.map((p) => [p.index, p]));
const PTS = POINTS.filter((p) => !p.titre);
const parCode = (c) => PTS.find((p) => p.code === c);
const uid = () => crypto.randomUUID();
const PIECES_TYPES = ["Entrée", "Séjour", "Salon", "Cuisine", "Chambre", "Salle de bain", "Salle d'eau", "WC", "Couloir",
  "Dégagement", "Bureau", "Buanderie", "Cellier", "Garage", "Cave", "Combles", "Extérieur"];
const PHRASES_E2 = [
  "Présence de mobilier dans le logement : toute l'installation n'est pas visible.",
  "En raison de l'encombrement de certaines pièces lors de l'intervention, l'ensemble des éléments de l'installation n'a pu être contrôlé.",
  "Certaines parties de l'installation électrique n'ont pas pu être vérifiées sans démontage ou dépose.",
  "Le tableau électrique est manifestement non démontable.",
  "L'installation n'était pas alimentée en électricité le jour de la visite.",
];
const MODES = { types: "Libellés types", libre: "Texte libre", dictee: "Dictée" };

const REPART = repartition(POINTS);
const ORPHELINS = PTS.filter((p) => !REPART.has(p.index));
if (ORPHELINS.length) console.warn("Points sans écran :", ORPHELINS.map((p) => p.code));

const reglages = {
  get mode() { return localStorage.getItem("modeAnomalie") || "types"; },
  set mode(v) { localStorage.setItem("modeAnomalie", v); },
  get mention() { return localStorage.getItem("mention") !== "0"; },
  set mention(v) { localStorage.setItem("mention", v ? "1" : "0"); },
};

const etat = { vue: "accueil", d: null, onglet: "rens", sous: null, piece: null, urls: new Map() };
const app = $("#app");

// ---------- données ----------
let minuterie;
function sauver() {
  clearTimeout(minuterie);
  minuterie = setTimeout(() => db.enregistrerDossier(etat.d), 300);
}

function nouveauDossier(numero, type) {
  const d = {
    version: 2, id: uid(), numero, cree: new Date().toISOString(),
    date: new Date().toISOString().slice(0, 10), operateur: localStorage.getItem("operateur") || "",
    rens: { type_batiment: type, alimentee: true, annee_construction: "", annee_installation: "> 15 ans", distributeur: "Enedis", num_compteur: "" },
    mesures: { ddr: [], terre: "", terre_statut: "", cpp: "", cpp_statut: "" },
    equipements: {}, pieces: [], tableaux: [{ id: uid(), nom: "Tableau 1", localisation: "" }],
    points: {}, constat: { e1: [], e1_precision: "", e1d: [], libre: "", e3: [] }, photos: [],
  };
  appliquerEquipementsDefaut(d);
  return d;
}

// Mise à niveau des dossiers créés avec la première version.
function migrer(d) {
  d.pieces ||= [];
  d.tableaux ||= [{ id: uid(), nom: "Tableau 1", localisation: "" }];
  d.equipements ||= {};
  for (const p of d.photos) {
    if (!p.indexes) p.indexes = p.index != null ? [p.index] : [];
    delete p.index;
  }
  d.version = 2;
  return d;
}

const st = (idx) => (etat.d.points[idx] ||= {});
function poser(idx, r, { auto = false } = {}) {
  const s = st(idx);
  s.r = r;
  if (auto) s.auto = true; else delete s.auto;
  delete s.preset;
}
const lieux = (s) => [...(s.pieces || []), ...(s.piece ? [s.piece] : [])];
const nomPiece = (id) => etat.d.pieces.find((p) => p.id === id)?.nom || "";

function appliquerPreset(def, d = etat.d, { seulementVides = false, marquer = false } = {}) {
  let cibles;
  if (def.valeurs) cibles = Object.entries(def.valeurs).map(([c, v]) => [parCode(c), v]);
  else cibles = PTS.filter((p) => (def.rubriques || []).includes(p.rubrique) || (def.prefixes || []).some((x) => correspond(p.code, x))).map((p) => [p, def.val]);
  for (const [p, v] of cibles) {
    if (!p) continue;
    const s = (d.points[p.index] ||= {});
    if (seulementVides && s.r) continue;
    s.r = v; delete s.auto;
    if (marquer) s.preset = true;
  }
}

function appliquerEquipementsDefaut(d) {
  for (const e of EQUIPEMENTS) {
    d.equipements[e.id] = e.defaut[d.rens.type_batiment] ?? false;
    if (!d.equipements[e.id]) appliquerPreset(PRESETS[e.preset][0], d, { seulementVides: true, marquer: true });
  }
}

// Conformité déduite des mesures : ne remplace jamais une réponse saisie à la main.
function deduire() {
  const d = etat.d, m = d.mesures;
  const auto = (code, r) => {
    const p = parCode(code), s = st(p.index);
    if (s.r && !s.auto) return;
    if (r == null) { if (s.auto) { delete s.r; delete s.auto; } return; }
    poser(p.index, r, { auto: true });
    if (r === "non" && !s.anomalie && p.anomalies) s.anomalie = p.anomalies[0];
  };
  const num = (v) => (v === "" || v == null ? null : Number(String(v).replace(",", ".")));
  const seuil = seuilTerre(m.ddr), rt = num(m.terre);
  auto("B3.3.1 d", m.terre_statut === "non_mesure" || rt == null || seuil == null ? null : rt <= seuil ? "oui" : "non");
  const rc = num(m.cpp);
  auto("B3.3.5 d", m.cpp_statut === "non_mesure" || rc == null ? null : rc <= SEUIL_CPP_OHM ? "oui" : "non");
  auto("B2.3.1 f", m.ddr.length ? (Math.max(...m.ddr) <= 650 ? "oui" : "non") : null);
}

// ---------- accueil ----------
async function afficherAccueil() {
  etat.vue = "accueil"; etat.d = null;
  const liste = await db.listerDossiers();
  app.innerHTML = `
  <header class="barre"><h1>⚡ Diag élec</h1></header>
  <main class="contenu">
    <form id="f-nouveau" class="carte">
      <h2>Nouveau diagnostic</h2>
      <label>N° de dossier Liciel<input name="numero" required placeholder="ex. 26_IMO_0000" autocomplete="off"></label>
      <div class="seg seg-2">
        <label><input type="radio" name="type" value="Appartement" checked><span>Appartement</span></label>
        <label><input type="radio" name="type" value="Maison individuelle"><span>Maison</span></label>
      </div>
      <button class="btn principal">Commencer</button>
    </form>
    <h2 class="titre-liste">Diagnostics sur ce téléphone</h2>
    ${liste.length ? liste.map((d) => {
      const n = PTS.filter((p) => d.points[p.index]?.r).length;
      return `<div class="carte dossier" data-id="${d.id}">
        <div><b>${esc(d.numero)}</b> · ${esc(d.rens.type_batiment)}<br><small>${esc(d.date)} · ${n}/${PTS.length} points · ${d.photos.length} photos${d.exporte ? " · exporté" : ""}</small></div>
        <div class="actions"><button class="btn" data-act="ouvrir">Ouvrir</button><button class="btn danger" data-act="suppr">Suppr.</button></div>
      </div>`;
    }).join("") : `<p class="vide">Aucun diagnostic pour l'instant.</p>`}
    <div class="carte" id="reglages">
      <h2>Réglages</h2>
      <label class="etiquette">Saisie des anomalies (à tester)</label>
      <div class="seg seg-3">${Object.entries(MODES).map(([k, t]) => `<label><input type="radio" name="mode" value="${k}" ${reglages.mode === k ? "checked" : ""}><span>${t}</span></label>`).join("")}</div>
      <label class="case"><input type="checkbox" id="mention" ${reglages.mention ? "checked" : ""}> <span>Ajouter aux anomalies localisées : « ${esc(MENTION_NON_EXHAUSTIVE)} »</span></label>
    </div>
    <p class="pied">Les données restent sur ce téléphone. Exporte à la fin de chaque visite.</p>
  </main>`;
  $("#f-nouveau").onsubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const d = nouveauDossier(f.get("numero").trim(), f.get("type"));
    await db.enregistrerDossier(d);
    ouvrirDossier(d.id);
  };
  $("#reglages").onchange = (e) => {
    if (e.target.name === "mode") reglages.mode = e.target.value;
    if (e.target.id === "mention") reglages.mention = e.target.checked;
  };
  app.querySelectorAll(".dossier").forEach((el) => el.onclick = async (e) => {
    const act = e.target.dataset.act;
    if (act === "ouvrir") ouvrirDossier(el.dataset.id);
    if (act === "suppr" && confirm("Supprimer définitivement ce diagnostic et ses photos de ce téléphone ?")) {
      await db.supprimerDossier(el.dataset.id); afficherAccueil();
    }
  });
}

async function ouvrirDossier(id) {
  etat.d = migrer(await db.lireDossier(id));
  etat.vue = "dossier"; etat.onglet = "rens"; etat.sous = null; etat.piece = etat.d.pieces[0]?.id || null;
  afficherDossier();
}

// ---------- dossier ----------
const ongletCourant = () => ONGLETS.find((o) => o.id === etat.onglet);
function sousCourant() {
  const o = ongletCourant();
  if (!o.sous) return null;
  return o.sous.find((s) => s.id === etat.sous) || o.sous[0];
}
const avancement = (points) => [points.filter((p) => etat.d.points[p.index]?.r).length, points.length];

function afficherDossier(garderScroll = false) {
  const d = etat.d, o = ongletCourant(), s = sousCourant();
  const y = window.scrollY;
  app.innerHTML = `
  <header class="barre">
    <button class="btn icone" data-act="accueil" aria-label="Retour">‹</button>
    <h1>${esc(d.numero)}</h1><span class="prog">${avancement(PTS).join("/")}</span>
  </header>
  <nav class="onglets">${ONGLETS.map((x) => {
    let badge = "";
    if (x.sous) { const [a, b] = avancement(x.sous.flatMap((ss) => pointsDuSousOnglet(POINTS, ss))); badge = a === b ? " ✓" : ""; }
    return `<button class="${x.id === o.id ? "actif" : ""}" data-onglet="${x.id}">${esc(x.titre)}${badge}</button>`;
  }).join("")}</nav>
  ${o.sous ? `<nav class="sous">${o.sous.map((x) => {
    const pts = pointsDuSousOnglet(POINTS, x);
    const compte = pts.length ? ` <small>${avancement(pts).join("/")}</small>` : x.type === "tableaux" ? ` <small>${d.tableaux.length}</small>` : "";
    return `<button class="${x.id === s.id ? "actif" : ""}" data-sous="${x.id}">${esc(x.titre)}${compte}</button>`;
  }).join("")}</nav>` : ""}
  <main class="contenu" id="contenu">${contenu(o, s)}</main>
  ${o.sous && s.type !== "tableaux" ? `<footer class="pied-fixe">
    <button class="btn" data-act="tout" data-val="oui">Reste → Oui</button>
    <button class="btn" data-act="tout" data-val="so">Reste → SO</button>
    <button class="btn principal" data-act="suivant">Suivant ›</button></footer>` : o.sous ? `<footer class="pied-fixe un"><button class="btn principal" data-act="suivant">Suivant ›</button></footer>` : ""}
  <datalist id="lieux">${[...d.pieces.map((p) => p.nom), ...d.tableaux.map((t) => t.nom), ...PIECES_TYPES].map((p) => `<option value="${esc(p)}">`).join("")}</datalist>`;
  hydraterPhotos(app);
  window.scrollTo(0, garderScroll ? y : 0);
}

function contenu(o, s) {
  if (o.type === "renseignements") return ecranRenseignements();
  if (o.type === "constatations") return ecranConstatations();
  if (o.type === "resume") return ecranResume();
  if (o.type === "pieces") return ecranPieces();
  if (s.type === "tableaux") return ecranTableaux();
  let h = "";
  if (PRESETS[s.id]) h += `<div class="presets">${PRESETS[s.id].map((p, i) => `<button class="btn rapide" data-act="preset" data-val="${i}">⚡ ${esc(p.label)}</button>`).join("")}</div>`;
  if (s.mesures?.includes("ddr")) h += blocDDR();
  if (s.mesures?.includes("terre")) h += blocMesure("terre", "Résistance de la prise de terre", "Mesure Terre");
  if (s.mesures?.includes("cpp")) h += blocMesure("cpp", "Continuité du conducteur principal de protection (CPP)", "Mesure CPP");
  let pts = pointsDuSousOnglet(POINTS, s);
  if (s.b11a) { pts = pts.filter((p) => !p.code.startsWith("B11 a")); h += blocB11a(); }
  let rub = null;
  for (const p of pts) {
    if (p.rubrique !== rub) { rub = p.rubrique; const t = POINTS.find((x) => x.titre && x.rubrique === rub); h += `<h2 class="rub">${esc(rub)} ${esc(t?.libelle)}</h2>`; }
    h += cartePoint(p);
  }
  return h;
}

// Zone de saisie de la remarque selon le mode choisi (libellés, libre, dictée).
function saisieRemarque(p, s) {
  const nv = s.r === "nv";
  const choix = nv ? JUSTIFS_NV : p.anomalies || [];
  const mode = reglages.mode;
  return `${mode === "types" && choix.length ? `<select data-act="suggestion"><option value="">${nv ? "Justification type…" : "Libellé type…"}</option>${choix.map((a, i) => `<option value="${i}">${esc(a.slice(0, 90))}${a.length > 90 ? "…" : ""}</option>`).join("")}</select>` : ""}
    <div class="ligne-dictee">
      <textarea data-champ="anomalie" rows="3" placeholder="${nv ? "Justification obligatoire (pourquoi non vérifiable)" : "Anomalie ; recommandation"}" class="${nv && !s.anomalie ? "requis" : ""}">${esc(s.anomalie)}</textarea>
      ${mode === "dictee" ? `<button class="btn micro" data-act="dicter" aria-label="Dicter">🎤</button>` : ""}
    </div>`;
}

function chipsLieux(s) {
  const d = etat.d, sel = s.pieces || [];
  const noms = [...d.tableaux.map((t) => t.nom), ...d.pieces.map((p) => p.nom)];
  return `<div class="chips">${noms.map((n) => `<button class="chip ${sel.includes(n) ? "on" : ""}" data-act="lieu" data-val="${esc(n)}">${esc(n)}</button>`).join("")}</div>
    <input data-champ="piece" list="lieux" placeholder="Autre localisation" value="${esc(s.piece)}">`;
}

function cartePoint(p) {
  const s = etat.d.points[p.index] || {};
  const choix = ["oui", "non", ...(AVEC_MC.includes(p.code) ? ["non_mc"] : []), "nv", "so"];
  const photos = etat.d.photos.filter((x) => x.indexes.includes(p.index));
  const estNon = s.r === "non" || s.r === "non_mc";
  return `<div class="carte pt r-${s.r || "vide"}" data-idx="${p.index}">
    <div class="pt-tete"><span class="code">${esc(p.code)}</span> ${esc(p.libelle)}${s.auto ? ` <span class="badge">auto (mesure)</span>` : ""}</div>
    <div class="seg seg-${choix.length}">${choix.map((c) =>
      `<button class="rep ${c} ${s.r === c ? "on" : ""}" data-act="rep" data-val="${c}">${REPONSES[c].court}</button>`).join("")}</div>
    ${estNon || s.r === "nv" ? `<div class="anomalie">
      ${saisieRemarque(p, s)}
      ${estNon ? chipsLieux(s) : ""}
      ${s.r === "non_mc" ? `<textarea data-champ="mc" rows="2" placeholder="Mesure compensatoire">${esc(s.mc || (p.mesures_compensatoires || [])[0] || "")}</textarea>` : ""}
      ${estNon && lieux(s).length && reglages.mention ? `<small class="apercu">Imprimé : ${esc(remarquePoint(s, true))}</small>` : ""}
    </div>` : ""}
    <div class="pt-bas">
      <input class="note" data-champ="note" placeholder="Note (non imprimée)" value="${esc(s.note)}">
      ${photos.map((x) => `<img class="vignette" data-photo="${x.id}" alt="">`).join("")}
      ${boutonPhoto({ index: p.index })}
    </div>
  </div>`;
}

function boutonPhoto(attrs, libelle = "📷") {
  const a = Object.entries(attrs).filter(([, v]) => v != null && v !== "").map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ");
  return `<label class="btn photo">${libelle}<input type="file" accept="image/*" capture="environment" data-act="photo" ${a} hidden></label>`;
}
const vignettes = (filtre) => etat.d.photos.filter(filtre).map((x) => `<img class="vignette" data-photo="${x.id}" alt="">`).join("");

function blocDDR() {
  const m = etat.d.mesures;
  return `<div class="carte mesure"><b>Sensibilité du ou des DDR</b>
    <div class="chips">${[30, 300, 500, 650, 1000].map((v) => `<button class="chip ${m.ddr.includes(v) ? "on" : ""}" data-act="ddr" data-val="${v}">${v} mA</button>`).join("")}</div>
    <small>Plusieurs choix possibles (ex. 500 mA + 30 mA). Sert au seuil de la prise de terre et à B2.3.1 f.</small></div>`;
}

function blocMesure(cle, titre, titrePhoto) {
  const m = etat.d.mesures, nm = m[cle + "_statut"] === "non_mesure";
  let verdict = "";
  const v = Number(String(m[cle]).replace(",", "."));
  if (!nm && m[cle] !== "" && !Number.isNaN(v)) {
    const seuil = cle === "terre" ? seuilTerre(m.ddr) : SEUIL_CPP_OHM;
    verdict = seuil == null ? `<p class="info">Indique la sensibilité du DDR (onglet Tableaux > Différentiel) pour calculer le seuil.</p>`
      : `<p class="${v <= seuil ? "ok" : "alerte"}">${v} Ω ${v <= seuil ? "≤" : ">"} ${Math.round(seuil * 100) / 100} Ω : ${v <= seuil ? "conforme" : "non conforme"} (${cle === "terre" ? "B3.3.1 d, 50 V / IΔn" : "B3.3.5 d"}).</p>`;
  }
  return `<div class="carte mesure"><b>${esc(titre)}</b>
    <div class="ligne">${vignettes((x) => x.titre === titrePhoto)}${boutonPhoto({ titre: titrePhoto }, "📷 Photo du Metrel")}</div>
    <div class="ligne"><input type="number" inputmode="decimal" step="0.01" min="0" data-mesure="${cle}" value="${esc(m[cle])}" ${nm ? "disabled" : ""} placeholder="valeur"> <span>Ω</span>
    <label class="case"><input type="checkbox" data-act="non-mesure" data-val="${cle}" ${nm ? "checked" : ""}> Non mesuré</label></div>
    ${verdict}</div>`;
}

function blocB11a() {
  const a1 = etat.d.points[parCode("B11 a1").index]?.r, a2 = etat.d.points[parCode("B11 a2").index]?.r;
  const v = a1 === "oui" ? "toute" : a2 === "oui" ? "partielle" : a1 === "non" && a2 === "non" ? "absent" : "";
  const opt = [["toute", "Protégeant toute l'installation"], ["partielle", "Protection partielle"], ["absent", "Absent"]];
  return `<div class="carte mesure"><b>B11 a Différentiel(s) à haute sensibilité ≤ 30 mA</b>
    <div class="seg seg-3">${opt.map(([k, t]) => `<button class="rep ${v === k ? "on oui" : ""}" data-act="b11a" data-val="${k}">${t}</button>`).join("")}</div></div>`;
}

function ecranRenseignements() {
  const d = etat.d, r = d.rens;
  const champ = (cle, label, extra = "") => `<label>${label}<input data-rens="${cle}" value="${esc(r[cle])}" ${extra}></label>`;
  return `<div class="carte formulaire">
    <label>N° dossier Liciel<input data-dos="numero" value="${esc(d.numero)}"></label>
    <label>Date de visite<input type="date" data-dos="date" value="${esc(d.date)}"></label>
    <label>Opérateur (initiales)<input data-dos="operateur" value="${esc(d.operateur)}"></label>
    <label>Type de bâtiment<select data-rens="type_batiment">${["Appartement", "Maison individuelle"].map((t) => `<option ${r.type_batiment === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <label>Installation alimentée<select data-rens="alimentee"><option value="true" ${r.alimentee !== false ? "selected" : ""}>OUI</option><option value="false" ${r.alimentee === false ? "selected" : ""}>NON</option></select></label>
    ${champ("annee_construction", "Année de construction", 'list="l-annee-c" placeholder="< 1949, 1975…"')}
    ${champ("annee_installation", "Année de l'installation", 'list="l-annee-i"')}
    ${champ("distributeur", "Distributeur", 'list="l-distrib"')}
    ${champ("num_compteur", "N° de compteur / PDL", 'list="l-compteur"')}
  </div>
  <datalist id="l-annee-c"><option value="< 1949"><option value="< 1997"></datalist>
  <datalist id="l-annee-i"><option value="> 15 ans"><option value="< 15 ans"><option value="Inconnue"></datalist>
  <datalist id="l-distrib"><option value="Enedis"><option value="Engie"><option value="EDF"></datalist>
  <datalist id="l-compteur"><option value="Voir photo compteur"><option value="Numéro non identifiable"><option value="Compteur non accessible"><option value="Compteur absent"></datalist>
  <div class="carte"><h2>Équipements présents</h2>
    <small>Décocher met les points concernés en Sans objet (sans toucher à ce qui est déjà saisi).</small>
    ${EQUIPEMENTS.map((e) => `<label class="case"><input type="checkbox" data-equipement="${e.id}" ${d.equipements[e.id] ? "checked" : ""}> <span>${esc(e.label)}</span></label>`).join("")}
  </div>
  <h2 class="rub">Photos générales</h2>
  ${PHOTOS_GENERALES.map((g) => `<div class="carte ligne-photo"><span>${esc(g.titre)}${g.obligatoire ? " *" : ""}${g.aide ? ` <small>(${esc(g.aide)})</small>` : ""}</span>
    ${vignettes((x) => x.titre === g.titre && !x.tableauId)}${boutonPhoto({ titre: g.titre })}</div>`).join("")}
  <p class="pied">* photo attendue. Les photos de tableau sont dans Tableaux > Tableaux et photos.</p>`;
}

function ecranTableaux() {
  const d = etat.d;
  return d.tableaux.map((t, i) => `<div class="carte tableau" data-tableau="${t.id}">
    <div class="ligne"><input data-tab="nom" value="${esc(t.nom)}" placeholder="Nom">${d.tableaux.length > 1 ? `<button class="btn danger" data-act="suppr-tableau">Suppr.</button>` : ""}</div>
    <input data-tab="localisation" list="lieux" value="${esc(t.localisation)}" placeholder="Localisation (ex. Entrée)">
    ${PHOTOS_TABLEAU.map((g) => {
      const ph = d.photos.filter((x) => x.tableauId === t.id && x.slot === g.cle);
      return `<div class="ligne-photo"><span>${esc(g.titre)}${g.multiple ? ` <small>(${ph.length})</small>` : ""}${g.aide ? `<br><small>${esc(g.aide)}</small>` : ""}</span>
        ${ph.map((x) => `<img class="vignette" data-photo="${x.id}" alt="">`).join("")}
        ${g.multiple || !ph.length ? boutonPhoto({ tableau: t.id, slot: g.cle, titre: g.multiple ? `${t.nom} - ${g.titre} ${ph.length + 1}` : `${t.nom} - ${g.titre}` }) : ""}</div>`;
    }).join("")}
  </div>`).join("") + `<button class="btn large" data-act="ajout-tableau">+ Ajouter un tableau</button>
  <p class="pied">Analyse automatique des sections de câbles depuis les photos de rangée : prévue (voir ROADMAP.md).</p>`;
}

function ecranPieces() {
  const d = etat.d;
  const piece = d.pieces.find((p) => p.id === etat.piece);
  let h = `<div class="carte"><h2>Pièces visitées</h2>
    <div class="chips">${d.pieces.map((p) => {
      const n = PTS.filter((x) => (d.points[x.index]?.pieces || []).includes(p.nom)).length;
      return `<button class="chip ${p.id === etat.piece ? "on" : ""}" data-act="choisir-piece" data-val="${p.id}">${esc(p.nom)}${n ? ` ⚠${n}` : ""}</button>`;
    }).join("")}</div>
    <div class="ligne"><input id="nouvelle-piece" list="types-pieces" placeholder="Ajouter une pièce (ex. Chambre)"><button class="btn principal" data-act="ajout-piece">+</button></div>
    <datalist id="types-pieces">${PIECES_TYPES.map((p) => `<option value="${esc(p)}">`).join("")}</datalist>
  </div>`;
  if (!piece) return h + `<p class="vide">Ajoute la première pièce pour commencer la visite.</p>`;
  const codes = POINTS_PIECE.filter((g) => !g.si || g.si.test(piece.nom)).flatMap((g) => g.codes);
  h += `<div class="carte"><div class="ligne"><input data-piece-nom value="${esc(piece.nom)}"><button class="btn danger" data-act="suppr-piece">Suppr.</button></div>
    <div class="ligne-photo"><span>Photos de la pièce</span>${vignettes((x) => x.pieceId === piece.id && !x.indexes.length)}${boutonPhoto({ piece: piece.id })}</div></div>
  <p class="rappel">On cherche les anomalies : dès qu'une anomalie est trouvée pour un point, la recherche de ce point s'arrête. Les points sans anomalie se valident ensuite en Oui dans l'onglet Logement.</p>`;
  for (const code of codes) {
    const p = parCode(code), s = d.points[p.index] || {};
    const ici = (s.pieces || []).includes(piece.nom);
    const ailleurs = (s.r === "non" || s.r === "non_mc") && !ici;
    let etatTxt = "", corps = "";
    if (ici) {
      etatTxt = `<span class="badge non">Anomalie relevée ici</span>`;
      corps = `<div class="anomalie">${saisieRemarque(p, s)}</div>
        <div class="ligne"><button class="btn" data-act="retirer-ici">Retirer cette pièce</button>${vignettes((x) => x.indexes.includes(p.index) && x.pieceId === piece.id)}${boutonPhoto({ index: p.index, piece: piece.id })}</div>`;
    } else if (ailleurs) {
      etatTxt = `<span class="badge">Déjà relevée : ${esc(lieux(s).join(", ") || "autre pièce")}</span>`;
      corps = `<div class="ligne"><small>Recherche arrêtée pour ce point.</small><button class="btn" data-act="anomalie-ici">Ajouter aussi ici</button></div>`;
    } else {
      if (s.r) etatTxt = `<span class="badge">${REPONSES[s.r].court}</span>`;
      corps = `<div class="seg seg-2"><button class="rep non" data-act="anomalie-ici">Anomalie ici</button><button class="rep nv" data-act="nv-ici">Non vérifiable</button></div>
        ${s.r === "nv" ? `<div class="anomalie">${saisieRemarque(p, s)}</div>` : ""}`;
    }
    h += `<div class="carte pt piece-pt ${ici ? "r-non" : ailleurs ? "r-so" : ""}" data-idx="${p.index}">
      <div class="pt-tete"><span class="code">${esc(p.code)}</span> ${esc(p.libelle)} ${etatTxt}</div>${corps}</div>`;
  }
  return h;
}

function ecranConstatations() {
  const c = etat.d.constat;
  const cases = (liste, cle) => liste.map((x) => `<label class="case"><input type="checkbox" data-constat="${cle}" value="${x.id}" ${c[cle].includes(x.id) ? "checked" : ""}> <span><b>${x.id})</b> ${esc(x.texte)}</span></label>`).join("");
  return `<div class="carte"><h2>E1 Installations non couvertes</h2>${cases(E1, "e1")}
    <textarea data-constat-texte="e1_precision" rows="2" placeholder="Précisions (type de production, locaux…)">${esc(c.e1_precision)}</textarea></div>
  <div class="carte"><h2>E1 d) Parties d'immeuble non couvertes</h2>${cases(E1D, "e1d")}</div>
  <div class="carte"><h2>E2 Points non vérifiables / commentaires</h2>
    <div class="chips">${PHRASES_E2.map((p, i) => `<button class="chip" data-act="phrase" data-val="${i}">${esc(p.slice(0, 38))}…</button>`).join("")}</div>
    <textarea data-constat-texte="libre" rows="5" placeholder="Constatations libres">${esc(c.libre)}</textarea></div>
  <div class="carte"><h2>E3 Constatations sur l'installation et son environnement</h2>${cases(E3, "e3")}</div>`;
}

function photosManquantes(d) {
  const manque = PHOTOS_GENERALES.filter((g) => g.obligatoire && !d.photos.some((x) => x.titre === g.titre && !x.tableauId)).map((g) => g.titre);
  for (const t of d.tableaux) for (const g of PHOTOS_TABLEAU) {
    if (g.obligatoire && !d.photos.some((x) => x.tableauId === t.id && x.slot === g.cle)) manque.push(`${t.nom} : ${g.titre.toLowerCase()}`);
  }
  return manque;
}

function ecranResume() {
  const d = etat.d;
  const restants = PTS.filter((p) => !d.points[p.index]?.r);
  // B11 est informatif : un « Non » n'y est pas une anomalie.
  const anomalies = PTS.filter((p) => p.rubrique !== "B11" && ["non", "non_mc"].includes(d.points[p.index]?.r));
  const sansTexte = anomalies.filter((p) => !d.points[p.index].anomalie);
  const nvSansJustif = PTS.filter((p) => d.points[p.index]?.r === "nv" && !d.points[p.index].anomalie);
  const sansPhoto = anomalies.filter((p) => !d.photos.some((x) => x.indexes.includes(p.index)));
  const manque = photosManquantes(d);
  const lien = (p) => { const r = REPART.get(p.index); return `<a href="#" data-aller="${r.onglet.id}|${r.sous.id}">${esc(p.code)}</a>`; };
  return `<div class="carte">
    <h2>État</h2>
    <p>${PTS.length - restants.length}/${PTS.length} points renseignés · ${anomalies.length} anomalie(s) · ${d.photos.length} photo(s)</p>
    ${restants.length ? `<p class="alerte">Points non renseignés : ${restants.map(lien).join(", ")}</p>` : `<p class="ok">Tous les points sont renseignés.</p>`}
    ${nvSansJustif.length ? `<p class="alerte">NV sans justification (obligatoire) : ${nvSansJustif.map(lien).join(", ")}</p>` : ""}
    ${sansTexte.length ? `<p class="alerte">Anomalies sans libellé : ${sansTexte.map(lien).join(", ")}</p>` : ""}
    ${manque.length ? `<p class="info">Photos attendues manquantes : ${manque.map(esc).join(", ")}</p>` : `<p class="ok">Toutes les photos attendues sont prises.</p>`}
    ${sansPhoto.length ? `<p class="info">Anomalies sans photo : ${sansPhoto.map(lien).join(", ")}</p>` : ""}
  </div>
  <div class="carte"><h2>Anomalies</h2>${anomalies.length ? `<ul class="anos">${anomalies.map((p) => {
    const s = d.points[p.index];
    return `<li>${lien(p)} ${s.r === "non_mc" ? "<b>(compensée)</b>" : ""} ${esc(remarquePoint(s, reglages.mention) || p.libelle)}</li>`;
  }).join("")}</ul>` : "<p>Aucune.</p>"}</div>
  <div class="carte actions-export">
    <button class="btn" data-act="fiche">Voir la fiche de recopie</button>
    <button class="btn principal" data-act="export">Exporter (zip : JSON + photos + fiche)</button>
    <small>Partage le zip vers Google Drive (dossier des exports) pour le retrouver sur le PC de l'agence.</small>
  </div>`;
}

// ---------- photos ----------
async function compresser(fichier, max = 1600, qualite = 0.8) {
  const bmp = await createImageBitmap(fichier, { imageOrientation: "from-image" }).catch(() => null);
  const src = bmp || await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(fichier); });
  const w = src.width, h = src.height, k = Math.min(1, max / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob(ok, "image/jpeg", qualite));
}

async function ajouterPhoto(input) {
  const f = input.files[0];
  if (!f) return;
  const blob = await compresser(f);
  const id = uid(), ds = input.dataset;
  await db.enregistrerPhoto({ id, dossierId: etat.d.id, blob });
  const index = ds.index ? Number(ds.index) : null;
  etat.d.photos.push({
    id, indexes: index != null ? [index] : [], titre: ds.titre || null, pieceId: ds.piece || null,
    tableauId: ds.tableau || null, slot: ds.slot || null, cree: new Date().toISOString(), legende: "",
  });
  await db.enregistrerDossier(etat.d);
  afficherDossier(true);
}

async function urlPhoto(id) {
  if (!etat.urls.has(id)) {
    const p = await db.lirePhoto(id);
    if (p) etat.urls.set(id, URL.createObjectURL(p.blob));
  }
  return etat.urls.get(id) || "";
}
async function hydraterPhotos(el) {
  for (const img of el.querySelectorAll("img[data-photo]")) img.src = await urlPhoto(img.dataset.photo);
}

async function voirPhoto(id) {
  const d = etat.d, meta = d.photos.find((x) => x.id === id);
  const fond = document.createElement("div");
  fond.className = "modale";
  const rendre = async () => {
    fond.innerHTML = `<div class="modale-corps"><img src="${await urlPhoto(id)}" alt="">
      <select data-p="pieceId"><option value="">Pièce…</option>${d.pieces.map((p) => `<option value="${p.id}" ${meta.pieceId === p.id ? "selected" : ""}>${esc(p.nom)}</option>`).join("")}</select>
      <input data-p="legende" placeholder="Légende" value="${esc(meta.legende)}">
      <div><small>Points illustrés :</small><div class="chips">${meta.indexes.map((i) => `<button class="chip on" data-retirer="${i}">${esc(PT.get(i).code)} ✕</button>`).join("") || "<small>aucun</small>"}</div>
      <select data-lier><option value="">Lier à un point…</option>${PTS.map((p) => `<option value="${p.index}">${esc(p.code)} ${esc(p.libelle.slice(0, 50))}</option>`).join("")}</select></div>
      <div class="ligne"><button class="btn danger" data-a="suppr">Supprimer</button><button class="btn" data-a="annoter">✏️ Annoter</button><button class="btn principal" data-a="ok">OK</button></div></div>`;
  };
  await rendre();
  document.body.appendChild(fond);
  fond.oninput = (e) => { if (e.target.dataset.p === "legende") { meta.legende = e.target.value; sauver(); } };
  fond.onchange = async (e) => {
    if (e.target.dataset.p === "pieceId") { meta.pieceId = e.target.value || null; sauver(); }
    if (e.target.hasAttribute("data-lier") && e.target.value) {
      const i = Number(e.target.value);
      if (!meta.indexes.includes(i)) meta.indexes.push(i);
      sauver(); await rendre();
    }
  };
  fond.onclick = async (e) => {
    const a = e.target.dataset.a;
    if (e.target.dataset.retirer) { meta.indexes = meta.indexes.filter((i) => i !== Number(e.target.dataset.retirer)); sauver(); return rendre(); }
    if (a === "annoter") { fond.remove(); return annoter(id); }
    if (a === "suppr" && confirm("Supprimer cette photo ?")) {
      d.photos = d.photos.filter((x) => x.id !== id);
      await db.supprimerPhoto(id); await db.enregistrerDossier(d);
    }
    if (a || e.target === fond) { fond.remove(); afficherDossier(true); }
  };
}

// Annotation : entourer ou flécher l'élément concerné (trait rouge), sur une copie ;
// l'original est conservé pour pouvoir revenir en arrière.
async function annoter(id) {
  const rec = await db.lirePhoto(id);
  const img = await createImageBitmap(rec.blob);
  const fond = document.createElement("div");
  fond.className = "modale plein annotation";
  fond.innerHTML = `<div class="barre"><button class="btn" data-a="annuler">Annuler</button><h1>Annoter</h1><button class="btn" data-a="ok">Enregistrer</button></div>
    <div class="outils"><button class="chip on" data-outil="cercle">◯ Cercle</button><button class="chip" data-outil="trait">✎ Trait</button><button class="chip" data-a="defaire">↶ Défaire</button>
    ${rec.blobOriginal ? `<button class="chip" data-a="original">Revenir à l'original</button>` : ""}</div>
    <div class="zone"><canvas></canvas></div>`;
  document.body.appendChild(fond);
  const cv = $("canvas", fond), g = cv.getContext("2d");
  cv.width = img.width; cv.height = img.height;
  const ep = Math.max(4, Math.round(img.width / 200));
  let outil = "cercle", traits = [], courant = null;
  const dessiner = () => {
    g.drawImage(img, 0, 0);
    g.strokeStyle = "#ff1f1f"; g.lineWidth = ep; g.lineCap = g.lineJoin = "round";
    for (const t of [...traits, ...(courant ? [courant] : [])]) {
      g.beginPath();
      if (t.type === "cercle") {
        const [a, b] = [t.pts[0], t.pts[t.pts.length - 1]];
        g.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.abs(b.x - a.x) / 2 || 1, Math.abs(b.y - a.y) / 2 || 1, 0, 0, Math.PI * 2);
      } else t.pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.stroke();
    }
  };
  dessiner();
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
  cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); courant = { type: outil, pts: [pos(e)] }; };
  cv.onpointermove = (e) => { if (courant) { courant.pts.push(pos(e)); dessiner(); } };
  cv.onpointerup = () => { if (courant) { traits.push(courant); courant = null; dessiner(); } };
  fond.onclick = async (e) => {
    const t = e.target;
    if (t.dataset.outil) { outil = t.dataset.outil; fond.querySelectorAll("[data-outil]").forEach((b) => b.classList.toggle("on", b === t)); }
    if (t.dataset.a === "defaire") { traits.pop(); dessiner(); }
    if (t.dataset.a === "annuler") fond.remove();
    if (t.dataset.a === "original") {
      await db.enregistrerPhoto({ ...rec, blob: rec.blobOriginal, blobOriginal: undefined });
      finir(false);
    }
    if (t.dataset.a === "ok") {
      const blob = await new Promise((ok) => cv.toBlob(ok, "image/jpeg", 0.85));
      await db.enregistrerPhoto({ ...rec, blob, blobOriginal: rec.blobOriginal || rec.blob });
      finir(true);
    }
  };
  const finir = async (annotee) => {
    const m = etat.d.photos.find((x) => x.id === id);
    m.annotee = annotee;
    URL.revokeObjectURL(etat.urls.get(id)); etat.urls.delete(id);
    await db.enregistrerDossier(etat.d);
    fond.remove(); afficherDossier(true);
  };
}

// ---------- dictée ----------
function dicter(btn) {
  const zone = btn.closest(".ligne-dictee").querySelector("textarea");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { zone.focus(); alert("Utilise le micro du clavier de l'iPhone (dictée hors ligne sur iPhone 15 Pro)."); return; }
  const rec = new SR();
  rec.lang = "fr-FR"; rec.interimResults = false;
  btn.classList.add("ecoute");
  rec.onresult = (e) => {
    const t = Array.from(e.results).map((r) => r[0].transcript).join(" ");
    zone.value = (zone.value ? zone.value + " " : "") + t;
    zone.dispatchEvent(new Event("input", { bubbles: true }));
  };
  rec.onerror = () => { zone.focus(); alert("Dictée indisponible ici : utilise le micro du clavier."); };
  rec.onend = () => btn.classList.remove("ecoute");
  rec.start();
}

// ---------- actions ----------
function majCarte(idx) {
  const el = app.querySelector(`.pt[data-idx="${idx}"]`);
  if (!el || el.classList.contains("piece-pt")) return afficherDossier(true);
  el.outerHTML = cartePoint(PT.get(idx));
  hydraterPhotos(app.querySelector(`.pt[data-idx="${idx}"]`));
  const s = sousCourant();
  if (s) {
    const b = app.querySelector(`[data-sous="${s.id}"] small`);
    if (b) b.textContent = avancement(pointsDuSousOnglet(POINTS, s)).join("/");
  }
  app.querySelector(".prog").textContent = avancement(PTS).join("/");
}

function suivant() {
  const o = ongletCourant(), s = sousCourant();
  const i = o.sous.indexOf(s);
  if (i < o.sous.length - 1) etat.sous = o.sous[i + 1].id;
  else { const j = ONGLETS.indexOf(o); etat.onglet = ONGLETS[j + 1].id; etat.sous = null; }
  afficherDossier();
}

app.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-act],[data-onglet],[data-sous],[data-aller],img[data-photo]");
  if (!t || etat.vue !== "dossier" || t.matches("input[type=file]")) return;
  const d = etat.d;
  if (t.matches("img[data-photo]")) return voirPhoto(t.dataset.photo);
  if (t.dataset.onglet) { etat.onglet = t.dataset.onglet; etat.sous = null; return afficherDossier(); }
  if (t.dataset.sous) { etat.sous = t.dataset.sous; return afficherDossier(); }
  if (t.dataset.aller) { e.preventDefault(); [etat.onglet, etat.sous] = t.dataset.aller.split("|"); return afficherDossier(); }
  const act = t.dataset.act, val = t.dataset.val;
  const carte = t.closest(".pt");
  const idx = carte ? Number(carte.dataset.idx) : null;
  const piece = d.pieces.find((p) => p.id === etat.piece);
  switch (act) {
    case "accueil": await db.enregistrerDossier(d); return afficherAccueil();
    case "rep": {
      if (st(idx).r === val) { delete st(idx).r; delete st(idx).auto; } else poser(idx, val);
      sauver(); return majCarte(idx);
    }
    case "lieu": {
      const s = st(idx), l = s.pieces || [];
      s.pieces = l.includes(val) ? l.filter((x) => x !== val) : [...l, val];
      sauver(); return majCarte(idx);
    }
    case "tout": {
      for (const p of pointsDuSousOnglet(POINTS, sousCourant())) if (!d.points[p.index]?.r) poser(p.index, val);
      sauver(); return afficherDossier(true);
    }
    case "preset": appliquerPreset(PRESETS[sousCourant().id][Number(val)]); sauver(); return afficherDossier(true);
    case "suivant": return suivant();
    case "ddr": {
      const v = Number(val), l = d.mesures.ddr;
      d.mesures.ddr = l.includes(v) ? l.filter((x) => x !== v) : [...l, v].sort((a, b) => b - a);
      deduire(); sauver(); return afficherDossier(true);
    }
    case "b11a": {
      const m = { toute: ["oui", "non"], partielle: ["non", "oui"], absent: ["non", "non"] }[val];
      poser(parCode("B11 a1").index, m[0]); poser(parCode("B11 a2").index, m[1]);
      sauver(); return afficherDossier(true);
    }
    case "phrase": d.constat.libre = (d.constat.libre ? d.constat.libre + "\n" : "") + PHRASES_E2[Number(val)]; sauver(); return afficherDossier(true);
    case "dicter": return dicter(t);
    case "ajout-tableau": d.tableaux.push({ id: uid(), nom: `Tableau ${d.tableaux.length + 1}`, localisation: "" }); sauver(); return afficherDossier(true);
    case "suppr-tableau": {
      const id = t.closest("[data-tableau]").dataset.tableau;
      if (d.photos.some((x) => x.tableauId === id) && !confirm("Ce tableau a des photos. Le supprimer quand même (les photos restent dans le dossier) ?")) return;
      d.tableaux = d.tableaux.filter((x) => x.id !== id);
      for (const x of d.photos) if (x.tableauId === id) x.tableauId = null;
      sauver(); return afficherDossier(true);
    }
    case "ajout-piece": {
      const champ = $("#nouvelle-piece"), base = champ.value.trim();
      if (!base) return champ.focus();
      const memes = d.pieces.filter((p) => p.nom === base || p.nom.startsWith(base + " ")).length;
      const nom = memes ? `${base} ${memes + 1}` : base;
      const p = { id: uid(), nom };
      d.pieces.push(p); etat.piece = p.id;
      sauver(); return afficherDossier(true);
    }
    case "choisir-piece": etat.piece = val; return afficherDossier(true);
    case "suppr-piece": {
      if (!confirm(`Supprimer la pièce « ${piece.nom} » ? Les anomalies restent, sans cette localisation.`)) return;
      for (const s of Object.values(d.points)) if (s.pieces) s.pieces = s.pieces.filter((x) => x !== piece.nom);
      d.pieces = d.pieces.filter((p) => p.id !== piece.id); etat.piece = d.pieces[0]?.id || null;
      sauver(); return afficherDossier(true);
    }
    case "anomalie-ici": {
      const s = st(idx);
      if (s.r !== "non" && s.r !== "non_mc") poser(idx, "non");
      s.pieces = [...new Set([...(s.pieces || []), piece.nom])];
      if (!s.anomalie && reglages.mode === "types" && PT.get(idx).anomalies) s.anomalie = PT.get(idx).anomalies[0];
      sauver(); return afficherDossier(true);
    }
    case "retirer-ici": {
      const s = st(idx);
      s.pieces = (s.pieces || []).filter((x) => x !== piece.nom);
      if (!lieux(s).length) { delete s.r; delete s.anomalie; }
      sauver(); return afficherDossier(true);
    }
    case "nv-ici": { const s = st(idx); if (s.r === "nv") delete s.r; else poser(idx, "nv"); sauver(); return afficherDossier(true); }
    case "fiche": return afficherFiche();
    case "export": return exporter(t);
  }
});

app.addEventListener("change", (e) => {
  const t = e.target, d = etat.d;
  if (!d) return;
  if (t.dataset.act === "photo") return ajouterPhoto(t);
  if (t.dataset.act === "suggestion" && t.value !== "") {
    const idx = Number(t.closest(".pt").dataset.idx), s = st(idx);
    s.anomalie = (s.r === "nv" ? JUSTIFS_NV : PT.get(idx).anomalies)[Number(t.value)];
    sauver(); return majCarte(idx);
  }
  if (t.dataset.act === "non-mesure") {
    d.mesures[t.dataset.val + "_statut"] = t.checked ? "non_mesure" : "";
    if (t.checked) d.mesures[t.dataset.val] = "";
    deduire(); sauver(); return afficherDossier(true);
  }
  if (t.dataset.mesure) { deduire(); sauver(); return afficherDossier(true); }
  if (t.dataset.equipement) {
    const eq = EQUIPEMENTS.find((x) => x.id === t.dataset.equipement);
    d.equipements[eq.id] = t.checked;
    const def = PRESETS[eq.preset][0];
    if (!t.checked) appliquerPreset(def, d, { seulementVides: true, marquer: true });
    else for (const p of PTS) { const s = d.points[p.index]; if (s?.preset && (def.valeurs?.[p.code] || (def.rubriques || []).includes(p.rubrique) || (def.prefixes || []).some((x) => correspond(p.code, x)))) { delete s.r; delete s.preset; } }
    return sauver();
  }
  if (t.dataset.constat) {
    const l = d.constat[t.dataset.constat];
    d.constat[t.dataset.constat] = t.checked ? [...new Set([...l, t.value])] : l.filter((x) => x !== t.value);
    return sauver();
  }
  if (t.dataset.rens === "alimentee") { d.rens.alimentee = t.value === "true"; return sauver(); }
  if (t.dataset.rens === "type_batiment") {
    d.rens.type_batiment = t.value;
    if (confirm("Réappliquer les équipements par défaut de ce type de bien ?")) appliquerEquipementsDefaut(d);
    sauver(); return afficherDossier(true);
  }
});

app.addEventListener("input", (e) => {
  const t = e.target, d = etat.d;
  if (!d) return;
  if (t.dataset.champ) st(Number(t.closest(".pt").dataset.idx))[t.dataset.champ] = t.value;
  else if (t.dataset.mesure) d.mesures[t.dataset.mesure] = t.value;
  else if (t.dataset.rens && t.tagName === "INPUT") d.rens[t.dataset.rens] = t.value;
  else if (t.dataset.tab) d.tableaux.find((x) => x.id === t.closest("[data-tableau]").dataset.tableau)[t.dataset.tab] = t.value;
  else if (t.hasAttribute("data-piece-nom")) {
    const p = d.pieces.find((x) => x.id === etat.piece), ancien = p.nom;
    p.nom = t.value;
    for (const s of Object.values(d.points)) if (s.pieces) s.pieces = s.pieces.map((x) => (x === ancien ? t.value : x));
  } else if (t.dataset.dos) {
    d[t.dataset.dos] = t.value;
    if (t.dataset.dos === "operateur") localStorage.setItem("operateur", t.value);
  } else if (t.dataset.constatTexte) d.constat[t.dataset.constatTexte] = t.value;
  else return;
  sauver();
});

function afficherFiche() {
  const fond = document.createElement("div");
  fond.className = "modale plein";
  fond.innerHTML = `<div class="barre"><button class="btn" data-a="fermer">‹ Fermer</button><h1>Fiche de recopie</h1></div>`;
  const f = document.createElement("iframe");
  f.srcdoc = ficheRecopie(etat.d, { mention: reglages.mention });
  fond.appendChild(f);
  fond.onclick = (e) => { if (e.target.dataset.a === "fermer") fond.remove(); };
  document.body.appendChild(fond);
}

async function exporter(btn) {
  const texte = btn.textContent;
  btn.disabled = true; btn.textContent = "Préparation…";
  try {
    await db.enregistrerDossier(etat.d);
    const fichier = await exporterZip(etat.d, { mention: reglages.mention });
    if (navigator.canShare?.({ files: [fichier] })) {
      await navigator.share({ files: [fichier], title: fichier.name }).catch((err) => { if (err.name !== "AbortError") throw err; });
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(fichier); a.download = fichier.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    }
    etat.d.exporte = new Date().toISOString();
    await db.enregistrerDossier(etat.d);
  } catch (err) {
    alert("Export impossible : " + err.message);
  } finally {
    btn.disabled = false; btn.textContent = texte;
  }
}

// ---------- démarrage ----------
navigator.storage?.persist?.();
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js");
afficherAccueil();

// Accès pour les tests automatisés.
window.__diag = { etat, POINTS, ORPHELINS, deduire, reglages };
