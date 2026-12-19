// Diapositives 14 à 24 : inférence variationnelle, EM variationnel, priors, élagage, comparaison théorique.
module.exports = function (O) {
  const { pres, C, H, B, W, M, HAUT, BAS, image, eq, texte, rect, points, carte, etiquette, source, tableau, page, VIS, VISM, FIGM } = O;
  const blanc = { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" };
  const num = (s, n, x, y) => texte(s, "(" + n + ")", { x, y, w: 0.8, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });

  // ───────────── 14. Histoire de l'inférence variationnelle
  O.D[14] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Historique de l'inférence variationnelle", titre: "Du champ moyen de la physique au bayésien variationnel",
      notes: {
        objectif: "Retracer l'apparition de l'inférence variationnelle sans désigner d'inventeur unique, et distinguer l'idée (approximation de champ moyen) de son usage pour les modèles probabilistes et les mélanges.",
        oral: "L'inférence variationnelle n'a pas un inventeur unique. Sa racine est l'approximation de champ moyen de la physique statistique, introduite en apprentissage par Peterson et Anderson en 1987 pour les réseaux de neurones. La divergence de Kullback-Leibler, qu'elle minimise, date de 1951. Dans les années 1990, Hinton et van Camp (1993) l'utilisent pour les poids d'un réseau ; Saul, Jaakkola et Jordan (1996) développent le champ moyen pour les réseaux bayésiens sigmoïdes ; Jordan, Ghahramani, Jaakkola et Saul (1999) en donnent une introduction générale pour les modèles graphiques. Le passage au bayésien variationnel pour les mélanges se fait vers 2000 : Attias, que je cite pour l'historique sans l'avoir consulté ; Ghahramani et Beal pour les mélanges d'analyseurs factoriels, avec un choix du nombre de composantes ; Corduneanu et Bishop en 2001 pour la sélection de modèle dans les mélanges ; la thèse de Beal en 2003 unifie le cadre. Blei, Ng et Jordan l'appliquent au texte avec la LDA en 2003. Bishop (2006) en donne la forme pour le GMM que j'implémente. Ensuite viennent la grande échelle : Wainwright et Jordan (2008), l'inférence variationnelle stochastique de Hoffman et al. (2013), les auto-encodeurs variationnels de Kingma et Welling (2014), et la revue de Blei, Kucukelbir et McAuliffe (2017).",
        simple: "L'idée vient des physiciens : remplacer un système compliqué où tout interagit par des éléments indépendants plus simples. Les statisticiens l'ont reprise pour approcher des lois de probabilité impossibles à calculer exactement.",
        questions: [
          ["Qui a inventé l'EM variationnel ?", "Personne seul : il s'est construit entre 1987 et 2003. Pour les mélanges, Attias (2000), Ghahramani et Beal (2000), Corduneanu et Bishop (2001) et la thèse de Beal (2003) sont les jalons ; je suis les équations de Bishop (2006), section 10.2."],
          ["Pourquoi avoir cité Attias sans l'avoir lu ?", "Je l'indique honnêtement dans le mémoire : il est cité pour l'historique d'après les sources secondaires, mention « non consulté ». Je n'en tire aucun résultat."],
          ["Quelle différence entre inférence variationnelle et EM variationnel ?", "L'inférence variationnelle est le principe général (approcher une loi a posteriori par optimisation dans une famille). L'EM variationnel est un algorithme qui l'applique aux modèles à variables latentes en alternant des étapes de type E et M sur les facteurs de q."],
        ],
        renvoi: "Chapitre 2, section 2.2 (travaux antérieurs sur l'inférence variationnelle). Hors bibliographie du mémoire, références vérifiées : Kullback et Leibler 1951 ; Saul, Jaakkola et Jordan 1996 ; Jaakkola et Jordan 2000 ; Ghahramani et Beal 2000 ; Beal 2003 ; Wainwright et Jordan 2008.",
      } });
    const voies = [
      ["Racines", C.GRIS, [["1951", "Kullback et Leibler *", "divergence KL"], ["1987", "Peterson et Anderson", "champ moyen en apprentissage"]]],
      ["Méthodes variationnelles", C.BLEU, [["1993", "Hinton et van Camp", "poids d'un réseau"], ["1996", "Saul, Jaakkola, Jordan *", "champ moyen, réseaux sigmoïdes"], ["1999", "Jordan, Ghahramani, Jaakkola, Saul", "introduction, modèles graphiques"], ["2000", "Jaakkola et Jordan *", "estimation bayésienne variationnelle"]]],
      ["Bayésien variationnel et mélanges", C.AMBRE, [["2000", "Attias (non consulté)", "cadre VB, modèles graphiques"], ["2000", "Ghahramani et Beal *", "mélanges d'analyseurs factoriels"], ["2001", "Corduneanu et Bishop", "sélection de modèle, mélanges"], ["2003", "Beal * (thèse)", "cadre VB unifié"], ["2003", "Blei, Ng, Jordan", "LDA (texte)"], ["2006", "Bishop", "GMM bayésien, section 10.2"]]],
      ["Grande échelle et synthèses", C.FONCE, [["2008", "Wainwright et Jordan *", "familles exponentielles"], ["2013", "Hoffman et al.", "VI stochastique (SVI)"], ["2014", "Kingma et Welling", "auto-encodeurs variationnels"], ["2017", "Blei, Kucukelbir, McAuliffe", "revue pour statisticiens"]]],
    ];
    let y = HAUT + 0.02;
    const hs = [0.82, 1.18, 1.75, 1.18];
    voies.forEach((v, i) => {
      rect(s, M, y, 2.1, hs[i] - 0.08, v[1]);
      texte(s, v[0], { x: M + 0.08, y, w: 1.95, h: hs[i] - 0.08, fontFace: H, fontSize: 12.5, color: C.BLANC, valign: "middle" });
      const n = v[2].length, parLigne = 4, larg = (W - 2 * M - 2.25) / parLigne;
      v[2].forEach((e, j) => {
        const col = j % parLigne, lig = Math.floor(j / parLigne);
        const x = M + 2.25 + col * larg, yy = y + lig * 0.84;
        rect(s, x, yy, larg - 0.08, 0.76, C.PALE, { bord: v[1] });
        s.addText([
          { text: e[0] + "  ", options: { bold: true, color: v[1] === C.GRIS ? C.FONCE : v[1] } },
          { text: e[1], options: { bold: true, color: C.FONCE, breakLine: true } },
          { text: e[2], options: { color: C.INK, fontSize: 10.5 } },
        ], { x: x + 0.06, y: yy, w: larg - 0.2, h: 0.76, isTextBox: true, fontFace: B, fontSize: 11.5, margin: 0, valign: "middle" });
      });
      y += hs[i];
    });
    texte(s, "* Hors bibliographie du mémoire, référence vérifiée (voir bibliographie complète, diapositives 41-42). Aucun inventeur unique : l'idée s'est construite entre 1987 et 2003.", { x: M, y: 6.38, w: W - 2 * M, h: 0.32, fontSize: 10.5, color: C.GRIS });
  };

  // ───────────── 15. Pourquoi approximer
  O.D[15] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Fondements de l'inférence variationnelle", titre: "Le cadre bayésien et le problème de l'évidence p(X)",
      notes: {
        objectif: "Expliquer pourquoi on veut une loi a posteriori, et pourquoi on ne peut pas la calculer exactement dans un mélange : l'évidence p(X) est une intégrale et une somme intraitables." + (opt.histoire ? " Situer en une phrase l'origine de l'inférence variationnelle (bandeau du bas)." : ""),
        oral: "Le bayésien traite les paramètres comme des variables aléatoires. Avant les données, la loi a priori p(θ) résume ce que l'on sait ; après, la loi a posteriori p(θ | X) combine ce savoir et la vraisemblance par la formule de Bayes. Le problème est le dénominateur, l'évidence p(X). Pour un mélange, il faut intégrer sur tous les paramètres et sommer sur toutes les affectations possibles des N points aux K groupes, soit K puissance N termes : avec 300 points et 6 groupes, c'est astronomique. On ne peut donc pas calculer le posterior exact. Deux familles de solutions : l'échantillonnage (MCMC), exact asymptotiquement mais coûteux, et l'inférence variationnelle, qui cherche la meilleure approximation dans une famille simple. Pour le GMM, on choisit des priors conjugués : Dirichlet sur les poids, Normal-Wishart sur les moyennes et précisions, ce qui donne des mises à jour en forme fermée." + (opt.histoire ? " Un mot d'histoire, en bas de la diapositive : l'inférence variationnelle n'a pas d'inventeur unique. Elle vient de l'approximation de champ moyen de la physique, reprise en apprentissage par Peterson et Anderson en 1987 ; elle minimise la divergence de Kullback et Leibler (1951). Hinton et van Camp (1993), Saul, Jaakkola et Jordan (1996) et Jordan et al. (1999) la développent pour les réseaux et les modèles graphiques. Pour les mélanges, le bayésien variationnel apparaît vers 2000 avec Attias (cité pour l'historique, non consulté), Ghahramani et Beal, puis Corduneanu et Bishop (2001) et la thèse de Beal (2003) ; Bishop (2006) donne la forme du GMM que j'implémente. Viennent ensuite Wainwright et Jordan (2008), l'inférence stochastique (Hoffman et al. 2013), les auto-encodeurs variationnels (Kingma et Welling 2014) et la revue de Blei et al. (2017)." : ""),
        formules: [
          "Éq. 1.10 : p(θ | X) = p(X | θ) p(θ) / p(X), avec p(X) = ∫ p(X | θ) p(θ) dθ.",
          "p(θ) : loi a priori ; p(X | θ) : vraisemblance ; p(θ | X) : loi a posteriori ; p(X) : vraisemblance marginale ou évidence.",
          "Dans un mélange, p(X) = ∫ Σ_Z p(X, Z | θ) p(θ) dθ : la somme sur Z compte K^N affectations.",
          "Conjugaison : la loi a posteriori reste dans la famille de la loi a priori (Dirichlet-Catégorielle, Normal-Wishart-Gaussienne).",
          "Λ_k = Σ_k⁻¹ : matrice de précision.",
        ],
        simple: "La formule de Bayes est simple à écrire, mais son dénominateur demande d'additionner un nombre gigantesque de cas. On renonce au calcul exact et on cherche une bonne approximation.",
        questions: [
          ...(opt.histoire ? [["Qui a inventé l'EM variationnel ?", "Personne seul : il s'est construit entre 1987 et 2003. Pour les mélanges, Attias (2000), Ghahramani et Beal (2000), Corduneanu et Bishop (2001) et la thèse de Beal (2003) sont les jalons ; je suis les équations de Bishop (2006), section 10.2."]] : []),
          ["Pourquoi pas MCMC ?", "MCMC est asymptotiquement exact mais coûteux et son diagnostic de convergence est délicat ; dans un mélange, il souffre aussi du « label switching ». Le mémoire retient le VB pour sa vitesse et ses formes fermées, et propose une comparaison à un posterior par MCMC comme perspective, pour avoir une référence calibrée."],
          ["Qu'apporte la conjugaison ?", "Des mises à jour analytiques : chaque facteur de q reste dans la famille du prior (Dirichlet pour π, Normal-Wishart pour (μ_k, Λ_k)), on met seulement à jour ses paramètres."],
        ],
        renvoi: "Section 1.5 (cadre bayésien, éq. 1.10, distributions conjuguées) ; section 1.8.2 a)." + (opt.histoire ? " Historique : chapitre 2, section 2.2. Hors bibliographie du mémoire, références vérifiées : Kullback et Leibler 1951 ; Saul, Jaakkola et Jordan 1996 ; Jaakkola et Jordan 2000 ; Ghahramani et Beal 2000 ; Beal 2003 ; Wainwright et Jordan 2008." : ""),
      } });
    rect(s, M, HAUT + 0.05, W - 2 * M, 0.95, C.PALE);
    eq(s, "bayes", M + 0.25, HAUT + 0.15, { echelle: 0.62, w: 10.5 });
    num(s, "1.10", W - M - 1.0, HAUT + 0.35);
    const parts = [["p(θ)", "a priori", "ce que l'on sait avant"], ["p(X | θ)", "vraisemblance", "ce que disent les données"], ["p(θ | X)", "a posteriori", "ce que l'on sait après"], ["p(X)", "évidence", "constante de normalisation"]];
    parts.forEach((p, i) => {
      const x = M + i * 3.05;
      rect(s, x, HAUT + 1.2, 2.9, 1.05, i === 3 ? "FCEFD6" : C.PALE2, { bord: i === 3 ? C.AMBRE : C.LIGNE });
      texte(s, p[0], { x: x + 0.1, y: HAUT + 1.25, w: 2.7, h: 0.4, fontFace: "Cambria Math", fontSize: 17, color: C.FONCE, align: "center" });
      texte(s, p[1] + " : " + p[2], { x: x + 0.1, y: HAUT + 1.65, w: 2.7, h: 0.55, fontSize: 12, color: C.INK, align: "center" });
    });
    const hc = opt.histoire ? 2.12 : 2.65;
    carte(s, M, HAUT + 2.5, 6.1, hc, "Pourquoi p(X) est intraitable dans un mélange", [
      "p(X) = ∫ Σ_Z p(X, Z | θ) p(θ) dθ.",
      "La somme sur Z compte K^N affectations (N = 300, K = 6 : 6³⁰⁰ termes).",
      ["Solutions : ", "MCMC (exact asymptotiquement, coûteux) ou inférence variationnelle (approximation par optimisation)."],
    ], { couleur: C.AMBRE, fs: 13 });
    carte(s, M + 6.35, HAUT + 2.5, W - 2 * M - 6.35, hc, "Priors conjugués du GMM bayésien", null);
    eq(s, "priors", M + 6.5, HAUT + 3.05, { echelle: 0.42, w: W - 2 * M - 6.65 });
    points(s, ["Dirichlet sur les poids, Normal-Wishart sur (μ_k, Λ_k).", "Conjugaison : formes fermées dans l'EM variationnel."], M + 6.5, HAUT + 3.7, W - 2 * M - 6.65, hc - 1.25, 13);
    if (opt.histoire) {
      rect(s, M, HAUT + 4.72, W - 2 * M, 0.5, C.PALE2, { bord: C.LIGNE });
      texte(s, [
        { text: "Origine de l'inférence variationnelle : ", options: { bold: true, color: C.FONCE } },
        { text: "champ moyen de la physique (Peterson et Anderson 1987), KL (Kullback et Leibler 1951 *), réseaux et modèles graphiques (1993-1999), bayésien variationnel pour les mélanges vers 2000 (Ghahramani et Beal *, Corduneanu et Bishop 2001, Beal 2003 *), Bishop 2006.", options: { color: C.INK } },
      ], { x: M + 0.1, y: HAUT + 4.72, w: W - 2 * M - 0.2, h: 0.5, fontSize: 10.5, valign: "middle" });
    }
    source(s, "Source : mémoire, section 1.5, éq. 1.10 ; Bishop (2006), sections 2.2-2.3 et 10.2." + (opt.histoire ? " * Hors bibliographie du mémoire, référence vérifiée." : ""));
  };

  // ───────────── 16. KL
  O.D[16] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Fondements de l'inférence variationnelle", titre: "La divergence de Kullback-Leibler et ses deux effets",
      notes: {
        objectif: "Définir la divergence KL, ses propriétés, et expliquer les deux effets du choix de la KL inverse dans le VB : la recherche d'un mode et la sous-estimation de la variance.",
        oral: "Pour approcher le posterior p par une loi simple q, il faut mesurer leur écart. On utilise la divergence de Kullback-Leibler, introduite en 1951. Elle vaut l'espérance sous q du log du rapport q sur p. Elle est toujours positive ou nulle, et nulle seulement si q = p : c'est l'inégalité de Gibbs. Elle n'est pas symétrique et n'est donc pas une distance. Le VB minimise KL[q || p], dite KL inverse, car c'est la seule qu'on peut évaluer sans connaître p. Ce choix a deux effets distincts. Premier effet, dû à la KL inverse : q se concentre sur un mode du posterior plutôt que de les couvrir tous, comme sur la figure. Second effet, dû à la factorisation du champ moyen : même pour un posterior à un seul mode, q ignore les corrélations entre variables et sous-estime la variance. Ces deux effets donnent des intervalles trop étroits ; c'est ce que teste mon hypothèse RH3.",
        formules: [
          "Éq. 1.11 : KL[q || p] = E_q[log q(z) − log p(z)] = ∫ q(z) log[q(z)/p(z)] dz.",
          "Théorème 1.2 (Gibbs) : KL[q || p] ≥ 0, égalité si et seulement si q = p presque partout.",
          "Asymétrie : KL[q || p] ≠ KL[p || q] en général ; pas d'inégalité triangulaire.",
          "KL inverse KL[q || p] : pénalise fortement q > 0 là où p ≈ 0 (zero-forcing), d'où la recherche d'un mode.",
          "Pour votre notation KL(q(Z) || p(Z | X)) : c'est la forme à θ fixé ; dans le VB complet, la KL porte sur q(Z, θ) et p(Z, θ | X).",
        ],
        simple: "La KL mesure combien on « se trompe » en utilisant q à la place de p. Le VB préfère une approximation prudente qui se place sur une seule bosse et la dessine trop étroite, plutôt que de déborder là où p est nul.",
        questions: [
          ["Pourquoi minimiser KL[q || p] et pas KL[p || q] ?", "KL[p || q] demande des espérances sous p, le posterior inconnu. KL[q || p] demande des espérances sous q, que l'on choisit simple. Minimiser KL[p || q] donne l'expectation propagation, autre méthode."],
          ["Les deux effets sont-ils la même chose ?", "Non, et leurs remèdes diffèrent : la recherche d'un mode vient de la divergence (on peut changer de divergence) ; la sous-estimation de variance vient de la factorisation (on peut enrichir la famille, par exemple avec des flux normalisants)."],
          ["Avez-vous mesuré ces effets ?", "Le second, indirectement, par la couverture des intervalles à 90 % (HP6) : 22 % pour les poids et 64 % pour les moyennes pour le VB."],
        ],
        renvoi: "Section 1.6 (éq. 1.11, théorème 1.2 de Gibbs, section 1.6.3 KL inverse, figure 1.1).",
      } });
    rect(s, M, HAUT + 0.05, 7.0, 0.85, C.PALE);
    eq(s, "kl", M + 0.2, HAUT + 0.15, { echelle: 0.56, w: 6.0 });
    num(s, "1.11", M + 6.1, HAUT + 0.3);
    points(s, [["Gibbs (théorème 1.2) : ", "KL ≥ 0, nulle si et seulement si q = p."], ["Asymétrique : ", "KL[q‖p] ≠ KL[p‖q] ; ce n'est pas une distance."], ["KL inverse KL[q‖p] : ", "seule évaluable sans connaître p."]], M, HAUT + 1.05, 7.0, 1.3, 13.5);
    carte(s, M, HAUT + 2.45, 3.4, 2.7, "Effet 1 : un seul mode", ["Dû à la divergence KL inverse.", "Posterior à plusieurs modes : q en choisit un."], { fs: 12.5, couleur: C.AMBRE });
    carte(s, M + 3.6, HAUT + 2.45, 3.4, 2.7, "Effet 2 : variance trop petite", ["Dû à la factorisation q(Z)q(θ).", "Corrélations ignorées, intervalles trop étroits (testé : RH3)."], { fs: 12.5, couleur: C.ROUGE });
    image(s, VISM("kl_inverse"), M + 7.25, HAUT + 0.05, W - 2 * M - 7.25, 4.4);
    texte(s, "Figure 1.1 du mémoire : le q qui minimise KL[q‖p] se concentre sur un mode (tirets).", { x: M + 7.25, y: HAUT + 4.5, w: W - 2 * M - 7.25, h: 0.6, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, section 1.6 ; Kullback et Leibler (1951), Ann. Math. Stat. 22(1), 79-86 (hors bibliographie du mémoire) ; Bishop (2006), section 10.1.2.");
  };

  // ───────────── 17. ELBO
  O.D[17] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · ELBO et divergence KL", titre: "La décomposition fondamentale : log p(X) = ELBO + KL",
      notes: {
        objectif: "Présenter la décomposition fondamentale et l'ELBO, montrer pourquoi maximiser l'ELBO revient à minimiser la KL, et distinguer maximiser une vraisemblance et maximiser une borne.",
        oral: "Voici l'équation centrale du mémoire. Le logarithme de l'évidence se décompose en deux termes : l'ELBO, que l'on sait calculer, et la KL entre q et le vrai posterior, que l'on ne sait pas calculer. Comme log p(X) ne dépend pas de q, augmenter l'ELBO fait diminuer la KL d'autant : maximiser l'ELBO rapproche q du posterior. Et comme la KL est positive, l'ELBO est toujours sous log p(X) : c'est une borne inférieure, d'où son nom, Evidence Lower BOund. L'ELBO s'écrit comme l'espérance de la log-loi jointe moins l'espérance de log q. La même décomposition existe à θ fixé, avec q(Z) seulement : c'est celle de l'EM. Différence essentielle : dans l'EM, l'étape E annule la KL, la borne touche la log-vraisemblance et on maximise donc bien ℓ(θ). Dans le VB, la famille factorisée ne contient pas le posterior : la KL reste positive et on maximise une borne qui ne touche jamais log p(X).",
        formules: [
          "Éq. 1.12 : log p(X) = ELBO(q) + KL[q(Z, θ) || p(Z, θ | X)] (VB complet).",
          "Forme à θ fixé (cadre EM) : log p(X | θ) = ELBO(q, θ) + KL[q(Z) || p(Z | X, θ)]. C'est la forme de votre consigne, avec q(Z).",
          "Éq. 1.18 : ELBO(q) = E_q[log p(X, Z, θ)] − E_q[log q(θ, Z)].",
          "Lecture : E_q[log p(X, Z, θ)] récompense l'ajustement aux données et aux priors ; − E_q[log q] est l'entropie de q, qui empêche q de s'effondrer sur un point.",
          "Autre lecture : ELBO = log-vraisemblance attendue sous q − KL(q || prior) : compromis ajustement et régularisation.",
        ],
        simple: "Imaginez une hauteur fixe (log p(X)) partagée en deux morceaux : ce que l'on sait mesurer (ELBO) et l'erreur de l'approximation (KL). Plus le premier grandit, plus l'erreur rétrécit.",
        questions: [
          ["Démontrez la décomposition.", "log p(X) = Σ q log p(X) = Σ q log [p(X, Z, θ) / p(Z, θ | X)] = Σ q log [p(X, Z, θ) / q] + Σ q log [q / p(Z, θ | X)] = ELBO + KL. On utilise p(X) = p(X, Z, θ) / p(Z, θ | X) et on ajoute puis retranche log q."],
          ["Peut-on comparer l'ELBO du VB et la log-vraisemblance de l'EM ?", "Non directement : ce ne sont pas les mêmes quantités (l'une est une borne de l'évidence, l'autre une vraisemblance maximisée). C'est pourquoi je compare les méthodes par la log-vraisemblance hors échantillon, plug-in pour tous les bras, et prédictive en plus pour le VB."],
          ["Quand l'ELBO est-elle égale à log p(X) ?", "Quand q est exactement le posterior, ce qui n'arrive pas avec le champ moyen dans un mélange : l'écart est la KL résiduelle."],
        ],
        renvoi: "Section 1.6.2 (éq. 1.12), section 1.8.2 b) (éq. 1.17 et 1.18).",
      } });
    rect(s, M, HAUT + 0.05, 7.6, 0.75, "FCEFD6");
    eq(s, "decomp", M + 0.2, HAUT + 0.15, { echelle: 0.6, w: 6.6 });
    num(s, "1.12", M + 6.7, HAUT + 0.25);
    texte(s, "À θ fixé (cadre EM) :", { x: M, y: HAUT + 0.95, w: 3, h: 0.3, fontSize: 12.5, color: C.GRIS });
    eq(s, "decomp_em", M + 0.2, HAUT + 1.28, { echelle: 0.5, w: 7.2 });
    rect(s, M, HAUT + 1.9, 7.6, 0.75, C.PALE);
    eq(s, "elbo", M + 0.2, HAUT + 2.0, { echelle: 0.58, w: 6.6 });
    num(s, "1.18", M + 6.7, HAUT + 2.12);
    carte(s, M, HAUT + 2.85, 3.7, 2.3, "Pourquoi maximiser l'ELBO ?", ["log p(X) ne dépend pas de q.", "ELBO ↑ ⟺ KL ↓ : q se rapproche du posterior.", "KL ≥ 0 : l'ELBO est une borne inférieure."], { fs: 12.5 });
    carte(s, M + 3.9, HAUT + 2.85, 3.7, 2.3, "Vraisemblance ou borne ?", [["EM : ", "l'étape E annule la KL, on maximise ℓ(θ)."], ["VB : ", "la KL reste > 0 (famille factorisée), on maximise une borne."]], { fs: 12.5, couleur: C.AMBRE });
    image(s, VISM("elbo_decomposition"), M + 7.85, HAUT + 0.2, W - 2 * M - 7.85, 4.2);
    texte(s, "Schéma de la décomposition (mémoire, figure de la section 1.6.2).", { x: M + 7.85, y: HAUT + 4.5, w: W - 2 * M - 7.85, h: 0.5, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, sections 1.6.2 et 1.8.2 ; Jordan et al. (1999) ; Blei, Kucukelbir et McAuliffe (2017).");
  };

  // ───────────── 18. Une même borne, trois niveaux
  O.D[18] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Présentation de l'EM variationnel", titre: "Une même borne, trois niveaux d'inférence (Neal et Hinton, 1998)",
      notes: {
        objectif: "Montrer que l'EM classique et l'EM variationnel maximisent la même ELBO avec des familles différentes pour θ ; introduire les trois niveaux et le MAP-EM, comparateur intermédiaire du mémoire.",
        oral: "Neal et Hinton (1998) ont montré que l'EM maximise une énergie libre, qui est l'ELBO. Si l'on écrit l'ELBO avec deux facteurs q(Z) et q(θ), éq. 3.1, et que l'on restreint q(θ) à une masse de Dirac au point θ̂, on retrouve l'ELBO de l'EM, éq. 3.2, à une constante près. L'EM classique est donc un cas particulier de l'inférence variationnelle, avec θ réduit à un point. D'où trois niveaux : l'EM, avec θ ponctuel et q(Z) exact ; l'EM variationnel à θ ponctuel, avec q(Z) approché, comme la LDA de mon code ; et le VB complet, avec une loi sur θ. Entre l'EM et le VB, j'ajoute le MAP-EM : il porte les mêmes priors Normal-Wishart que le VB, un Dirichlet plat, mais estime θ ponctuellement. Il permet de séparer l'effet des priors de l'effet de l'inférence bayésienne complète. C'est ce comparateur qui montrera que la réduction des solutions dégénérées vient des priors.",
        formules: [
          "Éq. 3.1 : ELBO(q(Z), q(θ)) = E_{q(Z)q(θ)}[log p(X, Z | θ)] + E_{q(θ)}[log p(θ)] − E_{q(Z)}[log q(Z)] − E_{q(θ)}[log q(θ)].",
          "Éq. 3.2 : avec q(θ) = δ_θ̂ (masse de Dirac en θ̂), ELBO ≈ E_{q(Z)}[log p(X, Z | θ̂)] − E_{q(Z)}[log q(Z)] = ELBO(q(Z), θ̂). Le « ≈ » vient du terme d'entropie de la Dirac, infini mais constant, et du terme de prior, absent dans l'EM (présent dans le MAP-EM).",
          "MAP-EM : maximise ℓ(θ) + log p(θ) ; même étape E que l'EM, étape M modifiée par les priors.",
        ],
        simple: "C'est la même recette avec trois niveaux de prudence : l'EM donne une seule valeur des paramètres ; le VB donne une loi de valeurs possibles ; le MAP-EM est entre les deux, il donne une seule valeur mais tient compte des priors.",
        questions: [
          ["Pourquoi « ≈ » et pas « = » dans l'équation 3.2 ?", "L'entropie d'une masse de Dirac est −∞ : on ne peut pas l'écrire comme un nombre. On passe à la limite d'une loi de plus en plus concentrée ; les termes divergents ne dépendent pas de θ̂ et disparaissent de l'optimisation. Le mémoire redémontre l'équivalence par ce passage à la limite."],
          ["Pourquoi le MAP-EM est-il important pour vos conclusions ?", "Parce que si le MAP-EM, sans loi sur les paramètres, réduit autant les ajustements dégénérés que le VB, l'effet vient des priors et non de l'inférence variationnelle. C'est ce que montrent HP7 et HS6."],
          ["La LDA est-elle un VB complet ?", "Non : dans mon code, comme dans la version non lissée de Blei et al., les distributions de mots β_k sont estimées ponctuellement ; c'est un EM variationnel à β ponctuel."],
        ],
        renvoi: "Section 3.4.1 (éq. 3.1 et 3.2), section 3.4.2 (figure 3.1, trois niveaux), section 3.4.3 (MAP-EM).",
      } });
    rect(s, M, HAUT + 0.05, W - 2 * M, 0.7, C.PALE);
    eq(s, "nh", M + 0.2, HAUT + 0.15, { echelle: 0.5, w: W - 2 * M - 1.3 });
    num(s, "3.1", W - M - 1.0, HAUT + 0.22);
    rect(s, M, HAUT + 0.85, W - 2 * M, 0.7, C.PALE);
    eq(s, "dirac", M + 0.2, HAUT + 0.95, { echelle: 0.5, w: W - 2 * M - 1.3 });
    num(s, "3.2", W - M - 1.0, HAUT + 1.02);
    image(s, VISM("trois_niveaux"), M, HAUT + 1.7, 7.2, 3.45);
    tableau(s, ["Méthode", "θ", "q(Z)", "Priors"], [
      ["EM classique", "un point (EMV)", "exact", "aucun"],
      ["MAP-EM", "un point (MAP)", "exact", "Normal-Wishart, Dirichlet plat"],
      ["EM variationnel à θ ponctuel", "un point", "approché", "selon le modèle (LDA du code)"],
      ["VB complet", "une loi q(θ)", "approché", "Dirichlet(α₀) et Normal-Wishart"],
    ], M + 7.4, HAUT + 1.75, W - 2 * M - 7.4, { fs: 11.5, colW: [1.7, 1.15, 0.85, 1.43] });
    rect(s, M + 7.4, HAUT + 4.05, W - 2 * M - 7.4, 1.1, C.FONCE);
    texte(s, "L'EM est un cas particulier de l'inférence variationnelle (q(θ) réduit à une Dirac) : une généralisation, non une méthode opposée.", { x: M + 7.55, y: HAUT + 4.1, w: W - 2 * M - 7.7, h: 1.0, fontSize: 13, color: C.BLANC, valign: "middle" });
    source(s, "Source : mémoire, section 3.4 et figure 3.1 ; Neal et Hinton (1998).");
  };

  // ───────────── 19. EM variationnel, cadre général
  O.D[19] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · L'EM variationnel : cadre général", titre: "Champ moyen et mise à jour optimale d'un facteur",
      notes: {
        objectif: "Présenter l'EM variationnel dans sa forme générale, valable pour tout modèle : le problème d'optimisation, l'hypothèse du champ moyen et la formule de mise à jour d'un facteur. Bien signaler que ce sont des équations générales, distinctes de celles du modèle implémenté.",
        oral: "Le problème est de trouver, dans une famille Q, la loi q qui minimise la KL au posterior, éq. 1.17 ; on le résout en maximisant l'ELBO. La famille la plus courante est celle du champ moyen, éq. 1.19 : q se factorise en un facteur pour θ et un facteur par variable latente, et pour le GMM, en q(π), un facteur q(μ_k, Λ_k) par composante et un q(z_i) par point. Sous cette hypothèse, le facteur optimal q_j s'obtient par l'éq. 1.20 : son logarithme est l'espérance de la log-loi jointe par rapport à tous les autres facteurs, plus une constante de normalisation. On met à jour les facteurs l'un après l'autre : c'est une montée de coordonnées, qui augmente l'ELBO à chaque pas. Le nom d'« EM » vient de l'alternance : une étape E variationnelle sur q(Z), une étape M variationnelle sur q(θ). Ces équations sont générales ; leur application au GMM est à la diapositive 21.",
        formules: [
          "Éq. 1.17 : q*(θ, Z) = argmin_{q ∈ Q} KL[q(θ, Z) || p(θ, Z | X)] ; Q est la famille variationnelle, paramétrée par λ.",
          "Éq. 1.19 (champ moyen) : q(θ, Z) = q(θ) Π_i q(z_i) = q(π) Π_k q(μ_k, Λ_k) Π_i q(z_i).",
          "Éq. 1.20 : log q*_j(z_j) = E_{q(z \\ z_j)}[log p(X, Z, θ)] + constante ; z \\ z_j désigne toutes les variables sauf z_j.",
          "Montée de coordonnées : chaque mise à jour maximise l'ELBO par rapport à un facteur, les autres fixés ; l'ELBO ne décroît jamais.",
        ],
        simple: "Au lieu de chercher d'un coup une loi compliquée sur toutes les variables, on suppose qu'elles sont indépendantes et on améliore chaque morceau tour à tour, en tenant compte de la meilleure estimation actuelle des autres.",
        questions: [
          ["L'hypothèse du champ moyen est-elle réaliste ?", "Rarement exacte : dans un mélange, les affectations et les paramètres sont corrélés a posteriori. C'est le prix de la simplicité, et la cause de la sous-estimation de variance que j'ai mesurée (RH3)."],
          ["Pourquoi l'ELBO croît-elle à chaque itération ?", "Chaque mise à jour donne le maximum exact de l'ELBO par rapport à un facteur, les autres fixés (montée de coordonnées). La suite des ELBO est donc croissante et bornée par log p(X)."],
          ["D'où vient la formule 1.20 ?", "On écrit l'ELBO comme une fonction de q_j seul : c'est, à une constante près, −KL[q_j || p̃_j], où log p̃_j = E_{autres}[log p] + constante. Le minimum de la KL est atteint pour q_j = p̃_j (Gibbs)."],
        ],
        renvoi: "Section 1.8.2 b) (éq. 1.17 et 1.18), section 1.8.3 a) et b) (éq. 1.19 et 1.20).",
      } });
    etiquette(s, "CADRE GÉNÉRAL (tout modèle à variables latentes)", M, HAUT, 4.6, C.BLEU);
    const lignes = [["qstar", "1.17", "Problème : la meilleure loi dans la famille Q"], ["mf", "1.19", "Champ moyen : factorisation de q"], ["mfupd", "1.20", "Mise à jour optimale d'un facteur"]];
    lignes.forEach((l, i) => {
      const y = HAUT + 0.45 + i * 1.12;
      texte(s, l[2], { x: M, y, w: 7.6, h: 0.3, fontFace: H, fontSize: 13.5, color: C.BLEU });
      rect(s, M, y + 0.33, 7.6, 0.7, C.PALE);
      eq(s, l[0], M + 0.2, y + 0.42, { echelle: 0.52, w: 6.6 });
      num(s, l[1], M + 6.7, y + 0.52);
    });
    // boucle
    const x0 = M + 7.9, w0 = W - M - x0;
    carte(s, x0, HAUT, w0, 3.75, "Algorithme (montée de coordonnées)", [
      ["Initialiser ", "les facteurs de q (Kmax composantes)."],
      ["Étape E variationnelle : ", "mettre à jour q(Z) avec les espérances sous q(θ)."],
      ["Étape M variationnelle : ", "mettre à jour q(θ) avec les statistiques pondérées par q(Z)."],
      ["Calculer l'ELBO ", "(croissante) ; arrêter au critère commun."],
    ], { fs: 13 });
    rect(s, M, HAUT + 3.95, W - 2 * M, 1.2, C.FONCE);
    points(s, [["Approximation : ", "q* n'est pas le posterior exact, mais la meilleure loi factorisée au sens de la KL inverse."], ["Les priors ", "entrent dans p(X, Z, θ) = p(X | Z, θ) p(Z | π) p(π) p(μ, Λ) : ils pèsent sur chaque mise à jour."]], M + 0.2, HAUT + 4.02, W - 2 * M - 0.4, 1.1, 13.5, blanc);
    source(s, "Source : mémoire, sections 1.8.2-1.8.3 ; Bishop (2006), section 10.1 ; Blei et al. (2017).");
  };

  // ───────────── 20. Priors et hyperparamètres
  O.D[20] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Distributions a priori et hyperparamètres (modèle implémenté)", titre: "Dirichlet, Normal-Wishart et Kmax : paramètres et hyperparamètres",
      notes: {
        objectif: "Présenter les priors du modèle implémenté et bien distinguer trois niveaux : les paramètres du modèle (π, μ, Λ), les hyperparamètres des priors (α₀, m₀, β₀, W₀, ν₀, Kmax), et les paramètres variationnels de q (α_k, β_k, m_k, ν_k, W_k).",
        oral: "Dans le VB, les paramètres π, μ_k et Λ_k deviennent des variables aléatoires avec des lois a priori. Les poids suivent un Dirichlet symétrique de concentration α₀. Chaque couple moyenne-précision suit une loi Normal-Wishart de paramètres m₀, β₀, W₀ et ν₀. Ces nombres, fixés par l'utilisateur, sont les hyperparamètres : on ne les estime pas, et c'est là qu'est le cœur de ma thèse. Kmax, le nombre maximal de composantes, est aussi un réglage. Attention à ne pas confondre trois choses : les paramètres du modèle, les hyperparamètres des priors, et les paramètres variationnels de q, que l'algorithme met à jour. La figure montre le rôle de α₀ pour deux composantes : petit α₀, la masse va vers les bords, donc des poids inégaux, et certaines composantes peuvent se vider ; α₀ = 1, prior uniforme ; grand α₀, poids égaux favorisés. Dans le mémoire, j'utilise des priors empiriques (β₀ = 1, W₀⁻¹ égale à la covariance empirique), diffus (β₀ = 10⁻³, W₀ = I) et calibrés par validation croisée.",
        formules: [
          "π ~ Dir(α₀, …, α₀) : Dirichlet symétrique sur le simplexe des poids.",
          "(μ_k, Λ_k) ~ NW(m₀, β₀, W₀, ν₀), c'est-à-dire μ_k | Λ_k ~ N(m₀, (β₀Λ_k)⁻¹) et Λ_k ~ Wishart(W₀, ν₀).",
          "α₀ : concentration ; m₀ : moyenne a priori des centres ; β₀ : confiance dans m₀ (en nombre d'observations fictives) ; W₀ : matrice d'échelle de la Wishart ; ν₀ : degrés de liberté (ν₀ > D − 1).",
          "Kmax : nombre maximal de composantes (6 pour le jeu de référence, 8 pour les prix).",
          "Paramètres variationnels (de q) : α_k, β_k, m_k, ν_k, W_k, mis à jour par l'algorithme (diapositive 21).",
        ],
        simple: "Les hyperparamètres sont les « opinions de départ » données à l'algorithme : combien de groupes au plus, faut-il préférer des groupes de tailles égales ou inégales, où sont les centres a priori et avec quelle confiance.",
        questions: [
          ["Quelle différence entre paramètre et hyperparamètre ?", "Un paramètre (π, μ, Λ) décrit les données et reçoit une loi a posteriori ; un hyperparamètre (α₀, β₀, m₀, W₀, ν₀) décrit la loi a priori et est fixé avant l'ajustement. Les paramètres variationnels (α_k, …) sont les paramètres de la loi approchée q."],
          ["Les priors empiriques ne posent-ils pas un problème ?", "Si : ils utilisent les données deux fois (Bayes empirique). Le mémoire le signale comme limite et compare un jeu de priors fixés avant les données, dans le plan factoriel S9."],
          ["Pourquoi ν₀ > D − 1 ?", "C'est la condition pour que la loi de Wishart soit définie (propre) en dimension D."],
        ],
        renvoi: "Section 1.5 (priors conjugués), section 1.8.3 c), section 4.2.2 (priors empiriques et diffus), section 3.10 (calibrage).",
      } });
    etiquette(s, "MODÈLE IMPLÉMENTÉ (Bishop 2006, section 10.2)", M, HAUT, 4.6, C.AMBRE);
    rect(s, M, HAUT + 0.4, W - 2 * M, 0.6, C.PALE);
    eq(s, "priors", M + 0.2, HAUT + 0.5, { echelle: 0.5, w: W - 2 * M - 0.4 });
    tableau(s, ["Niveau", "Symboles", "Rôle", "Qui les fixe ?"], [
      ["Paramètres du modèle", "π, μ_k, Λ_k", "décrivent les groupes ; reçoivent une loi", "loi a posteriori approchée q"],
      ["Hyperparamètres", "α₀", "concentration du Dirichlet (poids)", "l'utilisateur (avant)"],
      ["", "m₀, β₀", "centre a priori et confiance", "l'utilisateur (avant)"],
      ["", "W₀, ν₀", "échelle et degrés de liberté de la Wishart", "l'utilisateur (avant)"],
      ["", "Kmax", "nombre maximal de composantes", "l'utilisateur (avant)"],
      ["Paramètres variationnels", "α_k, β_k, m_k, ν_k, W_k", "paramètres de q", "l'algorithme (itérations)"],
    ], M, HAUT + 1.15, 7.4, { fs: 11.5, colW: [1.75, 1.6, 2.35, 1.7] });
    rect(s, M, HAUT + 4.1, 7.4, 1.05, C.FONCE);
    texte(s, "Jeux de priors du mémoire : empiriques (β₀ = 1, W₀⁻¹ = covariance empirique), diffus (β₀ = 10⁻³, W₀ = I), calibrés (validation croisée).", { x: M + 0.2, y: HAUT + 4.15, w: 7.0, h: 0.95, fontSize: 12.5, color: C.BLANC, valign: "middle" });
    image(s, VIS("dirichlet"), M + 7.6, HAUT + 0.95, W - 2 * M - 7.6, 3.4);
    texte(s, "Dirichlet à deux composantes selon α₀ (illustration, forme exacte de la densité) : α₀ petit pousse vers des poids inégaux.", { x: M + 7.6, y: HAUT + 4.4, w: W - 2 * M - 7.6, h: 0.75, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, sections 1.5, 1.8.3 et 4.2.2 ; Bishop (2006), section 10.2.");
  };

  // ───────────── 21. Mises à jour du modèle implémenté (réserve)
  O.D[21] = (opt = {}) => {
    const s = page({ partie: 2, reserve: true, section: "Partie 3 · Équations du modèle implémenté", titre: "Étapes E et M variationnelles du GMM bayésien",
      notes: {
        objectif: "Diapositive de réserve : donner les équations exactes du modèle implémenté (GMM bayésien, Bishop 2006, section 10.2), issues de la formule générale 1.20 appliquée aux priors conjugués.",
        oral: "Étape E variationnelle : pour chaque point et chaque composante, on calcule log ρ_ik, éq. 1.22, qui ressemble au log de la responsabilité de l'EM, mais avec des espérances sous q au lieu de valeurs ponctuelles ; puis on normalise. Les trois espérances ont des formes fermées : E[log π_k] fait intervenir la fonction digamma ψ, éq. 1.24 ; E[log |Λ_k|] une somme de digammas ; et la forme quadratique, éq. 1.25, ajoute un terme D/β_k qui traduit l'incertitude sur μ_k. Étape M variationnelle : on calcule N_k, la moyenne pondérée x̄_k et la covariance pondérée S_k, puis on met à jour les paramètres de q : α_k = α₀ + N_k, β_k = β₀ + N_k, m_k est une moyenne entre m₀ et x̄_k, ν_k = ν₀ + N_k, et W_k⁻¹ ajoute la dispersion des données et l'écart à m₀. On voit que les hyperparamètres agissent comme des observations fictives ajoutées aux vraies.",
        formules: [
          "Éq. 1.22 : log ρ_ik = E[log π_k] + ½ E[log |Λ_k|] − (D/2) log(2π) − ½ E[(x_i − μ_k)ᵀ Λ_k (x_i − μ_k)] ; r_ik = ρ_ik / Σ_j ρ_ij.",
          "Éq. 1.24 : E[log π_k] = ψ(α_k) − ψ(Σ_j α_j) ; ψ est la fonction digamma (dérivée de log Γ).",
          "E[log |Λ_k|] = Σ_{j=1..D} ψ((ν_k + 1 − j)/2) + D log 2 + log |W_k|.",
          "Éq. 1.25 : E[(x − μ_k)ᵀ Λ_k (x − μ_k)] = D/β_k + ν_k (x − m_k)ᵀ W_k (x − m_k).",
          "Éq. 1.23 : α_k = α₀ + N_k, β_k = β₀ + N_k, m_k = (β₀ m₀ + N_k x̄_k)/β_k, ν_k = ν₀ + N_k ; et W_k⁻¹ = W₀⁻¹ + N_k S_k + [β₀ N_k/(β₀ + N_k)] (x̄_k − m₀)(x̄_k − m₀)ᵀ (éq. 1.21).",
          "N_k = Σ_i r_ik ; x̄_k = (1/N_k) Σ_i r_ik x_i ; S_k = (1/N_k) Σ_i r_ik (x_i − x̄_k)(x_i − x̄_k)ᵀ.",
        ],
        simple: "C'est la même mécanique que l'EM, mais chaque groupe garde une marge d'incertitude, et les opinions de départ comptent comme quelques points imaginaires ajoutés aux vrais points.",
        questions: [
          ["Quelle différence avec la responsabilité de l'EM ?", "L'EM utilise log π_k, log |Σ_k⁻¹| et la distance au centre estimé. Le VB utilise leurs espérances sous q : E[log π_k] = ψ(α_k) − ψ(Σα_j) est inférieur à log E[π_k], ce qui pénalise les composantes peu peuplées (élagage), et le terme D/β_k élargit la distance."],
          ["Pourquoi W_k⁻¹ ⪰ W₀⁻¹ protège-t-il des singularités ?", "Parce que W_k⁻¹ est W₀⁻¹ plus des matrices semi-définies positives : elle ne peut pas devenir plus petite que W₀⁻¹, donc Λ_k ne diverge pas, contrairement à Σ_k⁻¹ dans l'EM non régularisé. C'est une propriété du modèle, que j'ai vérifiée en comptant les ajustements dégénérés (S6)."],
          ["L'éq. 1.21 et l'éq. 1.23 ne font-elles pas double emploi ?", "L'éq. 1.21 donne la forme du posterior de (μ_k, Λ_k) obtenue par conjugaison ; l'éq. 1.23 rappelle ces mises à jour, avec α_k, dans l'algorithme. Ce sont les mêmes formules, présentées à deux étapes du raisonnement."],
        ],
        renvoi: "Section 1.8.3 c), d) et e), éq. 1.21 à 1.25 ; section 1.8.5 (ELBO du GMM, éq. 1.26).",
      } });
    etiquette(s, "MODÈLE IMPLÉMENTÉ (Bishop 2006, section 10.2)", M, HAUT, 4.6, C.AMBRE);
    texte(s, "Étape E variationnelle", { x: M, y: HAUT + 0.4, w: 5, h: 0.3, fontFace: H, fontSize: 14, color: C.BLEU });
    rect(s, M, HAUT + 0.72, W - 2 * M, 0.72, C.PALE);
    eq(s, "vE", M + 0.15, HAUT + 0.8, { echelle: 0.43, w: W - 2 * M - 1.1 });
    num(s, "1.22", W - M - 0.9, HAUT + 0.92);
    const esp = [["Elogpi", "1.24"], ["Elogdet", ""], ["quad", "1.25"]];
    esp.forEach((e, i) => {
      const y = HAUT + 1.55 + i * 0.55;
      eq(s, e[0], M + 0.3, y, { echelle: 0.43, w: 7.9, h: 0.52 });
      if (e[1]) num(s, e[1], M + 8.2, y + 0.05);
    });
    texte(s, "Étape M variationnelle (statistiques N_k, x̄_k, S_k pondérées par r_ik)", { x: M, y: HAUT + 3.25, w: 9, h: 0.3, fontFace: H, fontSize: 14, color: C.BLEU });
    rect(s, M, HAUT + 3.57, W - 2 * M, 1.4, C.PALE);
    eq(s, "vM", M + 0.2, HAUT + 3.65, { echelle: 0.5, w: W - 2 * M - 1.2 });
    num(s, "1.23", W - M - 0.9, HAUT + 3.72);
    eq(s, "W", M + 0.2, HAUT + 4.27, { echelle: 0.5, w: W - 2 * M - 1.2 });
    num(s, "1.21", W - M - 0.9, HAUT + 4.37);
    carte(s, M + 9.2, HAUT + 1.5, W - 2 * M - 9.2, 1.65, "À retenir", ["ψ : fonction digamma.", "D/β_k : incertitude sur μ_k.", "Priors = observations fictives."], { fs: 12 });
    source(s, "Source : mémoire, section 1.8.3, éq. 1.21 à 1.25 ; Bishop (2006), éq. 10.46-10.65.");
  };

  // ───────────── 22. Élagage
  O.D[22] = (opt = {}) => {
    const s = page({ partie: 2, section: "Partie 3 · Élagage des composantes", titre: "Partir de Kmax et en garder moins : le rôle de ψ et de α₀",
      notes: {
        objectif: "Expliquer le mécanisme d'élagage par E[log π_k] et la digamma, le seuil théorique de Rousseau et Mengersen, et insister : le VB ne découvre pas K indépendamment de ses réglages.",
        oral: "Le VB part de Kmax composantes et peut en vider certaines. Le mécanisme ne vient pas de l'espérance des poids, E[π_k], qui est tirée vers 1/K. Il vient de E[log π_k] = ψ(α_k) − ψ(Σα_j), qui entre dans l'étape E. Pour α_k petit, ψ(α_k) se comporte comme −1/α_k et tend vers moins l'infini. Une composante qui capte peu de points garde un α_k proche de α₀, son E[log π_k] devient très négatif, elle reçoit encore moins de responsabilité au tour suivant, et elle se vide. C'est un rasoir d'Occam bayésien. Pour le posterior exact, Rousseau et Mengersen (2011) montrent que les composantes superflues se vident quand α₀ < d/2, d étant le nombre de paramètres libres d'une composante : 2,5 en covariance pleine en dimension 2. Ce seuil porte sur le posterior exact, pas sur le champ moyen, et je l'ai testé (S8). Message essentiel : le VB ne trouve pas K tout seul. Le nombre retenu dépend de α₀, des autres priors, de Kmax et du seuil d'activité qui définit une composante « active ».",
        formules: [
          "E[log π_k] = ψ(α_k) − ψ(Σ_j α_j), α_k = α₀ + N_k ; pour α_k < 1, ψ(α_k) = ψ(α_k + 1) − 1/α_k ≈ −1/α_k.",
          "E[π_k] = (α₀ + N_k)/(Kα₀ + N) : tirée vers 1/K, elle n'explique pas l'élagage.",
          "Théorème 1.4 (Rousseau et Mengersen 2011, énoncé simplifié) : le posterior exact vide les composantes superflues si α₀ < d/2 ; en dimension 2, d = 5 (pleine), 4 (diagonale), 3 (sphérique).",
          "Composante active : N_k/N au-dessus d'un seuil (1 % par défaut) ; K̂ = nombre de composantes actives.",
        ],
        simple: "Une composante qui attire peu de points est jugée « peu crédible » ; on lui en donne encore moins, et elle disparaît. Mais c'est le réglage α₀ qui décide de la sévérité de ce jugement.",
        questions: [
          ["Le VB choisit-il automatiquement le nombre de groupes ?", "Non, pas indépendamment de ses réglages. Il remplace le balayage de K par des choix d'hyperparamètres : sur mes plans, α₀ explique 69 % de la variance du nombre de composantes (S9), et K̂ dépend du seuil d'activité (S10)."],
          ["Une composante élaguée peut-elle revenir ?", "En théorie, son α_k reste positif, donc rien n'interdit un retour ; en pratique, la boucle de rétroaction la maintient vide. Le mémoire classe l'irréversibilité comme « non testée »."],
          ["Le seuil d/2 s'applique-t-il au VB ?", "Pas directement : c'est un résultat sur le posterior exact. Mes résultats S8 montrent que le champ moyen reproduit l'ordre des seuils entre formes de covariance, mais avec des transitions au-dessus de d/2."],
        ],
        renvoi: "Section 1.8.4 (figure 1.2, théorème 1.4) ; section 4.2.3 et S8.",
      } });
    rect(s, M, HAUT + 0.05, 7.4, 0.75, C.PALE);
    eq(s, "elag", M + 0.15, HAUT + 0.15, { echelle: 0.45, w: 7.1 });
    texte(s, "Ce n'est pas E[π_k] qui élague (tirée vers 1/K) :", { x: M, y: HAUT + 0.92, w: 4.4, h: 0.4, fontSize: 12.5, color: C.GRIS, valign: "middle" });
    eq(s, "Epi", M + 4.5, HAUT + 0.88, { echelle: 0.45 });
    carte(s, M, HAUT + 1.5, 3.6, 2.15, "Boucle d'élagage", ["N_k petit → α_k ≈ α₀.", "ψ(α_k) très négatif.", "r_ik plus faibles → N_k encore plus petit."], { fs: 12.5 });
    carte(s, M + 3.8, HAUT + 1.5, 3.6, 2.15, "Seuil théorique (théorème 1.4)", null, { couleur: C.BLEU });
    eq(s, "rm", M + 3.9, HAUT + 2.05, { echelle: 0.34, w: 3.4 });
    texte(s, "Posterior exact (Rousseau et Mengersen 2011), non le champ moyen : testé en S8.", { x: M + 3.9, y: HAUT + 2.65, w: 3.4, h: 0.95, fontSize: 11.5 });
    rect(s, M, HAUT + 3.85, 7.4, 1.3, C.ROUGE);
    texte(s, "Le VB ne découvre pas K indépendamment de ses réglages : K̂ dépend de α₀, des autres priors, de Kmax et du seuil d'activité.", { x: M + 0.2, y: HAUT + 3.9, w: 7.0, h: 1.2, fontFace: H, fontSize: 14.5, color: C.BLANC, valign: "middle" });
    image(s, VISM("elagage"), M + 7.65, HAUT + 0.05, W - 2 * M - 7.65, 4.4);
    texte(s, "Figure 1.2 du mémoire : ψ(α_k) ≈ −1/α_k tend vers −∞ quand α_k → 0.", { x: M + 7.65, y: HAUT + 4.5, w: W - 2 * M - 7.65, h: 0.6, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, section 1.8.4 ; Rousseau et Mengersen (2011) ; Corduneanu et Bishop (2001) ; Bishop (2006), section 10.2.");
  };

  // ───────────── 23. Formules côte à côte
  O.D[23] = (opt = {}) => {
    const s = page({ partie: 3, section: "Partie 4 · Comparaison théorique des méthodes", titre: "Les deux algorithmes côte à côte",
      notes: {
        objectif: "Mettre en regard, étape par étape, ce que fait chaque algorithme, et faire ressortir l'idée essentielle : l'EM estime θ par maximum de vraisemblance, le VB optimise une approximation du posterior en maximisant une borne.",
        oral: "À gauche l'EM classique, à droite l'EM variationnel. L'objectif de l'EM est la log-vraisemblance ; celui du VB est l'ELBO, une borne de l'évidence. À l'étape E, l'EM calcule la loi exacte des Z à θ fixé, ce qui donne les responsabilités ; le VB calcule un facteur q(Z) avec des espérances sous q(θ), ce qui fait apparaître la digamma. À l'étape M, l'EM calcule un point θ ; le VB met à jour les paramètres d'une loi. En sortie, l'EM rend un point, le VB rend une loi approchée. Phrase à retenir : l'EM classique estime les paramètres par maximum de vraisemblance, tandis que l'EM variationnel optimise une approximation de la distribution a posteriori en maximisant une borne inférieure variationnelle. Cela ne fait pas du VB une méthode supérieure : il ajoute des hypothèses (priors, factorisation) et un coût.",
        formules: [
          "EM : max_θ ℓ(θ) ; étape E éq. 1.13 ; étape M éq. 1.14 ; sortie θ̂.",
          "VB : max_q ELBO(q) ≤ log p(X) ; étape E éq. 1.22 (avec 1.24, 1.25) ; étape M éq. 1.21 et 1.23 ; sortie q*(π) Π_k q*(μ_k, Λ_k).",
          "Complexité par itération : O(NKD² + KD³) pour les deux (tableau 3.3).",
        ],
        simple: "L'EM répond « les paramètres valent exactement ceci ». Le VB répond « les paramètres valent probablement ceci, à peu près dans cette fourchette », mais cette fourchette est approximative et dépend de ses hypothèses de départ.",
        questions: [
          ["Le VB est-il donc meilleur que l'EM ?", "Non, pas systématiquement : il apporte une incertitude approchée et une régularisation par les priors, mais il dépend de ses hyperparamètres, sous-estime la variance et coûte plus par itération. Mes 63 décisions montrent qu'aucune supériorité générale n'est démontrée."],
          ["Les deux ont-ils la même complexité ?", "Le même ordre par itération, O(NKD² + KD³) ; mais le VB a des constantes plus grandes (digammas, inversion des W_k), mesurées à 1,1 à 2,2 fois le coût par itération de l'EM."],
        ],
        renvoi: "Section 3.4 (tableau 3.1) et section 3.5.1 (tableau 3.3).",
      } });
    const xL = M, xR = M + (W - 2 * M) / 2 + 0.1, wc = (W - 2 * M) / 2 - 0.1;
    rect(s, xL + 1.5, HAUT, wc - 1.5, 0.45, C.BLEU); texte(s, "EM classique", { x: xL + 1.5, y: HAUT, w: wc - 1.5, h: 0.45, fontFace: H, fontSize: 16, color: C.BLANC, align: "center", valign: "middle" });
    rect(s, xR, HAUT, wc, 0.45, C.AMBRE); texte(s, "EM variationnel (VB)", { x: xR, y: HAUT, w: wc, h: 0.45, fontFace: H, fontSize: 16, color: C.BLANC, align: "center", valign: "middle" });
    const lignes = [["Objectif", "c_em_obj", "c_vb_obj"], ["Étape E", "c_em_e", "c_vb_e"], ["Étape M", "c_em_m", "c_vb_m"], ["Sortie", "c_em_out", "c_vb_out"]];
    lignes.forEach((l, i) => {
      const y = HAUT + 0.6 + i * 0.85;
      rect(s, xL, y, 1.4, 0.75, C.FONCE);
      texte(s, l[0], { x: xL, y, w: 1.4, h: 0.75, fontFace: H, fontSize: 13.5, color: C.BLANC, align: "center", valign: "middle" });
      rect(s, xL + 1.5, y, wc - 1.5, 0.75, C.PALE);
      eq(s, l[1], xL + 1.6, y + 0.15, { echelle: 0.46, w: wc - 1.7, h: 0.5, align: "center" });
      rect(s, xR, y, wc, 0.75, "FCF3E3");
      eq(s, l[2], xR + 0.1, y + 0.15, { echelle: 0.46, w: wc - 0.2, h: 0.5, align: "center" });
    });
    rect(s, M, HAUT + 4.15, W - 2 * M, 1.0, C.FONCE);
    texte(s, "L'EM classique estime les paramètres par maximum de vraisemblance ; l'EM variationnel optimise une approximation de la loi a posteriori en maximisant une borne inférieure variationnelle. Ni l'un ni l'autre n'est supérieur par principe.", { x: M + 0.25, y: HAUT + 4.18, w: W - 2 * M - 0.5, h: 0.94, fontFace: H, fontSize: 14, color: C.BLANC, valign: "middle" });
    source(s, "Source : mémoire, sections 1.7, 1.8 et 3.4.");
  };

  // ───────────── 24. Tableau comparatif
  O.D[24] = (opt = {}) => {
    const s = page({ partie: 3, section: "Partie 4 · Comparaison théorique des méthodes", titre: "Tableau comparatif sur onze critères",
      notes: {
        objectif: "Synthétiser la comparaison théorique sur les critères demandés, sans présenter le VB comme supérieur, et rattacher chaque point à son niveau de preuve (théorème, expérience, non testé).",
        oral: "Ce tableau résume la comparaison. Je lis les lignes qui comptent pour la suite. Le nombre de groupes : fixé ou choisi par un critère externe pour l'EM, estimé par élagage sous Kmax pour le VB, mais sous l'influence des priors. L'incertitude : absente en natif pour l'EM, native mais approchée pour le VB. Les hypothèses : le VB en ajoute deux, les priors et la factorisation du champ moyen. L'initialisation : les deux y sont sensibles. La complexité : même ordre par itération. La dernière colonne indique d'où vient chaque affirmation dans mon mémoire : certaines sont des théorèmes, d'autres sont précisément ce que mes expériences testent. Les avantages attribués au VB dans la littérature sont surtout établis par des arguments et des illustrations : c'est la lacune que mon travail cherche à combler.",
        simple: "Chaque méthode gagne sur certains points et perd sur d'autres : l'EM est simple et ne dépend pas de priors ; le VB donne une fourchette et protège contre certains effondrements, mais il dépend de ses réglages.",
        questions: [
          ["Quelle ligne de ce tableau est la plus discutable ?", "Le « choix automatique de K » du VB : la littérature le présente comme un avantage, mais il dépend de α₀, de Kmax et du seuil d'activité. C'est précisément l'objet de RH2."],
          ["Pourquoi dites-vous que le VB est sensible à l'initialisation ?", "Parce que l'ELBO est elle aussi non concave et que la montée de coordonnées converge vers un optimum local ; les relances multiples sont donc nécessaires pour les deux méthodes."],
        ],
        renvoi: "Tableau 3.1 (comparaison théorique), tableau 3.3 (complexité), sections 1.7.4-1.7.5 et 1.8.6-1.8.7 (avantages et limites), tableau 5.2 (grille axe × preuve).",
      } });
    tableau(s, ["Critère", "EM classique", "EM variationnel (VB)", "Statut dans le mémoire"], [
      ["Objectif", "maximum de vraisemblance ℓ(θ)", "approximation q* du posterior", "définition"],
      ["Fonction optimisée", "ℓ(θ), via l'ELBO à θ fixé (borne serrée)", "ELBO(q), borne qui reste sous log p(X)", "théorème (Neal et Hinton)"],
      ["Variables latentes", "loi exacte p(Z | X, θ^t) : r_ik", "facteur q(Z) approché : r_ik via ψ", "équations 1.13 et 1.22"],
      ["Paramètres", "un point θ̂", "une loi q(θ) (Dirichlet, Normal-Wishart)", "définition"],
      ["Nombre de groupes K", "fixé, ou externe (BIC, ICL)", "élagage sous Kmax, influencé par les priors", "testé (RH2)"],
      ["Incertitude", "non native (Louis, SEM, bootstrap)", "native mais approchée (champ moyen)", "testé (RH3)"],
      ["Hypothèses", "modèle de mélange", "+ priors + factorisation du champ moyen", "définition"],
      ["Initialisation", "sensible, optima locaux", "sensible, optima locaux", "théorème / expérience"],
      ["Complexité / itération", "O(NKD² + KD³)", "O(NKD² + KD³), constantes plus grandes", "testé (RH5)"],
      ["Avantages", "simple, monotone, sans prior", "incertitude, régularisation, un seul ajustement", "testé (RH1, RH4)"],
      ["Limites", "K à fixer, singularités, pas d'incertitude", "dépend des priors, variance sous-estimée, coût", "testé (RH2, RH3, RH5)"],
    ], M, HAUT + 0.05, W - 2 * M, { fs: 13, colW: [2.1, 3.45, 3.75, 2.83], rowH: 0.36 });
    texte(s, "Le VB n'est présenté ni comme supérieur ni comme inférieur : les lignes « testé » sont l'objet des hypothèses RH1 à RH5.", { x: M, y: 6.33, w: W - 2 * M, h: 0.33, fontSize: 12, italic: true, color: C.BLEU });
    source(s, "Source : mémoire, tableaux 3.1, 3.3 et 5.2 ; sections 1.7.4-1.7.5 et 1.8.6-1.8.7.");
  };
};
