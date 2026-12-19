// Version courte de la présentation au jury (D-30) : 30 diapositives d'exposé, puis les 5 de réserve après les remerciements.
// Mêmes diapositives que jury.js (fonctions O.D[n]) ; 7 diapositives fusionnées sont définies ici.
// Les renvois « diapositive N » des notes et des textes sont écrits avec les numéros de la version à 43
// et renumérotés automatiquement par O.ETAT.MAP.
// Usage (depuis ce dossier) :  python equations_jury.py  puis  node jury30.js [sortie.pptx]
const path = require("path");
const O = require("./jury_outils");
require("./jury_p1")(O);
require("./jury_p2")(O);
require("./jury_p3")(O);
const { pres, C, H, B, W, M, HAUT, BAS, image, eq, texte, rect, points, carte, etiquette, source, tableau, page, VIS, VISM, FIGM } = O;
const blanc = { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" };
const num = (s, n, x, y) => texte(s, "(" + n + ")", { x, y, w: 0.8, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });

// Ancien numéro (version à 43) -> nouveau numéro (version à 30, réserve en 31 à 35)
O.ETAT.MAP = {
  1: 1, 2: 2, 3: 3, 4: 4, 7: 4, 5: 5, 6: 6, 8: 6, 9: 7, 10: 8, 12: 9, 13: 10, 14: 11, 15: 11, 16: 12, 17: 13, 18: 13,
  19: 14, 20: 15, 22: 16, 23: 17, 24: 17, 25: 18, 26: 18, 27: 19, 28: 19, 29: 20, 30: 21, 31: 22, 32: 23, 34: 24, 35: 25,
  38: 26, 39: 27, 40: 28, 41: 29, 42: 29, 43: 30, 11: 31, 21: 32, 33: 33, 36: 34, 37: 35,
};

// ───────────── Plan (version courte)
function plan() {
  const s = page({ partie: -1, section: "Plan de la présentation", titre: "Une progression en sept parties",
    notes: {
      brut: true,
      objectif: "Donner au jury la carte de la présentation : d'abord les fondements (histoire, EM, inférence variationnelle), puis la comparaison théorique, puis mon travail et ses résultats.",
      oral: "Je commence par le contexte et l'histoire des modèles de mélange et de l'EM, puis j'explique l'EM classique et ses limites. Je présente ensuite l'inférence variationnelle et l'EM variationnel, en distinguant les équations générales et celles du modèle que j'ai implémenté. Je compare les deux méthodes en théorie, puis je présente ma problématique, mon protocole, mes résultats et leur discussion. Après les remerciements, cinq diapositives de réserve (31 à 35) sont prêtes pour vos questions : propriétés de l'EM, équations du modèle implémenté, Iris, temps de calcul, pLSA contre LDA.",
      simple: "On construit d'abord les outils (parties 1 à 4), puis on les utilise pour répondre à une question précise (parties 5 à 7).",
      questions: [["Pourquoi tant de théorie avant les résultats ?", "Parce que mes résultats ne se comprennent qu'avec les mécanismes : par exemple, l'élagage du VB vient de la fonction digamma dans E[log πk], et la sous-couverture des intervalles vient de l'hypothèse du champ moyen. Sans ces bases, les chiffres ne seraient pas interprétables."]],
    } });
  const items = [
    ["1", "Contexte et origines", "groupes cachés, histoire des mélanges et de l'EM, GMM", "3 à 5"],
    ["2", "L'EM classique", "log d'une somme, Jensen, étapes E et M, limites, BIC", "6 à 10"],
    ["3", "Inférence variationnelle et EM variationnel", "Bayes, KL, ELBO, trois niveaux, champ moyen, priors, élagage", "11 à 16"],
    ["4", "Comparaison théorique", "tableau comparatif sur onze critères", "17"],
    ["5", "Mon travail de recherche", "problématique, hypothèses, protocole, métriques, données", "18 à 20"],
    ["6", "Résultats", "référence, hyperparamètres, S1 à S10, prix, incertitude", "21 à 25"],
    ["7", "Discussion et conclusion", "bilan des 63 décisions, limites, conclusion, perspectives", "26 à 28"],
  ];
  items.forEach((it, i) => {
    const y = HAUT + 0.02 + i * 0.66;
    rect(s, M, y, 0.56, 0.56, i < 4 ? C.BLEU : C.FONCE);
    texte(s, it[0], { x: M, y, w: 0.56, h: 0.56, fontFace: H, fontSize: 21, color: C.BLANC, align: "center", valign: "middle" });
    texte(s, it[1], { x: M + 0.8, y, w: 5.2, h: 0.56, fontFace: H, fontSize: 18, color: C.FONCE, valign: "middle" });
    texte(s, it[2], { x: M + 6.0, y, w: 5.0, h: 0.56, fontSize: 14, color: C.INK, valign: "middle" });
    texte(s, "diapos " + it[3], { brut: true, x: W - M - 1.4, y, w: 1.4, h: 0.56, fontSize: 12, color: C.GRIS, align: "right", valign: "middle" });
  });
  rect(s, M, HAUT + 4.72, W - 2 * M, 0.45, C.PALE);
  texte(s, "Réserve, après les remerciements (31 à 35) : propriétés de l'EM, équations du modèle implémenté, Iris, temps de calcul, pLSA contre LDA.", { brut: true, x: M + 0.15, y: HAUT + 4.72, w: W - 2 * M - 0.3, h: 0.45, fontSize: 12.5, color: C.FONCE, valign: "middle" });
}

// ───────────── Histoire des mélanges et de l'EM (anciennes 4 et 7)
function histoire() {
  const s = page({ partie: 0, section: "Partie 1 · Historique des modèles de mélange et de l'algorithme EM", titre: "Des premiers mélanges (1886) à l'algorithme EM (1977)",
    notes: {
      objectif: "Situer historiquement les modèles de mélange et l'EM, en séparant ceux qui ont posé l'idée statistique du mélange et ceux qui ont donné l'algorithme d'estimation ; ne pas confondre l'origine du modèle et celle de l'EM.",
      oral: "L'idée de mélange est ancienne. En 1886, Simon Newcomb modélise des erreurs d'observation par un mélange de lois normales pour traiter les observations discordantes. En 1894, Karl Pearson ajuste un mélange de deux lois normales à des mesures de crabes de Naples, par la méthode des moments. Ces travaux posent l'idée, pas l'algorithme moderne. Côté estimation, Hartley traite en 1958 le maximum de vraisemblance avec des données incomplètes ; Baum et ses coauteurs donnent en 1970 l'algorithme des chaînes de Markov cachées ; Orchard et Woodbury formulent en 1972 le principe de l'information manquante ; Day estime en 1969 un mélange de normales par maximum de vraisemblance ; Rubin publie en 1976 le cadre des données manquantes. En 1977, Dempster, Laird et Rubin publient dans le JRSS série B l'article qui donne la forme générale en deux étapes E et M, le nom de l'algorithme et la propriété de croissance de la vraisemblance. Wu précise la convergence en 1983. Bishop (2006) est la référence moderne que suit mon code, section 10.2. L'article de 1977 ne précise pas la part de chacun des trois auteurs ; je ne leur attribue donc pas de contributions séparées. Newcomb, Pearson, Day et Rubin 1976 ne sont pas dans la bibliographie du mémoire : je les ai ajoutés pour l'historique, après vérification.",
      formules: ["Aucune formule ici : la forme générale E/M est détaillée aux diapositives 9 et 10."],
      simple: "D'abord, des statisticiens ont eu l'idée : « ces données ressemblent à deux cloches superposées ». Près d'un siècle plus tard, trois statisticiens ont montré que plusieurs astuces de calcul étaient une seule et même méthode, l'EM, qui améliore toujours l'ajustement.",
      questions: [
        ["Qui a inventé les modèles de mélange ?", "On ne peut pas désigner un inventeur unique. Newcomb (1886) et Pearson (1894) sont les premiers usages couramment cités ; McLachlan et Peel (2000) présentent cet historique."],
        ["Quelle est la contribution de chacun des trois auteurs de 1977 ?", "L'article ne la précise pas et je n'ai pas de source fiable pour la répartir ; je présente leur contribution commune : la formulation générale, le nom et la propriété de croissance."],
        ["La démonstration de convergence de 1977 était-elle complète ?", "Le théorème de convergence vers un point stationnaire est précisé par Wu (1983), sous des conditions de régularité. Le GMM à covariances libres ne les vérifie pas, la vraisemblance étant non bornée."],
        ["L'EM n'est-il qu'un algorithme pour les mélanges ?", "Non : il s'applique à tout modèle à données incomplètes (données manquantes, chaînes de Markov cachées, analyse factorielle…)."],
      ],
      renvoi: "Chapitre 2, section 2.1 ; bibliographie [22] Hartley, [23] Baum et al., [24] Orchard et Woodbury, [4] Dempster et al., [13] Wu, [30] McLachlan et Peel, [6] Bishop. Hors bibliographie du mémoire, références vérifiées : Newcomb 1886, Pearson 1894, Day 1969, Rubin 1976.",
    } });
  const ev = [
    ["1886", "Newcomb *", "mélange de normales pour les observations discordantes", "Amer. J. Math. 8, 343-366", C.CLAIR],
    ["1894", "Pearson *", "mélange de deux normales (crabes de Naples), méthode des moments", "Phil. Trans. R. Soc. A 185, 71-110", C.CLAIR],
    ["1958", "Hartley", "Maximum likelihood estimation from incomplete data", "Biometrics 14(2), 174-194", C.BLEU],
    ["1970", "Baum, Petrie, Soules, Weiss", "chaînes de Markov cachées (Baum-Welch)", "Ann. Math. Stat. 41(1), 164-171", C.BLEU],
    ["1977", "Dempster, Laird, Rubin", "Maximum likelihood from incomplete data via the EM algorithm", "JRSS-B 39(1), 1-38", C.AMBRE],
    ["1983", "Wu", "On the convergence properties of the EM algorithm", "Ann. Stat. 11(1), 95-103", C.BLEU],
    ["2006", "Bishop", "PRML : GMM bayésien et VB (section 10.2), base de mon code", "Springer", C.BLEU],
  ];
  ev.forEach((e, i) => {
    const y = HAUT + 0.05 + i * 0.66, fort = e[0] === "1977";
    rect(s, M, y, 0.95, 0.56, e[4]);
    texte(s, e[0], { x: M, y, w: 0.95, h: 0.56, fontFace: H, fontSize: 16, color: C.BLANC, align: "center", valign: "middle" });
    rect(s, M + 1.0, y, 7.0, 0.56, fort ? "FCEFD6" : C.PALE);
    s.addText([
      { text: e[1] + " : ", options: { bold: true, color: C.FONCE } },
      { text: e[2], options: { italic: true, color: C.INK, breakLine: true } },
      { text: e[3], options: { color: C.GRIS, fontSize: 10.5 } },
    ], { x: M + 1.1, y, w: 6.85, h: 0.56, isTextBox: true, fontFace: B, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  carte(s, M + 8.25, HAUT + 0.05, W - 2 * M - 8.25, 2.75, "Apport de l'article de 1977", [
    ["Forme générale : ", "deux étapes E et M pour tout modèle à données incomplètes."],
    ["Unification : ", "Hartley, Baum-Welch, Orchard et Woodbury en sont des cas particuliers."],
    ["Propriété : ", "la vraisemblance ne décroît jamais."],
  ], { fs: 12.5, couleur: C.AMBRE });
  carte(s, M + 8.25, HAUT + 3.0, W - 2 * M - 8.25, 1.75, "Deux histoires distinctes", [
    "Le modèle de mélange (Newcomb, Pearson) précède l'EM de près d'un siècle : l'EM est une méthode d'estimation, pas l'origine du modèle.",
  ], { fs: 12, puces: false });
  rect(s, M + 8.25, HAUT + 4.9, 0.22, 0.22, C.CLAIR); texte(s, "idée du mélange", { x: M + 8.55, y: HAUT + 4.86, w: 1.6, h: 0.3, fontSize: 11 });
  rect(s, M + 10.1, HAUT + 4.9, 0.22, 0.22, C.BLEU); texte(s, "estimation", { x: M + 10.4, y: HAUT + 4.86, w: 1.4, h: 0.3, fontSize: 11 });
  texte(s, "* Hors bibliographie du mémoire, références vérifiées (comme Day, Biometrika 56 (1969) 463-474, et Rubin, Biometrika 63 (1976) 581-592, cités à l'oral).", { x: M, y: 6.25, w: 8.0, h: 0.45, fontSize: 10, color: C.GRIS });
}

// ───────────── Log d'une somme et borne de Jensen (anciennes 6 et 8)
function definitions() {
  const s = page({ partie: 1, section: "Partie 2 · Le problème des données incomplètes et l'idée de l'EM", titre: "Le « log d'une somme » et la borne de Jensen",
    notes: {
      objectif: "Expliquer pourquoi on ne peut pas maximiser directement la vraisemblance d'un mélange (le logarithme porte sur une somme), poser le vocabulaire, et montrer d'où vient la borne inférieure que l'EM maximise.",
      oral: "L'EM, Espérance-Maximisation, estime les paramètres θ d'un modèle quand certaines variables Z ne sont pas observées. Si l'on observait les groupes z_i, la log-vraisemblance complète serait une somme de logarithmes simples : chaque groupe s'estimerait séparément, avec des formules fermées. Mais z est caché. La log-vraisemblance observée contient alors le logarithme d'une somme sur les K groupes : les paramètres de tous les groupes sont couplés et l'équation « dérivée nulle » n'a pas de solution fermée. La fonction a plusieurs maxima locaux, et elle est même non bornée quand une variance tend vers zéro. L'idée de l'EM passe par l'inégalité de Jensen : appliquée au logarithme, qui est concave, elle donne pour toute loi q(Z) une borne inférieure de ℓ(θ), l'ELBO(q, θ), éq. 1.6. L'EM maximise cette borne alternativement en q, c'est l'étape E, et en θ, c'est l'étape M. Cette même borne réapparaîtra dans l'EM variationnel : c'est le lien entre les deux algorithmes.",
      formules: [
        "Éq. 1.3 : ℓ_c(θ) = log p(X, Z | θ) = Σ_i log p(x_i, z_i | θ) : log-vraisemblance complète (si Z était observé).",
        "Éq. 1.4 : ℓ(θ) = log p(X | θ) = Σ_i log Σ_k p(x_i, z_i = k | θ) : log-vraisemblance observée, le log porte sur une somme.",
        "θ̂ = argmax_θ ℓ(θ) : estimateur du maximum de vraisemblance (EMV).",
        "X = {x_1, …, x_N} : observations ; Z = {z_1, …, z_N} : variables latentes ; θ = {π_k, μ_k, Σ_k} : paramètres ; L(θ) = p(X | θ) : vraisemblance.",
        "Éq. 1.5 (Jensen) : f(E[X]) ≥ E[f(X)] pour f concave.",
        "Éq. 1.6 : ℓ(θ) ≥ E_q[log p(X, Z | θ)] − E_q[log q(Z)] = ELBO(q, θ), pour toute loi q(Z) ; égalité quand q(Z) = p(Z | X, θ).",
      ],
      simple: "On ne sait pas monter directement au sommet de la montagne (la vraisemblance), parce que chaque point « hésite » entre plusieurs groupes. On construit donc un plancher qui touche la montagne là où l'on est ; on monte sur le plancher, puis on reconstruit un plancher plus haut, et ainsi de suite.",
      questions: [
        ["Pourquoi ne pas utiliser une descente de gradient directe ?", "C'est possible, mais il faut gérer les contraintes (π dans le simplexe, Σ définie positive) et choisir un pas. L'EM respecte les contraintes par construction, n'a pas de pas à régler et garantit que la vraisemblance ne diminue jamais."],
        ["Que veut dire « vraisemblance non bornée » ?", "Avec des covariances libres, une composante centrée sur un seul point avec une variance qui tend vers 0 fait tendre la densité vers l'infini. On cherche donc un maximum local raisonnable, et l'implémentation ajoute εI aux covariances (régularisation calibrée)."],
        ["Démontrez la borne 1.6.", "log p(X | θ) = log Σ_Z q(Z) [p(X, Z | θ) / q(Z)] ≥ Σ_Z q(Z) log [p(X, Z | θ) / q(Z)] par Jensen (log concave). Le membre de droite est l'ELBO(q, θ) ; l'écart est KL[q(Z) || p(Z | X, θ)] (diapositive 17)."],
        ["Pourquoi le logarithme ?", "La vraisemblance d'observations indépendantes est un produit de N densités, très petit ; le log le transforme en somme et ne change pas l'argument du maximum."],
      ],
      renvoi: "Sections 1.2 et 1.3, éq. 1.3 à 1.6 (théorème 1.1 de Jensen) ; section 1.7.2 (limite du théorème pour le GMM).",
    } });
  const wl = 6.45;
  carte(s, M, HAUT + 0.05, wl, 1.2, "Si Z était observé : vraisemblance complète (1.3)", null, { couleur: C.VERT });
  eq(s, "lc", M + 0.15, HAUT + 0.58, { echelle: 0.5, w: wl - 0.3 });
  carte(s, M, HAUT + 1.4, wl, 1.8, "Z est caché : le log porte sur une somme (1.4)", null, { couleur: C.ROUGE });
  eq(s, "l", M + 0.15, HAUT + 1.95, { echelle: 0.5, w: wl - 0.3 });
  texte(s, "Groupes couplés : pas de solution fermée ; maxima locaux ; vraisemblance non bornée (Σ_k → 0).", { x: M + 0.15, y: HAUT + 2.6, w: wl - 0.3, h: 0.55, fontSize: 12.5 });
  rect(s, M, HAUT + 3.35, wl, 0.7, C.PALE);
  eq(s, "mle", M + 0.2, HAUT + 3.47, { echelle: 0.55 });
  texte(s, "Objectif : l'EMV, sans forme fermée.", { x: M + 3.2, y: HAUT + 3.38, w: wl - 3.3, h: 0.64, fontSize: 13, color: C.FONCE, valign: "middle" });
  rect(s, M, HAUT + 4.2, wl, 0.95, C.PALE2, { bord: C.LIGNE });
  texte(s, [["X ", "observées ; "], ["Z ", "latentes (groupes) ; "], ["θ = {π_k, μ_k, Σ_k} ", "paramètres ; "], ["L(θ) = p(X | θ) ", "vraisemblance ; "], ["ℓ(θ) = log L(θ) ", "log-vraisemblance."]].flatMap((p) => [
    { text: p[0], options: { bold: true, color: C.FONCE } }, { text: p[1], options: { color: C.INK } },
  ]), { x: M + 0.15, y: HAUT + 4.25, w: wl - 0.3, h: 0.85, fontSize: 12.5, valign: "middle" });
  const xr = M + 6.7, wr = W - 2 * M - 6.7;
  carte(s, xr, HAUT + 0.05, wr, 1.3, "Inégalité de Jensen (1.5)", null);
  eq(s, "jensen", xr + 0.15, HAUT + 0.6, { echelle: 0.55, w: wr - 0.3 });
  carte(s, xr, HAUT + 1.55, wr, 1.6, "Borne inférieure de la log-vraisemblance (1.6)", null);
  eq(s, "borne", xr + 0.15, HAUT + 2.15, { echelle: 0.5, w: wr - 0.3 });
  rect(s, xr, HAUT + 3.35, wr, 1.8, C.FONCE);
  points(s, [["Étape E : ", "maximiser la borne en q : q(Z) = p(Z | X, θ^t), la borne touche ℓ(θ^t)."], ["Étape M : ", "maximiser la borne en θ, q fixé."], ["La même borne ", "sert à l'EM variationnel (diapositive 17)."]], xr + 0.15, HAUT + 3.45, wr - 0.3, 1.65, 13.5, blanc);
  source(s, "Source : mémoire, sections 1.2-1.3, éq. 1.3 à 1.6 ; Dempster, Laird et Rubin (1977) ; Neal et Hinton (1998).");
}

// ───────────── ELBO et trois niveaux (anciennes 17 et 18)
function elbo() {
  const s = page({ partie: 2, section: "Partie 3 · ELBO, divergence KL et trois niveaux d'inférence", titre: "log p(X) = ELBO + KL : une même borne pour l'EM et le VB",
    notes: {
      objectif: "Présenter la décomposition fondamentale et l'ELBO, montrer pourquoi maximiser l'ELBO revient à minimiser la KL, distinguer maximiser une vraisemblance et maximiser une borne, et montrer (Neal et Hinton) que l'EM est un cas particulier de l'inférence variationnelle ; introduire le MAP-EM.",
      oral: "Voici l'équation centrale du mémoire. Le logarithme de l'évidence se décompose en deux termes : l'ELBO, que l'on sait calculer, et la KL entre q et le vrai posterior, que l'on ne sait pas calculer. Comme log p(X) ne dépend pas de q, augmenter l'ELBO fait diminuer la KL d'autant : maximiser l'ELBO rapproche q du posterior. Et comme la KL est positive, l'ELBO est une borne inférieure, d'où son nom, Evidence Lower BOund. La même décomposition existe à θ fixé : c'est celle de l'EM. Dans l'EM, l'étape E annule la KL, la borne touche la log-vraisemblance, et on maximise donc bien ℓ(θ). Dans le VB, la famille factorisée ne contient pas le posterior : la KL reste positive et on maximise une borne. Neal et Hinton (1998) en tirent une lecture unifiée : si l'on restreint q(θ) à une masse de Dirac au point θ̂, on retrouve l'ELBO de l'EM. D'où trois niveaux, sur la figure : l'EM, avec θ ponctuel et q(Z) exact ; l'EM variationnel à θ ponctuel, comme la LDA de mon code ; et le VB complet, avec une loi sur θ. Entre l'EM et le VB, j'ajoute le MAP-EM : mêmes priors Normal-Wishart que le VB, Dirichlet plat, mais θ ponctuel. Il sépare l'effet des priors de l'effet de l'inférence bayésienne complète.",
      formules: [
        "Éq. 1.12 : log p(X) = ELBO(q) + KL[q(Z, θ) || p(Z, θ | X)] (VB complet).",
        "Forme à θ fixé (cadre EM) : log p(X | θ) = ELBO(q, θ) + KL[q(Z) || p(Z | X, θ)].",
        "Éq. 1.18 : ELBO(q) = E_q[log p(X, Z, θ)] − E_q[log q(θ, Z)] ; − E_q[log q] est l'entropie de q.",
        "Éq. 3.1 : ELBO(q(Z), q(θ)) = E_{q(Z)q(θ)}[log p(X, Z | θ)] + E_{q(θ)}[log p(θ)] − E_{q(Z)}[log q(Z)] − E_{q(θ)}[log q(θ)].",
        "Éq. 3.2 : avec q(θ) = δ_θ̂, ELBO ≈ E_{q(Z)}[log p(X, Z | θ̂)] − E_{q(Z)}[log q(Z)] ; le « ≈ » vient de l'entropie de la Dirac (infinie mais constante) et du terme de prior (présent dans le MAP-EM).",
        "MAP-EM : maximise ℓ(θ) + log p(θ) ; même étape E que l'EM, étape M modifiée par les priors.",
      ],
      simple: "Une hauteur fixe (log p(X)) est partagée en deux morceaux : ce que l'on sait mesurer (ELBO) et l'erreur de l'approximation (KL). Plus le premier grandit, plus l'erreur rétrécit. L'EM, le MAP-EM et le VB sont la même recette avec trois niveaux de prudence sur les paramètres.",
      questions: [
        ["Démontrez la décomposition.", "log p(X) = Σ q log [p(X, Z, θ) / p(Z, θ | X)] = Σ q log [p(X, Z, θ) / q] + Σ q log [q / p(Z, θ | X)] = ELBO + KL, en ajoutant puis retranchant log q."],
        ["Peut-on comparer l'ELBO du VB et la log-vraisemblance de l'EM ?", "Non directement : l'une est une borne de l'évidence, l'autre une vraisemblance maximisée. Je compare donc les méthodes par la log-vraisemblance hors échantillon."],
        ["Pourquoi « ≈ » et pas « = » dans l'équation 3.2 ?", "L'entropie d'une masse de Dirac est −∞ ; on passe à la limite d'une loi de plus en plus concentrée, et les termes divergents ne dépendent pas de θ̂. Le mémoire redémontre l'équivalence par ce passage à la limite."],
        ["Pourquoi le MAP-EM est-il important pour vos conclusions ?", "Si le MAP-EM réduit autant les ajustements dégénérés que le VB, l'effet vient des priors et non de l'inférence variationnelle. C'est ce que montrent HP7 et HS6."],
      ],
      renvoi: "Section 1.6.2 (éq. 1.12), section 1.8.2 b) (éq. 1.17 et 1.18) ; section 3.4.1 (éq. 3.1 et 3.2), section 3.4.2 (figure 3.1, trois niveaux), section 3.4.3 (MAP-EM).",
    } });
  const wl = 7.6;
  rect(s, M, HAUT + 0.05, wl, 0.75, "FCEFD6");
  eq(s, "decomp", M + 0.2, HAUT + 0.15, { echelle: 0.6, w: 6.6 });
  num(s, "1.12", M + 6.7, HAUT + 0.25);
  texte(s, "À θ fixé (cadre EM) :", { x: M, y: HAUT + 0.95, w: 3, h: 0.3, fontSize: 12.5, color: C.GRIS });
  eq(s, "decomp_em", M + 0.2, HAUT + 1.28, { echelle: 0.5, w: 7.2 });
  rect(s, M, HAUT + 1.9, wl, 0.75, C.PALE);
  eq(s, "elbo", M + 0.2, HAUT + 2.0, { echelle: 0.58, w: 6.6 });
  num(s, "1.18", M + 6.7, HAUT + 2.12);
  carte(s, M, HAUT + 2.85, 3.7, 2.3, "Pourquoi maximiser l'ELBO ?", ["log p(X) ne dépend pas de q.", "ELBO ↑ ⟺ KL ↓ : q se rapproche du posterior.", "KL ≥ 0 : l'ELBO est une borne inférieure."], { fs: 12.5 });
  carte(s, M + 3.9, HAUT + 2.85, 3.7, 2.3, "Vraisemblance ou borne ?", [["EM : ", "l'étape E annule la KL, on maximise ℓ(θ)."], ["VB : ", "la KL reste > 0 (famille factorisée), on maximise une borne."]], { fs: 12.5, couleur: C.AMBRE });
  const xr = M + 7.85, wr = W - 2 * M - 7.85;
  texte(s, "Trois niveaux (Neal et Hinton, 1998)", { x: xr, y: HAUT, w: wr, h: 0.32, fontFace: H, fontSize: 13.5, color: C.BLEU });
  image(s, VISM("trois_niveaux"), xr, HAUT + 0.35, wr, 2.55);
  texte(s, "Figure 3.1 du mémoire.", { x: xr, y: HAUT + 2.9, w: wr, h: 0.28, fontSize: 10.5, color: C.GRIS, align: "center" });
  rect(s, xr, HAUT + 3.25, wr, 1.9, C.FONCE);
  points(s, [["EM : ", "q(θ) réduit à une Dirac en θ̂ (éq. 3.2)."], ["MAP-EM : ", "θ ponctuel, priors du VB."], ["VB : ", "une loi q(θ)."], ["Une généralisation, ", "non une méthode opposée."]], xr + 0.15, HAUT + 3.33, wr - 0.3, 1.78, 12.5, blanc);
  source(s, "Source : mémoire, sections 1.6.2, 1.8.2 et 3.4, figure 3.1 ; Neal et Hinton (1998) ; Blei, Kucukelbir et McAuliffe (2017).");
}

// ───────────── Problématique et hypothèses (anciennes 25 et 26)
function problematique() {
  const s = page({ partie: 4, section: "Partie 5 · Problématique, thèse défendue et hypothèses", titre: "Que gagne-t-on, et que perd-on, en passant de l'EM au VB ?",
    notes: {
      objectif: "Énoncer la problématique exacte du mémoire, la thèse défendue, et les cinq hypothèses de recherche (tableau 3.4) avec, pour chacune, la question qu'elle traduit et ses tests ; rappeler les objectifs spécifiques à l'oral.",
      oral: "Ma problématique est la suivante : que gagne-t-on, et que perd-on, en passant de l'EM classique à l'EM variationnel, et sur quelles preuves ces gains et ces pertes reposent-ils ? Elle vient d'un constat de l'état de l'art : les avantages du VB, comme le choix automatique de K ou l'incertitude, sont surtout établis par des arguments et des illustrations, rarement par des comparaisons répliquées et équitables. La thèse que je défends : le VB ne bat pas l'EM ; il déplace la sélection de K vers les hyperparamètres et Kmax, apporte une incertitude approchée, au prix d'un coût et d'une sensibilité aux priors. Je la décompose en cinq hypothèses réfutables, chacune rattachée à des tests déclarés avant les calculs. RH1 : quand la structure est identifiable, VB et EM-BIC sont équivalents ; sinon, le sens dépend du contexte. RH2 : le K du VB dépend de ses hyperparamètres au moins autant que celui de l'EM de ses propres choix. RH3 : les intervalles du VB sont trop étroits, le bootstrap de l'EM plus proche du nominal. RH4 : à petit effectif, moins d'ajustements dégénérés pour le VB, effet des priors. RH5 : un VB coûte plus qu'un EM, mais le pipeline EM-BIC coûte plus en temps total. Les objectifs spécifiques en découlent : fondements communs et implémentation à partir des mêmes équations, choix de K, incertitude et dégénérescence, coût, et application aux prix du Cameroun avec un guide de choix.",
      simple: "On entend souvent que le VB est « mieux » que l'EM. Je ne l'ai pas supposé : j'ai écrit à l'avance cinq affirmations que l'on peut prendre en défaut, et le test qui trancherait chacune.",
      questions: [
        ["Votre thèse n'est-elle pas posée avant les résultats ?", "Si, c'est une thèse à éprouver, formulée en hypothèses réfutables avant les calculs, avec des tests déclarés à l'avance. Plusieurs décisions sont d'ailleurs contraires (4) ou non tranchées (22), et je les rapporte."],
        ["Où est l'originalité ?", "Dans la façon de comparer plutôt que dans un algorithme nouveau : même code, mêmes équations, même critère d'arrêt, base EM-BIC et EM-ICL, comparateur MAP-EM, tests d'équivalence, et un cas réel du Cameroun."],
        ["Pourquoi des tests d'équivalence pour RH1 ?", "Parce que RH1 prédit une absence de différence. Un test classique non significatif ne prouve pas l'équivalence ; le TOST la démontre à une marge fixée (0,05 pour l'ARI)."],
        ["Que signifient HS, HP, HPP et HT ?", "HS : scénarios synthétiques ; HP : cas des prix ; HPP : comparaisons de prévision sur les prix ; HT : texte (pLSA contre LDA)."],
      ],
      renvoi: "Introduction (problématique, thèse défendue, objectifs spécifiques) ; chapitre 2, section 2.6 (limites de la littérature) ; tableau 3.4 (hypothèses et tests), tableau 3.5 (plan des tests).",
    } });
  rect(s, M, HAUT + 0.05, W - 2 * M, 0.95, C.FONCE);
  texte(s, "« Que gagne-t-on, et que perd-on, en passant de l'EM classique à l'EM variationnel, et sur quelles preuves ces gains et ces pertes reposent-ils ? »", { x: M + 0.3, y: HAUT + 0.08, w: W - 2 * M - 0.6, h: 0.9, fontFace: H, fontSize: 16.5, color: C.BLANC, valign: "middle" });
  rect(s, M, HAUT + 1.12, W - 2 * M, 0.62, "FCEFD6", { bord: C.AMBRE });
  texte(s, [
    { text: "Thèse défendue : ", options: { bold: true, color: C.FONCE } },
    { text: "le VB ne bat pas l'EM ; il déplace la sélection de K vers les hyperparamètres (et Kmax), apporte une incertitude approchée, au prix d'un coût et d'une sensibilité aux priors.", options: { color: C.INK } },
  ], { x: M + 0.2, y: HAUT + 1.12, w: W - 2 * M - 0.4, h: 0.62, fontSize: 13, valign: "middle" });
  tableau(s, ["RH", "Question de recherche", "Hypothèse (tableau 3.4, résumée)", "Tests"], [
    ["RH1", "Le VB est-il meilleur que l'EM-BIC en général, ou le sens de l'écart dépend-il du contexte ?", "Structure identifiable : VB et EM-BIC équivalents ; sinon, le sens dépend du contexte.", "HS1, HS2, HS4, HS5, HS7, HP1, HP2, HPP1-3"],
    ["RH2", "Le K du VB dépend-il de ses hyperparamètres au moins autant que celui de l'EM de ses choix ?", "Oui : le choix de K se déplace vers α₀, les autres priors et Kmax.", "HS3, HP5, HPP5"],
    ["RH3", "Les intervalles à 90 % du VB couvrent-ils la vraie valeur 90 % du temps ?", "Non : trop étroits ; le bootstrap de l'EM plus proche du niveau nominal.", "HP6, HPP4"],
    ["RH4", "À petit effectif, le VB évite-t-il les solutions dégénérées, et grâce à quoi ?", "Moins d'ajustements dégénérés, par l'effet des priors (le MAP-EM l'obtient aussi).", "HS6, HP3, HP7, HT1, HPP6"],
    ["RH5", "Qu'est-ce qui coûte le plus : un VB, ou tout le pipeline EM-BIC ?", "Un VB coûte plus qu'un EM, mais le pipeline EM-BIC coûte plus en temps total.", "HP4"],
  ], M, HAUT + 1.92, W - 2 * M, { fs: 11.5, colW: [0.65, 4.55, 4.55, 2.38] });
  source(s, "Source : mémoire, introduction (problématique et thèse défendue) et tableau 3.4 ; questions reformulées à partir des hypothèses.");
}

// ───────────── Protocole et métriques (anciennes 27 et 28)
function protocole() {
  const s = page({ partie: 4, section: "Partie 5 · Méthodologie : protocole, métriques et règle de décision", titre: "Un protocole équitable et des tests déclarés à l'avance",
    notes: {
      objectif: "Présenter le protocole (bras comparés, conditions communes, règle unique pour K̂) puis les métriques et la règle de décision : différences appariées, TOST, Wilcoxon exact, Holm, et les quatre verdicts.",
      oral: "Tous les bras sont ajustés sur les mêmes données, avec le même critère d'arrêt, le même nombre de relances et les mêmes graines. Les bras : EM-K avec le K de référence ; EM-Kmax, de même capacité que le VB ; EM-BIC et EM-ICL, qui balaient K de 1 à Kmax ; le MAP-EM ; et trois VB, à priors empiriques, diffus et calibrés. Une composante est active si N_k / N dépasse un seuil, et K̂ est le nombre de composantes actives, même règle pour tous. Le critère d'arrêt commun, figure 3.6, porte sur la log-vraisemblance pour l'EM et sur l'ELBO pour le VB ; aucun paramètre n'est choisi à la main, tous sont dans un registre. Les métriques : l'ARI de Hubert et Arabie, accord avec la vraie partition ; la log-vraisemblance hors échantillon ; l'erreur |K̂ − K| ; la fréquence d'ajustements dégénérés ; la couverture des intervalles à 90 % ; et le temps. Chaque test porte sur les différences appariées entre deux bras sur la même réplication. Pour une équivalence, le TOST, à une marge fixée à l'avance : 0,05 pour l'ARI, 0,05 nat pour la log-vraisemblance par observation. Pour une différence, le Wilcoxon exact. Holm contrôle les erreurs par famille et le nombre de réplications vient d'un calcul de puissance. Il y a 63 décisions, chacune conforme, contraire, non tranchée, ou différence sans sens prédit. Une équivalence non démontrée n'est pas une différence démontrée.",
      formules: [
        "d_r = A_r − B_r : différence appariée entre les bras A et B sur la réplication r.",
        "TOST (Schuirmann 1987) : H₀ : |μ_d| ≥ δ contre H₁ : |μ_d| < δ ; équivalence démontrée si les deux tests unilatéraux rejettent.",
        "δ : marge d'équivalence (0,05 pour l'ARI ; 0,05 nat ≈ log 1,05 pour la log-vraisemblance par observation ; une demi-composante pour |K̂ − K|).",
        "ARI = (indice de Rand − valeur attendue) / (maximum − valeur attendue), Hubert et Arabie (1985).",
        "Holm (1979) : p-valeurs ordonnées, seuil α/(m − i + 1) ; contrôle de l'erreur familiale.",
        "Composante active : N_k/N ≥ seuil (1 % par défaut) ; ajustement dégénéré : λ_min(Σ_k) < 10⁻⁶ × trace, ou N_k < D + 1.",
      ],
      simple: "Pour comparer deux coureurs, il faut la même piste, le même départ et le même chronomètre. Et pour dire « ils courent aussi vite », il ne suffit pas de ne pas voir de différence : il faut montrer qu'elle est plus petite qu'un seuil fixé à l'avance.",
      questions: [
        ["Pourquoi ne pas comparer simplement EM à K = 6 et VB à Kmax = 6 ?", "C'est défavorable à l'EM par construction : on lui impose 6 groupes alors qu'il a un moyen (BIC) de choisir. Cette comparaison ne sert qu'à illustrer l'élagage ; la base pertinente est EM-BIC et EM-ICL."],
        ["Comment le VB-cal est-il calibré ?", "Par une recherche aléatoire puis des divisions successives (Bergstra et Bengio 2012 ; Jamieson et Talwalkar 2016), en validation croisée, sur des graines disjointes de celles des tests."],
        ["Pourquoi une marge de 0,05 sur l'ARI ?", "C'est 5 % de l'écart entre un accord dû au hasard (0) et un accord parfait (1), choisi par l'importance pratique avant tout résultat (Lakens 2017) ; le mémoire rapporte la sensibilité à la moitié et au double de la marge."],
        ["Pourquoi Wilcoxon, et Holm plutôt que Bonferroni ?", "Les différences d'ARI ou de fréquences ne sont pas gaussiennes : Wilcoxon exact n'exige pas la normalité. Holm contrôle la même erreur familiale que Bonferroni en étant uniformément plus puissant."],
      ],
      renvoi: "Sections 3.8 (puissance), 3.9.1 (bras, figures 3.5 et 3.6), 3.9.2 (métriques), 3.9.3 (tests et règle de décision), 3.10 (calibrage) ; tableau 3.5. Hubert et Arabie (1985) est hors bibliographie du mémoire (le mémoire cite Steinley 2004).",
    } });
  tableau(s, ["Bras", "Rôle"], [
    ["EM-K", "EM au K de référence"],
    ["EM-Kmax", "même capacité que le VB"],
    ["EM-BIC, EM-ICL", "K choisi par balayage de 1 à Kmax (base pertinente)"],
    ["MAP-EM", "priors Normal-Wishart du VB, Dirichlet plat (α₀ = 1)"],
    ["VB-emp, VB-diff", "priors empiriques ; priors diffus"],
    ["VB-cal", "priors calibrés (validation croisée)"],
  ], M, HAUT + 0.05, 5.7, { fs: 11.5, colW: [1.6, 4.1] });
  rect(s, M, HAUT + 2.3, 5.7, 2.85, C.FONCE);
  points(s, [["Communs : ", "données, critère d'arrêt (figure 3.6), relances, graines."], ["Composante active : ", "N_k/N ≥ seuil (1 % par défaut)."], ["K̂ : ", "nombre de composantes actives, même règle pour tous."], ["Registre : ", "aucun paramètre choisi à la main."]], M + 0.2, HAUT + 2.45, 5.3, 2.6, 13.5, Object.assign({ espace: 9 }, blanc));
  const xr = M + 5.95, wr = W - 2 * M - 5.95;
  tableau(s, ["Métrique", "Ce qu'elle mesure"], [
    ["ARI (Hubert et Arabie 1985 *)", "accord avec la vraie partition (0 hasard, 1 parfait)"],
    ["Log-vraisemblance de test", "qualité prédictive (plug-in ; prédictive pour le VB)"],
    ["|K̂ − K|", "erreur sur le nombre de groupes (K connu)"],
    ["Ajustements dégénérés", "Σ_k quasi singulière, ou N_k < D + 1"],
    ["Couverture à 90 %", "part des intervalles contenant la vraie valeur"],
    ["Temps", "par itération et jusqu'au modèle final"],
  ], xr, HAUT + 0.05, wr, { fs: 11, colW: [2.35, wr - 2.35] });
  rect(s, xr, HAUT + 2.5, wr, 0.62, C.PALE);
  eq(s, "tost", xr + 0.12, HAUT + 2.58, { echelle: 0.4, w: wr - 0.24, h: 0.46 });
  texte(s, "TOST (marge 0,05) · Wilcoxon exact · Holm · puissance ≥ 0,8.", { x: xr, y: HAUT + 3.17, w: wr, h: 0.32, fontSize: 11.5, color: C.FONCE });
  const V = [["Conforme", "attendu par l'hypothèse", C.VERT], ["Contraire", "effet opposé démontré", C.ROUGE], ["Non tranché", "le test ne conclut pas", C.GRIS], ["Sans sens prédit", "différence, test non orienté", C.BLEU]];
  V.forEach((v, i) => {
    const col = i % 2, lig = Math.floor(i / 2), x = xr + col * (wr / 2), y = HAUT + 3.58 + lig * 0.42;
    rect(s, x, y, 1.45, 0.36, v[2]);
    texte(s, v[0], { x, y, w: 1.45, h: 0.36, fontFace: H, fontSize: 11, color: C.BLANC, align: "center", valign: "middle" });
    texte(s, v[1], { x: x + 1.52, y, w: wr / 2 - 1.58, h: 0.36, fontSize: 10.5, valign: "middle" });
  });
  rect(s, xr, HAUT + 4.5, wr, 0.65, C.FONCE);
  texte(s, "63 décisions. Une équivalence non démontrée n'est pas une différence démontrée.", { x: xr + 0.15, y: HAUT + 4.5, w: wr - 0.3, h: 0.65, fontSize: 12.5, color: C.BLANC, valign: "middle" });
  source(s, "Source : mémoire, sections 3.8 à 3.10, figures 3.5 et 3.6 ; Schuirmann (1987) ; Holm (1979). * Hubert et Arabie, J. Classification 2 (1985) 193-218, hors bibliographie du mémoire.");
}

// ───────────── Assemblage
const BIBLIO_30 = ["Baum", "Bishop, Pattern", "Kucukelbir", "Latent Dirichlet", "Corduneanu", "N. E. Day", "Dempster", "Diebold", "R. A. Fisher", "Ghahramani et M. J. Beal", "Hartley", "S. Holm", "Hubert", "An introduction to variational", "Kullback", "McLachlan", "Neal et G. E. Hinton", "Newcomb", "K. Pearson", "Programme alimentaire", "Peterson", "Rousseau", "Schuirmann", "Schwarz", "C. F. J. Wu", "M. J. Beal, « Variational", "Biernacki"];
const D = O.D;
D[1](); plan(); D[3](); histoire(); D[5](); definitions(); D[9](); D[10](); D[12](); D[13]();
D[15]({ histoire: true }); D[16](); elbo(); D[19](); D[20](); D[22](); D[24]();
problematique(); protocole(); D[29](); D[30](); D[31](); D[32](); D[34](); D[35]();
D[38](); D[39](); D[40](); D[41]({ choix: BIBLIO_30, fs: 9 }); D[43]();
[11, 21, 33, 36, 37].forEach((n) => D[n]());

const SORTIE = path.resolve(process.argv[2] || path.join(__dirname, "..", "Soutenance_jury_30_Icare.pptx"));
O.pres.writeFile({ fileName: SORTIE }).then(() => {
  const res = O.REGISTRE.filter((r) => r.reserve).map((r) => r.numero);
  console.log(O.REGISTRE.length + " diapositives (" + (O.REGISTRE.length - res.length) + " d'exposé) -> " + SORTIE);
  console.log("Réserve : " + res.join(", "));
});
