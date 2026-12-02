// Organisation des écrans, calquée sur Liciel Terrain > Électricité
// (onglets Renseignements, Tableaux, Mise à la Terre, Logement, Autres Equipements,
// Constatations Diverses, Résumé ; voir les fiches Inkodo).
// Chaque sous-onglet liste des préfixes de code NF C 16-600. Un point appartient
// au premier sous-onglet dont un préfixe correspond (et qu'il n'exclut pas).

export const ONGLETS = [
  { id: "rens", titre: "Renseignements", type: "renseignements" },
  {
    id: "tableaux", titre: "Tableaux", sous: [
      { id: "liste", titre: "Tableaux et photos", codes: [], type: "tableaux" },
      { id: "coupure", titre: "Coupure", codes: ["B1"] },
      { id: "diff", titre: "Différentiel", codes: ["B2", "B11 a1", "B11 a2"], mesures: ["ddr"], b11a: true },
      { id: "surint", titre: "Surintensités", codes: ["B4"] },
    ],
  },
  {
    id: "terre", titre: "Mise à la terre", sous: [
      { id: "ext", titre: "À l'extérieur", codes: ["B3.3.1", "B3.3.2"], mesures: ["terre"] },
      { id: "log", titre: "Dans le logement", codes: ["B3.3.3", "B3.3.4", "B3.3.5"], mesures: ["cpp"] },
    ],
  },
  { id: "pieces", titre: "Pièce par pièce", type: "pieces" },
  {
    id: "logement", titre: "Logement", sous: [
      { id: "contacts", titre: "Contacts directs", codes: ["B7"] },
      { id: "inadapte", titre: "Vétuste / inadapté", codes: ["B8"] },
      { id: "sde", titre: "Salle d'eau", codes: ["B5", "B6"] },
      { id: "prises", titre: "Prises et circuits", codes: ["B3.3.6", "B3.3.10", "B11 b1", "B11 c1"], exclure: ["B3.3.6 a4"] },
      { id: "huisserie", titre: "Huisseries / boîtes métal", codes: ["B3.3.8", "B3.3.9"] },
      { id: "conduit", titre: "Conduits métal", codes: ["B3.3.7"] },
    ],
  },
  {
    id: "autres", titre: "Autres équipements", sous: [
      { id: "pcpp", titre: "Parties communes / privatives", codes: ["B9"] },
      { id: "piscine", titre: "Piscine", codes: ["B10.3.1"] },
      { id: "fontaine", titre: "Fontaine", codes: ["B10.3.2"] },
      { id: "ascenseur", titre: "Ascenseur", codes: ["B3.3.6 a4"] },
    ],
  },
  { id: "constat", titre: "Constatations", type: "constatations" },
  { id: "resume", titre: "Résumé", type: "resume" },
];

// Points pouvant recevoir « Non + mesure compensatoire » (Non=2 dans Liciel),
// constaté dans les dossiers 2025-2026.
export const AVEC_MC = ["B3.3.1 d", "B3.3.6 a1", "B3.3.6 a2", "B3.3.6 a3",
  "B3.3.7 a", "B3.3.8 a", "B3.3.9 b", "B5.3 a"];

// Réponses possibles et leur traduction en colonnes Liciel (Table_Z_Elec.xml).
export const REPONSES = {
  oui: { court: "Oui", liciel: { Oui: 1 } },
  non: { court: "Non", liciel: { Non: 1 } },
  non_mc: { court: "Non+MC", liciel: { Non: 2 } },
  nv: { court: "NV", liciel: { NonVisible: 1 } },
  so: { court: "SO", liciel: { Neant: 1 } },
};

export function correspond(code, prefixe) {
  return code === prefixe || code.startsWith(prefixe + " ") || code.startsWith(prefixe + ".");
}

export function pointsDuSousOnglet(points, sous) {
  return points.filter((p) => !p.titre && sous.codes.some((c) => correspond(p.code, c))
    && !(sous.exclure || []).some((c) => correspond(p.code, c)));
}

// Sous-onglet de chaque point (premier qui correspond), pour vérifier la couverture.
export function repartition(points) {
  const res = new Map();
  for (const o of ONGLETS) for (const s of o.sous || []) {
    for (const p of pointsDuSousOnglet(points, s)) if (!res.has(p.index)) res.set(p.index, { onglet: o, sous: s });
  }
  return res;
}

// Constatations diverses (Liciel Terrain > Constatations Diverses).
export const E1 = [
  { id: "a", texte: "Installation ou partie d'installation consacrée à la production d'énergie électrique (préciser le type)" },
  { id: "b1", texte: "Poste à haute tension privé et installation à haute tension" },
  { id: "b2", texte: "Spécificités de l'installation raccordée en branchement à puissance surveillée" },
  { id: "c", texte: "Installation soumise à d'autres réglementations (code du travail, ERP…) : préciser" },
];
export const E1D = [
  { id: "d1", texte: "Installation de mise à la terre située dans les parties communes" },
  { id: "d2", texte: "Adéquation entre la valeur de la résistance de la prise de terre et le courant différentiel-résiduel assigné" },
  { id: "d3", texte: "Parties d'installation électrique situées dans les parties communes" },
];
export const E3 = [
  { id: "a", texte: "Étiquette sur le tableau indiquant l'absence de prise de terre" },
  { id: "b", texte: "Tension > 50 V détectée sur le conducteur neutre" },
  { id: "c", texte: "Installation en amont du disjoncteur de branchement : parties actives sous tension accessibles" },
  { id: "d", texte: "Installation en amont du disjoncteur de branchement : conducteurs non protégés par conduits ou goulottes" },
  { id: "e", texte: "Matériels en partie privative alimentés depuis les communs : classe I non relié à la terre" },
  { id: "f", texte: "Matériels en partie privative alimentés depuis les communs : pas de dispositif de coupure dans le logement" },
  { id: "g", texte: "Résistance de la prise de terre mesurée depuis la partie privative non adaptée aux différentiels" },
  { id: "h", texte: "Pas de dérivation individuelle de terre au répartiteur du tableau" },
  { id: "i", texte: "Section de la dérivation individuelle de terre insuffisante" },
];

// Photos générales attendues pour chaque diagnostic (demande d'Antonin, 02/12/2026).
// Les photos de tableau (avec capot, sans capot, une par rangée) sont rattachées à chaque tableau.
export const PHOTOS_GENERALES = [
  { titre: "Bien extérieur", obligatoire: true },
  { titre: "Compteur Electricité", obligatoire: true },
  { titre: "AGCP", obligatoire: true },
  { titre: "Interrupteur général", obligatoire: false, aide: "si présent" },
  { titre: "Mesure Terre", obligatoire: true, aide: "écran du Metrel" },
  { titre: "Autre", obligatoire: false },
];
export const PHOTOS_TABLEAU = [
  { cle: "avec_capot", titre: "Tableau avec capot", obligatoire: true },
  { cle: "sans_capot", titre: "Tableau sans capot", obligatoire: true },
  { cle: "rangee", titre: "Rangée", obligatoire: true, multiple: true, aide: "une par rangée : calibres, réglages, sections" },
];

// Actions rapides (équivalent des gros boutons de Liciel Terrain), par sous-onglet.
// Valeurs reprises des saisies réelles de l'agence (ex. pas de conduit métal :
// B3.3.7 a = SO, B3.3.7 b = Oui, B3.3.7.1 = SO).
export const PRESETS = {
  coupure: [{ label: "AGCP conforme", valeurs: { "B1.3 a": "oui", "B1.3 b": "oui", "B1.3 c": "oui", "B1.3 d": "oui", "B1.3 e": "oui", "B1.3 f": "oui", "B1.3 g": "oui", "B1.3 h": "oui", "B1.3 i": "oui", "B1.3 j": "oui" } }],
  diff: [{ label: "DDR conforme (AGCP différentiel)", valeurs: { "B2.3.1 a": "oui", "B2.3.1 b": "oui", "B2.3.1 c": "oui", "B2.3.1 d": "oui", "B2.3.1 h": "oui", "B2.3.1 i": "oui", "B2.3.2 a": "so" } }],
  prises: [{ label: "Prises et circuits reliés à la terre", valeurs: { "B3.3.6 a1": "oui", "B3.3.6 a2": "oui", "B3.3.6 a3": "oui", "B3.3.6 b": "oui", "B3.3.6 c": "oui", "B3.3.6.1": "so" } }],
  huisserie: [{ label: "Pas d'huisserie ni de boîte métal", valeurs: { "B3.3.8 a": "so", "B3.3.8 b": "oui", "B3.3.8.1": "so", "B3.3.9 a": "oui", "B3.3.9 b": "so", "B3.3.9.1": "so" } }],
  conduit: [{ label: "Pas de conduit métal", valeurs: { "B3.3.7 a": "so", "B3.3.7 b": "oui", "B3.3.7.1": "so" } }],
  sde: [{ label: "Pas de salle d'eau", rubriques: ["B5", "B6"], val: "so" }],
  pcpp: [{ label: "Sans objet", rubriques: ["B9"], val: "so" }],
  piscine: [{ label: "Pas de piscine", prefixes: ["B10.3.1"], val: "so" }],
  fontaine: [{ label: "Pas de fontaine", prefixes: ["B10.3.2"], val: "so" }],
  ascenseur: [{ label: "Pas d'ascenseur privatif", valeurs: { "B3.3.6 a4": "so" } }],
};

// Équipements présents : réglés selon le type de bien, ils mettent en Sans objet
// les points concernés (sans toucher à ce qui est déjà saisi).
export const EQUIPEMENTS = [
  { id: "piscine", label: "Piscine privée", preset: "piscine", defaut: { "Appartement": false, "Maison individuelle": false } },
  { id: "fontaine", label: "Bassin de fontaine", preset: "fontaine", defaut: { "Appartement": false, "Maison individuelle": false } },
  { id: "ascenseur", label: "Ascenseur / monte-charge privatif", preset: "ascenseur", defaut: { "Appartement": false, "Maison individuelle": false } },
  { id: "pcpp", label: "Matériels alimentés depuis les parties communes", preset: "pcpp", defaut: { "Appartement": true, "Maison individuelle": false } },
];

// Mode pièce par pièce : points à chercher dans chaque pièce.
// Règle métier : on cherche des anomalies et on arrête dès la première trouvée
// pour un point donné (la recherche n'est pas exhaustive).
export const POINTS_PIECE = [
  { codes: ["B3.3.6 a1", "B3.3.6 a2", "B3.3.6 a3", "B7.3 a", "B7.3 b", "B7.3 c2", "B7.3 d", "B7.3 e",
    "B8.3 a", "B8.3 b", "B8.3 c", "B8.3 d", "B8.3 e", "B3.3.7 a", "B3.3.8 a", "B3.3.9 b", "B11 b1", "B11 c1"] },
  { si: /bain|eau|douche/i, codes: ["B5.3 a", "B5.3 b", "B5.3 d", "B6.3.1 a", "B6.3.1 c"] },
  { si: /ext|jardin|terrasse|balcon|cour|garage|abri/i, codes: ["B3.3.10 a"] },
];

export const MENTION_NON_EXHAUSTIVE = "La recherche de cette anomalie a été arrêtée dès sa première constatation : d'autres emplacements peuvent être concernés.";

// Justifications types pour un point Non vérifiable (remarque obligatoire).
export const JUSTIFS_NV = [
  "Contrôle impossible : élément non visible sans démontage ni destruction.",
  "Contrôle impossible : le tableau électrique est manifestement non démontable.",
  "Contrôle impossible : l'installation n'était pas alimentée le jour de la visite.",
  "Contrôle impossible : partie non accessible (encombrement, mobilier).",
  "Contrôle impossible : prise de terre non visible (située dans les parties communes ou enterrée).",
];

// Conformité déduite des mesures (UL = 50 V).
export const SEUIL_CPP_OHM = 2;
export const seuilTerre = (ddrMa) => (ddrMa?.length ? 50 / (Math.max(...ddrMa) / 1000) : null);
