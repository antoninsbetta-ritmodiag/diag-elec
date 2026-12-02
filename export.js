// Export d'un dossier : dossier.json + photos/ + fiche_recopie.html dans un .zip.
import { POINTS } from "./referentiel.js";
import { ONGLETS, REPONSES, E1, E1D, E3, MENTION_NON_EXHAUSTIVE, seuilTerre, pointsDuSousOnglet } from "./onglets.js";
import { lirePhoto } from "./db.js";
import { creerZip } from "./zip.js";

export const SCHEMA = "ritmodiag-elec/2";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nombreFr = (n) => String(n).replace(".", ",");
const ordre = new Map(POINTS.map((p, i) => [p.index, i]));

// Texte imprimé dans Liciel (colonne Remarques) : anomalie + localisations
// + rappel que la recherche s'arrête à la première anomalie trouvée.
export function remarquePoint(s, mention = true) {
  if (!s?.anomalie) return "";
  const l = [...(s.pieces || []), ...(s.piece ? [s.piece] : [])];
  if (!l.length || s.r === "nv") return s.anomalie;
  return `${s.anomalie} (constaté : ${l.join(", ")})${mention ? ". " + MENTION_NON_EXHAUSTIVE : ""}`;
}

// Valeurs au format texte que Liciel attend dans Table_Z_Elec_General.xml.
export function mesuresLiciel(m = {}) {
  const ohm = (v, statut) => statut === "non_mesure" ? "Non mesuré" : (v === "" || v == null ? "Ohm" : `${nombreFr(v)} ohm`);
  const ddr = (m.ddr || []).length ? m.ddr.map((x) => `${x} mA`).join(" + ") : "mA";
  return { Diff_sensibilitee: ddr, Terre_resistance: ohm(m.terre, m.terre_statut), CPP_resistance: ohm(m.cpp, m.cpp_statut) };
}

// Numérotation des photos comme dans Liciel : PhEle001… pour les photos de points
// (dans l'ordre de la grille), titres fixes pour les photos générales et de tableau.
export function nommerPhotos(d) {
  const pts = d.photos.filter((p) => p.indexes.length)
    .sort((a, b) => (Math.min(...a.indexes.map((i) => ordre.get(i))) - Math.min(...b.indexes.map((i) => ordre.get(i)))) || a.cree.localeCompare(b.cree));
  const res = new Map();
  pts.forEach((p, i) => {
    const titre = "PhEle" + String(i + 1).padStart(3, "0");
    const codes = p.indexes.map((x) => POINTS.find((y) => y.index === x)?.code.replace(/\s+/g, "")).join("-");
    res.set(p.id, { titre, fichier: `${titre}_${codes}.jpg` });
  });
  const compte = {};
  for (const p of d.photos.filter((x) => !x.indexes.length)) {
    const t = p.titre || (p.pieceId ? d.pieces.find((x) => x.id === p.pieceId)?.nom : "") || "Autre";
    compte[t] = (compte[t] || 0) + 1;
    const base = t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_");
    res.set(p.id, { titre: t, fichier: `${base}_${compte[t]}.jpg` });
  }
  return res;
}

export function construireJSON(d, { mention = true } = {}) {
  const noms = nommerPhotos(d);
  const piece = (id) => d.pieces.find((x) => x.id === id)?.nom || "";
  const points = POINTS.filter((p) => !p.titre).map((p) => {
    const s = d.points[p.index] || {};
    const o = { index: p.index, code: p.code, resultat: s.r || null };
    if (s.r) o.liciel = { Oui: 0, Non: 0, Neant: 0, NonVisible: 0, ...REPONSES[s.r].liciel };
    if (s.auto) o.deduit_des_mesures = true;
    const rem = remarquePoint(s, mention);
    if (rem) o.remarque = rem;
    const l = [...(s.pieces || []), ...(s.piece ? [s.piece] : [])];
    if (l.length) o.localisations = l;
    if (s.note) o.observation = s.note;
    if (s.mc) o.mesure_compensatoire = s.mc;
    const ph = d.photos.filter((x) => x.indexes.includes(p.index)).map((x) => noms.get(x.id).fichier);
    if (ph.length) o.photos = ph;
    return o;
  });
  return {
    schema: SCHEMA,
    genere: new Date().toISOString(),
    liciel_dossier: d.numero,
    date_visite: d.date,
    operateur: d.operateur || "",
    renseignements: d.rens,
    equipements: d.equipements,
    mesures: { ...d.mesures, seuil_terre_ohm: seuilTerre(d.mesures.ddr) },
    tableaux: d.tableaux.map((t) => ({ nom: t.nom, localisation: t.localisation })),
    pieces: d.pieces.map((p) => p.nom),
    liciel_general: {
      Type_batiment: d.rens.type_batiment,
      Install_elec: d.rens.alimentee === false ? "NON" : "OUI",
      Annee_Construction: d.rens.annee_construction || "",
      Annee_Installation: d.rens.annee_installation || "",
      Distributeur: d.rens.distributeur || "",
      Num_compteur: d.rens.num_compteur || "",
      ...mesuresLiciel(d.mesures),
      Constations_libres: d.constat.libre || "",
    },
    points,
    constatations: d.constat,
    // Une ligne Liciel (Table_General_Photo.xml) par couple photo / point.
    photos: d.photos.map((x) => ({
      fichier: noms.get(x.id).fichier, titre: noms.get(x.id).titre, indexes: x.indexes,
      piece: piece(x.pieceId), tableau: d.tableaux.find((t) => t.id === x.tableauId)?.nom || "",
      legende: x.legende || "", annotee: !!x.annotee,
      liciel_ouvrages: x.indexes.map((i) => `RefPtControl ${i}`),
    })),
  };
}

export function ficheRecopie(d, { mention = true } = {}) {
  const noms = nommerPhotos(d);
  const ml = mesuresLiciel(d.mesures);
  const r = d.rens;
  let h = `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fiche de recopie ${esc(d.numero)}</title><style>
body{font:13px/1.35 system-ui,sans-serif;margin:16px;color:#111}
h1{font-size:18px;margin:0 0 4px}h2{font-size:15px;margin:18px 0 6px;border-bottom:2px solid #111}
h3{font-size:13px;margin:12px 0 4px;color:#444}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:3px 5px;vertical-align:top;text-align:left}
.r{font-weight:700;width:52px;text-align:center}.oui{background:#e7f6e7}.non,.non_mc{background:#fde2e2}.nv{background:#fff4d6}.so{background:#eee}
.vide{color:#c00}.code{white-space:nowrap;width:80px}small{color:#555}
@media print{body{margin:0}h2{break-after:avoid}tr{break-inside:avoid}}
</style></head><body>
<h1>Fiche de recopie Liciel : dossier ${esc(d.numero)}</h1>
<small>Visite du ${esc(d.date)} ${d.operateur ? "· opérateur " + esc(d.operateur) : ""} · ordre des onglets Liciel Terrain > Électricité</small>
<h2>Renseignements</h2><table>
<tr><th>Type de bâtiment</th><td>${esc(r.type_batiment)}</td><th>Installation alimentée</th><td>${r.alimentee === false ? "NON" : "OUI"}</td></tr>
<tr><th>Année de construction</th><td>${esc(r.annee_construction)}</td><th>Année de l'installation</th><td>${esc(r.annee_installation)}</td></tr>
<tr><th>Distributeur</th><td>${esc(r.distributeur)}</td><th>N° compteur / PDL</th><td>${esc(r.num_compteur)}</td></tr>
<tr><th>Sensibilité DDR</th><td>${esc(ml.Diff_sensibilitee)}</td><th>Résistance de terre</th><td>${esc(ml.Terre_resistance)}</td></tr>
<tr><th>Résistance CPP</th><td>${esc(ml.CPP_resistance)}</td><th>Tableaux</th><td>${d.tableaux.map((t) => esc(t.nom + (t.localisation ? " (" + t.localisation + ")" : ""))).join(", ")}</td></tr></table>`;

  for (const o of ONGLETS) {
    if (!o.sous) continue;
    h += `<h2>${esc(o.titre)}</h2>`;
    for (const s of o.sous) {
      const pts = pointsDuSousOnglet(POINTS, s);
      if (!pts.length) continue;
      h += `<h3>${esc(s.titre)}</h3><table><tr><th class="code">Code</th><th>Point</th><th class="r">Rép.</th><th>Remarque · photos</th></tr>`;
      for (const p of pts) {
        const st = d.points[p.index] || {};
        const ph = d.photos.filter((x) => x.indexes.includes(p.index)).map((x) => noms.get(x.id).titre).join(", ");
        const det = [esc(remarquePoint(st, mention)), st.mc && `MC : ${esc(st.mc)}`,
          st.note && `<i>Note : ${esc(st.note)}</i>`, ph && `📷 ${esc(ph)}`].filter(Boolean).join("<br>");
        h += `<tr><td class="code">${esc(p.code)}</td><td>${esc(p.libelle)}</td>
<td class="r ${st.r || "vide"}">${st.r ? esc(REPONSES[st.r].court) : "?"}</td><td>${det}</td></tr>`;
      }
      h += "</table>";
    }
  }
  const c = d.constat;
  const coche = (liste, sel) => liste.filter((x) => (sel || []).includes(x.id)).map((x) => `<li>${esc(x.id)}) ${esc(x.texte)}</li>`).join("");
  h += `<h2>Constatations diverses</h2>
<h3>E1 Installations non couvertes</h3><ul>${coche(E1, c.e1) || "<li>Aucune</li>"}</ul>${c.e1_precision ? `<p>${esc(c.e1_precision)}</p>` : ""}
<h3>E1 d) Parties d'immeuble non couvertes</h3><ul>${coche(E1D, c.e1d) || "<li>Aucune</li>"}</ul>
<h3>E2 Points non vérifiables / commentaires</h3><p>${esc(c.libre || "Néant").replace(/\n/g, "<br>")}</p>
<h3>E3 Parties alimentées depuis les communs / environnement</h3><ul>${coche(E3, c.e3) || "<li>Aucune</li>"}</ul>
<h2>Photos sans point de contrôle</h2><ul>${d.photos.filter((x) => !x.indexes.length).map((x) => `<li>${esc(noms.get(x.id).titre)} ${x.legende ? "· " + esc(x.legende) : ""} <small>(${esc(noms.get(x.id).fichier)})</small></li>`).join("") || "<li>Aucune</li>"}</ul>
</body></html>`;
  return h;
}

export async function exporterZip(d, opts = {}) {
  const noms = nommerPhotos(d);
  const fichiers = [
    { nom: "dossier.json", donnees: JSON.stringify(construireJSON(d, opts), null, 2) },
    { nom: "fiche_recopie.html", donnees: ficheRecopie(d, opts) },
  ];
  for (const p of d.photos) {
    const ph = await lirePhoto(p.id);
    if (ph) fichiers.push({ nom: "photos/" + noms.get(p.id).fichier, donnees: new Uint8Array(await ph.blob.arrayBuffer()) });
  }
  const zip = await creerZip(fichiers);
  const nom = `elec_${String(d.numero).replace(/[^\w-]+/g, "_")}_${d.date}.zip`;
  return new File([zip], nom, { type: "application/zip" });
}
