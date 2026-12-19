// Présentation au jury (D-29) : plan validé de 40 diapositives, plus bibliographie et remerciements.
// Usage (depuis ce dossier) :  python equations_jury.py  puis  node jury.js [sortie.pptx]
const path = require("path");
const O = require("./jury_outils");
require("./jury_p1")(O);
require("./jury_p2")(O);
require("./jury_p3")(O);
for (let n = 1; n <= 43; n++) if (n !== 42) O.D[n]();

const SORTIE = path.resolve(process.argv[2] || path.join(__dirname, "..", "Soutenance_jury_Icare.pptx"));
O.pres.writeFile({ fileName: SORTIE }).then(() => {
  const res = O.REGISTRE.filter((r) => r.reserve).map((r) => r.numero);
  console.log(O.REGISTRE.length + " diapositives -> " + SORTIE);
  console.log("Réserve : " + res.join(", "));
});
