// Outils de mise en page de la présentation au jury (thème bleu nuit de D-25).
// Les équations sont des images produites par equations_jury.py (formules du mémoire, numérotation D-28).
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const ICI = __dirname;
const RACINE = path.resolve(ICI, "..", "..");
const C = {
  FONCE: "0B1F3A", BLEU: "1F4E8C", CLAIR: "3A7BD5", PALE: "EEF3FA", PALE2: "F6F8FC", LIGNE: "C8D3E3",
  AMBRE: "D89A2B", ROUGE: "B03A2E", VERT: "2E7D4F", INK: "1E2124", GRIS: "5F656B", BLANC: "FFFFFF",
};
const H = "Segoe UI Semibold", B = "Segoe UI";
const W = 13.333, HT = 7.5, M = 0.6;
const HAUT = 1.45, BAS = 6.7;

const PARTIES = ["Contexte", "EM classique", "Inférence variationnelle", "Comparaison", "Mon travail", "Résultats", "Discussion"];

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "KANA TIODONG Icare Brichel";
pres.title = "Comparaison entre l'algorithme EM classique et l'EM variationnel";
pres.subject = "Soutenance du mémoire de Master recherche (avantages, inconvénients et applications)";
pres.company = "ENSPD, Université de Douala";
pres.theme = { headFontFace: H, bodyFontFace: B };

const EQ = (n) => path.join(ICI, "visuels_jury", "eq_" + n + ".png");
const VIS = (f) => { const b = path.join(ICI, "visuels_bleu", f + ".png"); return fs.existsSync(b) ? b : path.join(ICI, "visuels", f + ".png"); };
const VISM = (f) => path.join(ICI, "visuels", "memoire", f + ".png");
const FIGM = (f) => path.join(RACINE, "memoire", "figures", f + ".png");
const LOGO = (f) => path.join(ICI, "logos", f);

function taille(p) { const b = fs.readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; }
function image(s, p, x, y, w, h, o = {}) {
  if (!fs.existsSync(p)) throw new Error("image absente : " + p);
  const t = taille(p), r = Math.min(w / t.w, h / t.h), iw = t.w * r, ih = t.h * r;
  const dx = o.align === "left" ? 0 : o.align === "right" ? w - iw : (w - iw) / 2;
  const dy = o.valign === "top" ? 0 : (h - ih) / 2;
  s.addImage({ path: p, x: x + dx, y: y + dy, w: iw, h: ih, altText: o.alt || path.basename(p) });
  return { x: x + dx, y: y + dy, w: iw, h: ih };
}
// Équation : taille naturelle (rendu 26 pt à 300 ppp) multipliée par o.echelle (0,62 par défaut, soit environ 16 pt)
function eq(s, nom, x, y, o = {}) {
  const p = EQ(nom);
  if (!fs.existsSync(p)) throw new Error("équation absente : " + nom);
  const t = taille(p);
  let k = (o.echelle || 0.62) * 1.25;
  let w = (t.w / 300) * k, h = (t.h / 300) * k;
  const maxW = o.w || (W - 2 * M), maxH = o.h || 9;
  const r = Math.min(1, maxW / w, maxH / h); w *= r; h *= r;
  const dx = o.align === "center" ? (maxW - w) / 2 : o.align === "right" ? maxW - w : 0;
  s.addImage({ path: p, x: x + dx, y, w, h, altText: "Équation " + nom });
  return { w, h, x: x + dx };
}
// Renvois « diapositive N » : renumérotés selon O.MAP (version courte), inchangés sinon
const ETAT = { MAP: null };
function renum(t) {
  if (!ETAT.MAP || typeof t !== "string") return t;
  return t.replace(/(diapositives? |diapos )(\d+(?:(?: et | à |-|, )\d+)*)/g, (m, mot, nums) => mot + nums.replace(/\d+/g, (n) => String(ETAT.MAP[n] || n)));
}
function texte(s, t, o) { if (!o.brut) t = renum(t); s.addText(t, Object.assign({ isTextBox: true, fontFace: B, fontSize: 16, color: C.INK, margin: 0, valign: "top" }, o)); }
function rect(s, x, y, w, h, c, o = {}) { s.addShape(pres.shapes.RECTANGLE, Object.assign({ x, y, w, h, fill: { color: c }, line: { color: o.bord || c, width: o.bord ? 1 : 0 } }, o.extra || {})); }
// Paragraphes à début gras : [["Début", " suite"], "simple"]
function points(s, items, x, y, w, h, fs = 15, o = {}) {
  const runs = [];
  items.forEach((it, i) => {
    let [gras, suite] = Array.isArray(it) ? it : ["", it];
    suite = renum(suite);
    const fin = i < items.length - 1;
    const puce = o.puces === false ? "" : "▪ ";
    if (puce) runs.push({ text: puce, options: { color: o.couleurPuce || C.CLAIR } });
    if (gras) runs.push({ text: gras, options: { bold: true, color: o.couleurGras || C.FONCE } });
    runs.push({ text: suite || "", options: { color: o.couleur || C.INK, breakLine: fin } });
  });
  s.addText(runs, { x, y, w, h, isTextBox: true, fontFace: B, fontSize: fs, margin: 0, valign: o.valign || "top", paraSpaceAfter: o.espace ?? 5 });
}
// Encadré à bandeau titre
function carte(s, x, y, w, h, titre, contenu, o = {}) {
  const c = o.couleur || C.BLEU;
  rect(s, x, y, w, h, o.fond || C.PALE);
  rect(s, x, y, w, 0.4, c);
  texte(s, titre, { x: x + 0.12, y, w: w - 0.24, h: 0.4, fontFace: H, fontSize: o.tt || 14, color: C.BLANC, valign: "middle" });
  if (contenu) points(s, contenu, x + 0.12, y + 0.5, w - 0.24, h - 0.58, o.fs || 13, Object.assign({}, o, { couleur: o.couleurTexte }));
}
function etiquette(s, t, x, y, w, c = C.AMBRE) {
  rect(s, x, y, w, 0.3, c);
  texte(s, t, { x, y, w, h: 0.3, fontSize: 11, bold: true, color: C.BLANC, align: "center", valign: "middle" });
}
function source(s, t) { texte(s, t, { x: M, y: 6.72, w: W - 2 * M, h: 0.26, fontSize: 10.5, color: C.GRIS, italic: true }); }

// Tableau natif : entete [..], lignes [[..]], o.colW, o.fs, o.surligne (indices de lignes)
function tableau(s, entete, lignes, x, y, w, o = {}) {
  const fs = o.fs || 12;
  const sur = new Set(o.surligne || []);
  const rows = [entete.map((v) => ({ text: v, options: { bold: true, color: C.BLANC, fill: { color: C.FONCE } } }))];
  lignes.forEach((l, i) => rows.push(l.map((v, j) => ({
    text: String(v), options: { bold: j === 0 || sur.has(i), color: j === 0 ? C.FONCE : C.INK, fill: { color: sur.has(i) ? "FCEFD6" : (i % 2 ? C.PALE : C.BLANC) } },
  }))));
  s.addTable(rows, Object.assign({ x, y, w, fontFace: B, fontSize: fs, valign: "middle", border: { type: "solid", pt: 0.6, color: C.LIGNE }, margin: [0.03, 0.06, 0.03, 0.06] },
    o.colW ? { colW: o.colW } : {}, o.rowH ? { rowH: o.rowH } : {}));
}

// Notes du présentateur : structure fixe
function notes(n) {
  const L = [];
  L.push("OBJECTIF DE LA DIAPOSITIVE");
  L.push(n.objectif);
  if (n.oral) { L.push(""); L.push("CE QUE JE DIS AU JURY"); L.push(n.oral); }
  if (n.formules) { L.push(""); L.push("FORMULES ET SYMBOLES"); n.formules.forEach((f) => L.push("• " + f)); }
  if (n.simple) { L.push(""); L.push("EXPLICATION SIMPLE (POUR UN DÉBUTANT)"); L.push(n.simple); }
  if (n.questions && n.questions.length) {
    L.push(""); L.push("QUESTIONS PROBABLES DU JURY ET RÉPONSES");
    n.questions.forEach(([q, r], i) => { L.push("Q" + (i + 1) + ". " + q); L.push("R. " + r); });
  }
  if (n.renvoi) { L.push(""); L.push("RENVOI AU MÉMOIRE : " + n.renvoi); }
  return n.brut ? L.join("\n") : renum(L.join("\n"));
}

let numero = 0;
const REGISTRE = [];
function page(d) {
  numero += 1;
  const s = pres.addSlide();
  s.background = { color: C.BLANC };
  rect(s, 0, 0, W, 0.1, C.FONCE);
  rect(s, 0, 0.1, W, 0.035, C.CLAIR);
  rect(s, M - 0.22, 0.38, 0.07, 0.86, C.CLAIR);
  s.addText([
    { text: d.section || "", options: { fontFace: B, fontSize: 12.5, color: C.CLAIR, breakLine: true } },
    { text: d.titre, options: { fontFace: H, fontSize: d.tt || 25, color: C.FONCE } },
  ], { x: M, y: 0.3, w: W - 2 * M - (d.reserve ? 1.5 : 0), h: 1.0, isTextBox: true, margin: 0, valign: "middle" });
  if (d.reserve) etiquette(s, "RÉSERVE", W - M - 1.3, 0.45, 1.3);
  // pied de page
  s.addShape(pres.shapes.LINE, { x: M, y: 7.0, w: W - 2 * M, h: 0, line: { color: C.LIGNE, width: 0.75 } });
  const runs = [];
  PARTIES.forEach((p, i) => {
    runs.push({ text: p, options: i === d.partie ? { bold: true, color: C.BLEU } : { color: "8A9196" } });
    if (i < PARTIES.length - 1) runs.push({ text: "  ·  ", options: { color: "B0B6BB" } });
  });
  s.addText(runs, { x: M, y: 7.06, w: 10.8, h: 0.28, isTextBox: true, fontFace: B, fontSize: 10.5, margin: 0, valign: "top" });
  texte(s, String(numero), { x: W - M - 1.0, y: 7.06, w: 1.0, h: 0.28, fontSize: 10.5, color: C.GRIS, align: "right" });
  if (d.notes) s.addNotes(notes(d.notes));
  REGISTRE.push({ numero, titre: d.titre, reserve: !!d.reserve });
  return s;
}

function couverture(titre) { numero += 1; REGISTRE.push({ numero, titre, reserve: false }); }

module.exports = { D: {}, ETAT, renum, couverture, pres, C, H, B, W, HT, M, HAUT, BAS, EQ, VIS, VISM, FIGM, LOGO, image, eq, texte, rect, points, carte, etiquette, source, tableau, notes, page, REGISTRE, RACINE };
