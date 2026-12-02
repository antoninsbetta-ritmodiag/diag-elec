// Stockage local hors ligne (IndexedDB) : dossiers + photos (Blob).
const NOM = "diag-elec";
let dbp;

function ouvrir() {
  if (!dbp) {
    dbp = new Promise((ok, ko) => {
      const r = indexedDB.open(NOM, 1);
      r.onupgradeneeded = () => {
        const db = r.result;
        db.createObjectStore("dossiers", { keyPath: "id" });
        const ph = db.createObjectStore("photos", { keyPath: "id" });
        ph.createIndex("dossier", "dossierId");
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ko(r.error);
    });
  }
  return dbp;
}

function req(r) {
  return new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
}

async function store(nom, mode = "readonly") {
  return (await ouvrir()).transaction(nom, mode).objectStore(nom);
}

export async function listerDossiers() {
  const l = await req((await store("dossiers")).getAll());
  return l.sort((a, b) => (b.modifie || "").localeCompare(a.modifie || ""));
}
export async function lireDossier(id) { return req((await store("dossiers")).get(id)); }
export async function enregistrerDossier(d) {
  d.modifie = new Date().toISOString();
  return req((await store("dossiers", "readwrite")).put(d));
}
export async function supprimerDossier(id) {
  const ph = await store("photos", "readwrite");
  const cles = await req(ph.index("dossier").getAllKeys(id));
  for (const k of cles) ph.delete(k);
  return req((await store("dossiers", "readwrite")).delete(id));
}
export async function enregistrerPhoto(p) { return req((await store("photos", "readwrite")).put(p)); }
export async function lirePhoto(id) { return req((await store("photos")).get(id)); }
export async function supprimerPhoto(id) { return req((await store("photos", "readwrite")).delete(id)); }
