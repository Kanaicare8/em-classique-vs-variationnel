// Diapositives 25 à 43 : mon travail, résultats, discussion, conclusion, bibliographie, remerciements.
// Tous les chiffres viennent des tableaux générés du mémoire (memoire/tables/*.tex), sans aucun recalcul.
module.exports = function (O) {
  const { pres, C, H, B, W, M, HAUT, BAS, image, eq, texte, rect, points, carte, etiquette, source, tableau, page, VIS, VISM, FIGM } = O;
  const blanc = { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" };

  // ───────────── 25. Problématique
  O.D[25] = (opt = {}) => {
    const s = page({ partie: 4, section: "Partie 5 · Problématique de recherche", titre: "Que gagne-t-on, et que perd-on, en passant de l'EM au VB ?",
      notes: {
        objectif: "Énoncer la problématique exacte du mémoire, la thèse défendue, et les cinq questions de recherche, reformulées à partir des hypothèses RH1 à RH5 (le mémoire pose une seule question générale).",
        oral: "Ma problématique est la suivante : que gagne-t-on, et que perd-on, en passant de l'EM classique à l'EM variationnel, et sur quelles preuves ces gains et ces pertes reposent-ils ? Elle vient d'un constat de l'état de l'art : dans les sources, les avantages du VB, comme le choix automatique de K ou l'incertitude, sont surtout établis par des arguments et des illustrations, rarement par des comparaisons répliquées et équitables. La thèse que je défends est : le VB ne bat pas l'EM ; il déplace la sélection de K vers le choix des hyperparamètres et de Kmax, apporte une incertitude approchée, au prix d'un coût et d'une sensibilité aux priors. J'en tire cinq questions, une par hypothèse : supériorité générale, choix de K, fiabilité de l'incertitude, régularisation, et coût.",
        simple: "On entend souvent que le VB est « mieux » que l'EM. Je ne l'ai pas supposé : je l'ai mesuré, point par point, en disant à chaque fois sur quelle preuve repose la réponse.",
        questions: [
          ["Votre thèse n'est-elle pas posée avant les résultats ?", "Si, c'est une thèse à éprouver, formulée en hypothèses réfutables avant les calculs, avec des tests déclarés à l'avance. Plusieurs décisions sont d'ailleurs contraires (4) ou non tranchées (22), et je les rapporte."],
          ["Où est l'originalité ?", "Dans la façon de comparer plutôt que dans un algorithme nouveau : même code, mêmes équations, même critère d'arrêt, base EM-BIC et EM-ICL, comparateur MAP-EM, tests d'équivalence, et un cas réel du Cameroun."],
        ],
        renvoi: "Introduction (problématique, thèse défendue) ; chapitre 2, section 2.6 (limites de la littérature).",
      } });
    rect(s, M, HAUT + 0.05, W - 2 * M, 1.15, C.FONCE);
    texte(s, "« Que gagne-t-on, et que perd-on, en passant de l'EM classique à l'EM variationnel, et sur quelles preuves ces gains et ces pertes reposent-ils ? »", { x: M + 0.3, y: HAUT + 0.1, w: W - 2 * M - 0.6, h: 1.05, fontFace: H, fontSize: 18, color: C.BLANC, valign: "middle" });
    carte(s, M, HAUT + 1.4, 5.3, 3.75, "Thèse défendue (introduction)", [
      "Le VB ne bat pas l'EM.",
      "Il déplace la sélection de K vers le choix des hyperparamètres (et de Kmax).",
      "Il apporte une incertitude approchée.",
      "Au prix d'un coût et d'une sensibilité aux priors.",
    ], { fs: 14, couleur: C.AMBRE });
    texte(s, "Questions de recherche (une par hypothèse)", { x: M + 5.55, y: HAUT + 1.4, w: 7, h: 0.35, fontFace: H, fontSize: 15, color: C.BLEU });
    const Q = [
      ["Q1 (RH1)", "Le VB est-il meilleur que l'EM-BIC en général, ou le sens de l'écart dépend-il du contexte ?"],
      ["Q2 (RH2)", "Le K du VB dépend-il de ses hyperparamètres au moins autant que celui de l'EM de ses propres choix ?"],
      ["Q3 (RH3)", "Les intervalles à 90 % du VB couvrent-ils la vraie valeur 90 % du temps ?"],
      ["Q4 (RH4)", "À petit effectif, le VB évite-t-il les solutions dégénérées, et est-ce grâce aux priors ?"],
      ["Q5 (RH5)", "Qu'est-ce qui coûte le plus : un VB, ou tout le pipeline EM-BIC ?"],
    ];
    Q.forEach((q, i) => {
      const y = HAUT + 1.82 + i * 0.67;
      rect(s, M + 5.55, y, 1.35, 0.58, C.BLEU);
      texte(s, q[0], { x: M + 5.55, y, w: 1.35, h: 0.58, fontFace: H, fontSize: 12, color: C.BLANC, align: "center", valign: "middle" });
      rect(s, M + 6.95, y, W - 2 * M - 6.95, 0.58, C.PALE);
      texte(s, q[1], { x: M + 7.05, y, w: W - 2 * M - 7.15, h: 0.58, fontSize: 12.5, valign: "middle" });
    });
    source(s, "Source : mémoire, introduction (problématique et thèse défendue) ; questions reformulées à partir du tableau 3.4.");
  };

  // ───────────── 26. Hypothèses et objectifs
  O.D[26] = (opt = {}) => {
    const s = page({ partie: 4, section: "Partie 5 · Hypothèses et objectifs", titre: "Cinq hypothèses de recherche et cinq objectifs spécifiques",
      notes: {
        objectif: "Présenter les cinq hypothèses de recherche telles qu'elles sont écrites dans le mémoire (tableau 3.4), avec leurs tests, et les cinq objectifs spécifiques de l'introduction.",
        oral: "Chaque hypothèse est réfutable et rattachée à des tests déclarés avant les calculs. RH1 : quand la structure est identifiable, le VB et l'EM-BIC sont équivalents ; quand ils diffèrent, le sens dépend du contexte. RH2 : le K du VB dépend de ses hyperparamètres au moins autant que celui de l'EM de ses propres choix. RH3 : les intervalles du VB sont trop étroits, alors que le bootstrap de l'EM est plus proche du niveau nominal. RH4 : à petit effectif, le VB produit moins d'ajustements dégénérés, et c'est l'effet des priors, que le MAP-EM obtient aussi. RH5 : un ajustement VB coûte plus qu'un ajustement EM, mais le pipeline EM-BIC complet coûte plus en temps total. Les objectifs suivent : fondements communs, choix de K, incertitude et dégénérescence, coût, et application aux prix du Cameroun avec un guide de choix.",
        simple: "Chaque hypothèse est une affirmation que l'on peut prendre en défaut. J'ai écrit à l'avance quel test la confirmerait et lequel la contredirait.",
        questions: [
          ["Pourquoi des tests d'équivalence pour RH1 ?", "Parce que RH1 prédit une absence de différence. Un test classique non significatif ne prouve pas l'équivalence ; le TOST la démontre à une marge fixée (0,05 pour l'ARI)."],
          ["Que signifient HS, HP, HPP et HT ?", "HS : scénarios synthétiques ; HP : cas des prix ; HPP : comparaisons de prévision sur les prix ; HT : texte (pLSA contre LDA)."],
        ],
        renvoi: "Tableau 3.4 (hypothèses et tests rattachés), tableau 3.5 (plan des tests) ; introduction (objectifs spécifiques).",
      } });
    tableau(s, ["RH", "Intitulé", "Hypothèse (tableau 3.4, résumée)", "Tests"], [
      ["RH1", "Absence de supériorité générale", "Structure identifiable : VB et EM-BIC équivalents ; sinon, le sens de l'écart dépend du contexte.", "HS1, HS2, HS4, HS5, HS7, HP1, HP2, HPP1-3"],
      ["RH2", "Déplacement de la sélection de K", "Le K du VB dépend de ses hyperparamètres (et de Kmax) au moins autant que celui de l'EM de ses propres choix.", "HS3, HP5, HPP5"],
      ["RH3", "Incertitude approchée", "Intervalles du VB trop étroits ; bootstrap de l'EM plus proche du niveau nominal.", "HP6, HPP4"],
      ["RH4", "Régularisation par les priors", "Petit effectif : moins d'ajustements dégénérés pour le VB, effet des priors (le MAP-EM l'obtient aussi).", "HS6, HP3, HP7, HT1, HPP6"],
      ["RH5", "Coût", "Un VB coûte plus qu'un EM, mais le pipeline EM-BIC coûte plus en temps total.", "HP4"],
    ], M, HAUT + 0.05, 8.3, { fs: 11, colW: [0.6, 1.75, 4.05, 1.9] });
    carte(s, M + 8.5, HAUT + 0.05, W - 2 * M - 8.5, 5.1, "Objectifs spécifiques", [
      "Établir les fondements communs (ELBO, KL, trois niveaux) et implémenter les deux algorithmes à partir des mêmes équations.",
      "Comparer le choix de K et sa dépendance aux hyperparamètres (RH1, RH2).",
      "Mesurer la couverture de l'incertitude (RH3) et la robustesse aux solutions dégénérées (RH4).",
      "Comparer le coût, par ajustement et en temps total (RH5).",
      "Appliquer aux prix alimentaires du Cameroun ; en tirer un guide de choix avec niveaux de preuve.",
    ], { fs: 12 });
    source(s, "Source : mémoire, introduction et tableau 3.4.");
  };

  // ───────────── 27. Protocole
  O.D[27] = (opt = {}) => {
    const s = page({ partie: 4, section: "Partie 5 · Méthodologie expérimentale", titre: "Un protocole de comparaison équitable : huit bras, mêmes conditions",
      notes: {
        objectif: "Présenter le protocole : les bras comparés, les conditions communes, et la règle unique qui définit K̂.",
        oral: "Tous les bras sont ajustés sur les mêmes données, avec le même critère d'arrêt, le même nombre de relances et la même graine. Les bras sont : EM-K avec le K de référence ; EM-Kmax, de même capacité que le VB ; EM-BIC et EM-ICL, qui balaient K de 1 à Kmax ; le MAP-EM, avec les priors Normal-Wishart du VB et un Dirichlet plat ; et trois VB, à priors empiriques, diffus et calibrés. Une composante est active si N_k / N dépasse un seuil, et K̂ est le nombre de composantes actives, avec la même règle pour tous. Le critère d'arrêt commun, figure 3.6, porte sur la log-vraisemblance pour l'EM et sur l'ELBO pour le VB. Enfin, aucun paramètre n'est choisi à la main : chacun est inscrit dans un registre, avec un statut mathématique, source, plan ou calibré.",
        simple: "Pour comparer deux coureurs, il faut la même piste, le même départ et le même chronomètre. Ici, les deux algorithmes ont les mêmes données, le même critère d'arrêt et les mêmes essais.",
        questions: [
          ["Pourquoi ne pas comparer simplement EM à K = 6 et VB à Kmax = 6 ?", "Parce que c'est défavorable à l'EM par construction : on lui impose 6 groupes alors qu'il a un moyen (BIC) de choisir. Cette comparaison n'est utilisée que pour illustrer l'élagage ; la base pertinente est EM-BIC et EM-ICL."],
          ["Comment le VB-cal est-il calibré ?", "Par une recherche aléatoire puis des divisions successives (Bergstra et Bengio 2012 ; Jamieson et Talwalkar 2016), en validation croisée, sur des graines disjointes de celles des tests."],
          ["Le seuil d'activité ne biaise-t-il pas K̂ ?", "Il le conditionne, c'est pourquoi j'ai étudié sa sensibilité (S10) : à α₀ = 2,5, K̂ passe de 3,35 à 3,09 selon le seuil."],
        ],
        renvoi: "Section 3.9.1 (bras comparés, figures 3.5 et 3.6), section 3.10 (calibrage).",
      } });
    tableau(s, ["Bras", "Rôle"], [
      ["EM-K", "EM au K de référence"],
      ["EM-Kmax", "même capacité que le VB"],
      ["EM-BIC, EM-ICL", "K choisi par balayage de 1 à Kmax (base pertinente)"],
      ["MAP-EM", "priors Normal-Wishart du VB, Dirichlet plat (α₀ = 1), θ ponctuel"],
      ["VB-emp", "priors empiriques"],
      ["VB-diff", "priors diffus"],
      ["VB-cal", "priors calibrés (validation croisée)"],
    ], M, HAUT + 0.05, 5.6, { fs: 12, colW: [1.6, 4.0] });
    rect(s, M, HAUT + 3.25, 5.6, 1.9, C.FONCE);
    points(s, [["Communs : ", "données, critère d'arrêt, relances, graines."], ["Composante active : ", "N_k/N ≥ seuil (1 % par défaut)."], ["K̂ : ", "nombre de composantes actives, même règle pour tous."], ["Registre : ", "aucun paramètre choisi à la main."]], M + 0.2, HAUT + 3.33, 5.2, 1.8, 13, blanc);
    image(s, VISM("protocole_comparaison"), M + 5.85, HAUT + 0.05, W - 2 * M - 5.85, 2.6);
    texte(s, "Figure 3.5 : protocole « 5 EM + VB », comparaisons appariées par réplication.", { x: M + 5.85, y: HAUT + 2.65, w: W - 2 * M - 5.85, h: 0.3, fontSize: 11, color: C.GRIS, align: "center" });
    image(s, VISM("boucle_arret"), M + 5.85, HAUT + 3.0, W - 2 * M - 5.85, 1.85);
    texte(s, "Figure 3.6 : critère d'arrêt commun (log-vraisemblance ou ELBO).", { x: M + 5.85, y: HAUT + 4.85, w: W - 2 * M - 5.85, h: 0.3, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, sections 3.9.1 et 3.10, figures 3.5 et 3.6.");
  };

  // ───────────── 28. Métriques et décision
  O.D[28] = (opt = {}) => {
    const s = page({ partie: 4, section: "Partie 5 · Métriques et règle de décision", titre: "Métriques, tests déclarés et verdicts",
      notes: {
        objectif: "Présenter les métriques et la règle de décision statistique : différences appariées, TOST pour l'équivalence, Wilcoxon exact pour les différences, correction de Holm, et les quatre verdicts possibles.",
        oral: "Les métriques : l'ARI, l'indice de Rand ajusté de Hubert et Arabie, qui mesure l'accord entre la partition estimée et la vraie, 0 pour le hasard et 1 pour l'accord parfait ; la log-vraisemblance hors échantillon, plug-in pour tous et prédictive pour le VB ; l'erreur |K̂ − K| ; la fréquence d'ajustements dégénérés ; la couverture des intervalles à 90 % ; et le temps. Chaque test porte sur les différences appariées d_r = A_r − B_r entre deux bras sur la même réplication. Quand l'hypothèse prédit une équivalence, j'utilise le TOST, deux tests unilatéraux, à une marge fixée à l'avance : 0,05 pour l'ARI et 0,05 nat pour la log-vraisemblance par observation. Pour une différence, le test de Wilcoxon exact. La correction de Holm contrôle les erreurs sur chaque famille de tests, et le nombre de réplications est fixé par un calcul de puissance. Il y a 63 décisions. Le verdict est conforme, contraire, non tranché, ou différence sans sens prédit. Point important : une équivalence non démontrée n'est pas une différence démontrée.",
        formules: [
          "d_r = A_r − B_r : différence appariée entre les bras A et B sur la réplication r.",
          "TOST (Schuirmann 1987) : H₀ : |μ_d| ≥ δ contre H₁ : |μ_d| < δ ; l'équivalence est démontrée si les deux tests unilatéraux rejettent.",
          "δ : marge d'équivalence (0,05 pour l'ARI ; 0,05 nat ≈ log 1,05 pour la log-vraisemblance par observation ; une demi-composante pour |K̂ − K|).",
          "ARI = (indice de Rand − valeur attendue) / (maximum − valeur attendue), Hubert et Arabie (1985).",
          "Holm (1979) : p-valeurs ordonnées, seuil α/(m − i + 1) ; contrôle de l'erreur familiale.",
          "Diebold et Mariano (1995) : comparaison de prévisions par la différence de log-score moyennée par mois.",
        ],
        simple: "Pour dire « ces deux méthodes font pareil », il ne suffit pas de ne pas voir de différence : il faut montrer que la différence est petite, plus petite qu'un seuil choisi à l'avance. C'est ce que fait le TOST.",
        questions: [
          ["Pourquoi une marge de 0,05 sur l'ARI ?", "C'est 5 % de l'écart entre un accord dû au hasard (0) et un accord parfait (1), choisi par l'importance pratique avant tout résultat (Lakens 2017, 2018). Le mémoire rapporte aussi la sensibilité à la moitié et au double de la marge (annexe B)."],
          ["Pourquoi Wilcoxon et pas un test de Student ?", "Les différences d'ARI ou de fréquences de dégénérescence ne sont pas gaussiennes (bornées, souvent nulles) ; Wilcoxon exact n'exige pas la normalité."],
          ["Pourquoi Holm et pas Bonferroni ?", "Holm contrôle la même erreur familiale mais il est uniformément plus puissant."],
        ],
        renvoi: "Sections 3.9.2 (métriques) et 3.9.3 (tests et règle de décision), section 3.8 (calcul de puissance) ; tableau 3.5. Hubert et Arabie (1985) est hors bibliographie du mémoire (le mémoire cite Steinley 2004 sur cet indice).",
      } });
    tableau(s, ["Métrique", "Ce qu'elle mesure"], [
      ["ARI (Hubert et Arabie 1985 *)", "accord avec la vraie partition (0 hasard, 1 parfait)"],
      ["Log-vraisemblance de test", "qualité prédictive (plug-in ; prédictive pour le VB)"],
      ["|K̂ − K|", "erreur sur le nombre de groupes (K connu)"],
      ["Ajustements dégénérés", "λ_min(Σ_k) < 10⁻⁶ × trace, ou N_k < D + 1"],
      ["Couverture à 90 %", "part des intervalles contenant la vraie valeur"],
      ["Temps", "par itération et jusqu'au modèle final"],
    ], M, HAUT + 0.05, 6.3, { fs: 11.5, colW: [2.4, 3.9] });
    carte(s, M + 6.55, HAUT + 0.05, W - 2 * M - 6.55, 2.15, "Tests sur différences appariées", null);
    eq(s, "tost", M + 6.7, HAUT + 0.55, { echelle: 0.42, w: W - 2 * M - 6.85 });
    points(s, [["TOST ", "(équivalence), marge 0,05 (ARI) ou 0,05 nat."], ["Wilcoxon exact ", "(différence) ; Holm par famille."]], M + 6.7, HAUT + 1.15, W - 2 * M - 6.85, 1.0, 12.5);
    texte(s, "Verdict de chaque décision (63 au total)", { x: M + 6.55, y: HAUT + 2.35, w: 6, h: 0.35, fontFace: H, fontSize: 14, color: C.BLEU });
    const V = [["Conforme", "la décision attendue par l'hypothèse", C.VERT], ["Contraire", "l'effet opposé est démontré", C.ROUGE], ["Non tranché", "le test ne conclut pas", C.GRIS], ["Sans sens prédit", "différence démontrée, test non orienté", C.BLEU]];
    V.forEach((v, i) => {
      const y = HAUT + 2.72 + i * 0.43;
      rect(s, M + 6.55, y, 1.85, 0.38, v[2]);
      texte(s, v[0], { x: M + 6.55, y, w: 1.85, h: 0.38, fontFace: H, fontSize: 12, color: C.BLANC, align: "center", valign: "middle" });
      texte(s, v[1], { x: M + 8.5, y, w: W - M - 8.5 - M, h: 0.38, fontSize: 12, valign: "middle" });
    });
    rect(s, M, HAUT + 4.45, W - 2 * M, 0.7, C.FONCE);
    texte(s, "Une équivalence non démontrée n'est pas une différence démontrée. Nombre de réplications fixé par un calcul de puissance (≥ 0,8).", { x: M + 0.2, y: HAUT + 4.45, w: W - 2 * M - 0.4, h: 0.7, fontSize: 13.5, color: C.BLANC, valign: "middle" });
    source(s, "Source : mémoire, sections 3.8 et 3.9 ; Schuirmann (1987) ; Holm (1979). * Hubert et Arabie, J. Classification 2 (1985) 193-218, hors bibliographie du mémoire.");
  };

  // ───────────── 29. Données
  O.D[29] = (opt = {}) => {
    const s = page({ partie: 4, section: "Partie 5 · Présentation des jeux de données", titre: "Cinq sources de données, chacune avec un rôle",
      notes: {
        objectif: "Présenter les jeux de données réellement utilisés, avec leur rôle dans la preuve : illustration, confirmation répliquée, données réelles, cas pratique, autre famille de modèles.",
        oral: "Le jeu de référence, 300 points en trois groupes gaussiens, sert aux illustrations exploratoires, une seule exécution. Les scénarios S1 à S10 sont des plans répliqués, chacun isolant un facteur : chevauchement, poids déséquilibrés, sous-estimation de K, queues épaisses, dimension, petit effectif, aberrations, seuil d/2 de α₀, plan factoriel des priors, seuil d'activité. Iris, 150 fleurs en dimension 4, est un premier jeu réel avec des groupes qui se chevauchent. Le cas pratique utilise les prix du PAM au Cameroun, diffusés sur HDX sous licence CC BY-IGO : maïs blanc, riz importé et niébé ; la variable est l'écart du log-prix à son niveau des douze mois précédents ; apprentissage d'avril 2021 à décembre 2023, test de janvier 2024 à août 2026. Enfin, un sous-ensemble de quatre groupes de 20 Newsgroups sert à comparer pLSA et LDA, c'est-à-dire l'effet d'un prior de Dirichlet dans un autre modèle.",
        simple: "Des données simulées où l'on connaît la vérité, pour mesurer précisément ; puis des données réelles, pour voir si les conclusions tiennent hors du laboratoire.",
        questions: [
          ["Pourquoi un jeu semi-synthétique pour les prix ?", "Parce que les vrais régimes de prix ne sont pas connus : en simulant à partir du modèle ajusté sur les prix, on connaît K et les paramètres vrais, tout en restant réaliste. Limite déclarée : le générateur est l'EM-BIC, ce qui peut le favoriser."],
          ["Pourquoi ces trois denrées ?", "Choisies d'après la seule couverture des séries, avant tout ajustement : une céréale locale (maïs blanc), une céréale importée (riz), une légumineuse (niébé)."],
          ["Comment avez-vous nettoyé les prix ?", "Règle fixée à l'avance : un relevé est écarté s'il diffère d'un facteur au moins 3, dans le même sens, du mois précédent et du mois suivant (pic isolé, typique d'une virgule décalée). 21 relevés écartés, dont 14 en septembre 2023."],
        ],
        renvoi: "Section 3.7 (3.7.1 à 3.7.5), tableaux 3.6 (scénarios) et 3.7 (prix), figure 3.3 (carte des marchés).",
      } });
    tableau(s, ["Source", "Contenu", "Rôle dans la preuve"], [
      ["Jeu de référence", "N = 300, 3 groupes gaussiens, centres (0,0), (5,5), (0,5), écart-type 0,7", "illustrations exploratoires (une exécution)"],
      ["Scénarios S1 à S10", "S1 chevauchement · S2 poids 80/15/5 % · S3 K sous-estimé · S4 Student · S5 D ∈ {2, 5, 10, 20} · S6 N de 30 à 1 000 · S7 aberrations · S8 seuil d/2 · S9 plan factoriel des priors · S10 seuil d'activité", "confirmation répliquée (110 réplications par point)"],
      ["Iris (Fisher 1936)", "N = 150, D = 4, 3 espèces, mesures en cm", "données réelles, groupes qui se chevauchent"],
      ["Prix du PAM, Cameroun (HDX)", "maïs blanc, riz importé, niébé ; écart du log-prix au niveau des 12 mois ; apprentissage 2021-04 à 2023-12 (562 obs., 50 marchés), test 2024-01 à 2026-08 (493 obs., 27 marchés) ; 21 relevés écartés", "cas pratique réel, validation temporelle"],
      ["20 Newsgroups", "4 groupes (sci.space, rec.sport.baseball, talk.politics.mideast, comp.graphics), N ∈ {50, 200, 1 000} documents", "pLSA contre LDA (effet du prior de Dirichlet)"],
    ], M, HAUT + 0.05, 8.4, { fs: 11, colW: [1.75, 4.35, 2.3] });
    image(s, FIGM("prix_marches"), M + 8.6, HAUT + 0.05, W - 2 * M - 8.6, 4.4);
    texte(s, "Figure 3.3 : marchés du PAM utilisés (apprentissage et test).", { x: M + 8.6, y: HAUT + 4.5, w: W - 2 * M - 8.6, h: 0.5, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, section 3.7, tableaux 3.6 et 3.7 ; PAM, « Cameroon – Food Prices », HDX, CC BY-IGO ; Lang (1995).");
  };

  // ───────────── 30. Jeu de référence
  O.D[30] = (opt = {}) => {
    const s = page({ partie: 5, section: "Partie 6 · Résultats : illustration sur le jeu de référence", titre: "K surestimé : l'EM garde 6 composantes, le VB en garde 3",
      notes: {
        objectif: "Montrer l'illustration de l'élagage sur le jeu de référence, en précisant qu'il s'agit d'une exécution unique et d'une comparaison volontairement défavorable à l'EM.",
        oral: "On impose K = 6 à l'EM et Kmax = 6 au VB, soit le double du nombre réel de groupes, avec α₀ = 1/K, vingt initialisations et le critère d'arrêt commun. L'EM initialisé par k-means garde ses six composantes, avec un ARI de 0,995 et 233 itérations : il découpe les vrais groupes en morceaux. Le VB à priors empiriques ne garde que trois composantes actives, avec un ARI de 1,000 en 21 itérations. Avec des priors diffus, il garde aussi trois composantes, mais il lui faut 538 itérations. Attention à la lecture : l'EM avec K choisi par BIC trouve aussi K = 3, comme on l'a vu ; cette expérience illustre le mécanisme, elle ne prouve pas une supériorité. Les temps viennent d'une seule exécution et ne servent pas à juger le coût.",
        simple: "Si l'on demande six groupes à l'EM, il en fabrique six, même s'il n'y en a que trois. Le VB, lui, en vide trois. Mais si l'on laisse l'EM choisir avec le BIC, il trouve aussi trois.",
        questions: [
          ["L'ARI de l'EM à K = 6 est 0,995 : pourquoi si haut avec 6 composantes ?", "Parce que l'ARI est calculé sur les affectations à la composante de responsabilité maximale : les sous-composantes d'un même groupe peuvent recevoir presque tous ses points, et peu de points changent de groupe. L'ARI dépend du nombre de composantes et n'est pas, seul, une mesure de la qualité de K."],
          ["Pourquoi le VB diffus demande-t-il 538 itérations ?", "Avec un prior diffus (β₀ = 10⁻³, W₀ = I), le prior porte peu d'information et les composantes superflues se vident plus lentement ; c'est aussi pourquoi comparer des nombres d'itérations exige un critère d'arrêt commun."],
        ],
        renvoi: "Section 4.2.2, tableau 4.3 et figure 4.1.",
      } });
    tableau(s, ["Modèle", "Actives", "ARI", "Silhouette", "Itérations"], [
      ["EM (init k-means)", "6", "0,995", "0,667", "233"],
      ["EM (init aléatoire)", "6", "0,990", "0,508", "130"],
      ["VB priors empiriques (k-means)", "3", "1,000", "0,753", "21"],
      ["VB priors diffus (k-means)", "3", "1,000", "0,753", "538"],
      ["VB priors diffus (init prior)", "3", "1,000", "0,753", "487"],
    ], M, HAUT + 0.05, 6.1, { fs: 12, surligne: [2], colW: [2.5, 0.85, 0.8, 1.05, 0.9] });
    rect(s, M, HAUT + 2.35, 6.1, 1.45, C.PALE);
    points(s, [["Réglages : ", "K = Kmax = 6, α₀ = 1/K, 20 initialisations, critère d'arrêt commun, seuil N_k/N ≥ 1 %."], ["Exécution unique : ", "les temps ne servent pas à juger le coût (voir RH5)."]], M + 0.15, HAUT + 2.42, 5.8, 1.35, 12.5);
    rect(s, M, HAUT + 3.95, 6.1, 1.2, C.ROUGE);
    texte(s, "Comparaison volontairement défavorable à l'EM : l'EM-BIC trouve aussi K = 3. Illustration du mécanisme, pas preuve de supériorité.", { x: M + 0.2, y: HAUT + 3.97, w: 5.7, h: 1.16, fontFace: H, fontSize: 13.5, color: C.BLANC, valign: "middle" });
    image(s, FIGM("fig04"), M + 6.3, HAUT + 0.05, W - 2 * M - 6.3, 4.5);
    texte(s, "Figure 4.1 : EM à six composantes (gauche) et VB qui n'en retient que trois (droite).", { x: M + 6.3, y: HAUT + 4.6, w: W - 2 * M - 6.3, h: 0.5, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, section 4.2.2, tableau 4.3 et figure 4.1 (implémentation PyTorch, exécution unique).");
  };

  // ───────────── 31. Hyperparamètres (RH2)
  O.D[31] = (opt = {}) => {
    const s = page({ partie: 5, section: "Partie 6 · Résultats : influence des hyperparamètres (RH2)", titre: "Le choix de K se déplace vers α₀ et le seuil d'activité",
      notes: {
        objectif: "Montrer les résultats qui soutiennent RH2 : α₀ explique la majeure partie de la variance de K̂, K̂ dépend du seuil d'activité, et le K du VB varie plus entre priors plausibles que celui de l'EM entre ses propres choix.",
        oral: "Trois résultats. D'abord le plan factoriel S9, qui fait varier α₀, β₀, ν₀ et l'échelle de W₀ : α₀ explique à lui seul 69,1 % de la variance du nombre de composantes actives, β₀ 4,1 %, l'échelle de W₀ 2,1 %, ν₀ 0,7 %, et 24,1 % restent résiduels. Ensuite S10 : à α₀ = 2,5, le nombre de composantes actives passe de 3,35 à 3,09 selon le seuil d'activité, et à α₀ = 10 il vaut 6, quel que soit le seuil. Enfin, sur les prix, HP5 est conforme : la variance de K̂ du VB entre configurations de priors plausibles dépasse celle de l'EM entre ses propres choix, avec un écart de 3,207, intervalle à 95 % [3,076 ; 3,333]. En revanche, les tests HS3, sur K sous-estimé, restent non tranchés. Pour S8, le champ moyen reproduit l'ordre des seuils d/2 entre formes de covariance, mais avec des transitions au-dessus de ces seuils. Conclusion : le VB ne supprime pas le choix de K, il le déplace vers ses hyperparamètres.",
        formules: ["Part de variance : part de la variance de K̂ expliquée par chaque facteur du plan factoriel (décomposition de type analyse de variance, tableau 4.10).", "HP5 : différence A − B = variance de K̂ du VB entre priors plausibles moins variance de K̂ de l'EM entre BIC/ICL et trois graines."],
        simple: "On croit que le VB « trouve » le nombre de groupes. En réalité, c'est surtout le réglage α₀ qui décide : changez α₀, et le nombre de groupes change.",
        questions: [
          ["69 % de variance : sur quelle grille ?", "Sur le plan factoriel S9 : α₀ à 4 niveaux, β₀ à 3, ν₀ − D à 2, échelle de W₀ à 3. Le chiffre dépend de ces plages, que j'ai choisies plausibles ; c'est un résultat descriptif."],
          ["Sous α₀ = 1, l'effet disparaît-il ?", "Sur le jeu de référence, oui : en dessous de 1, α₀ ne change rien (3 composantes, ARI 1,000). La transition survient vers α₀ ≈ 3,16 avec les priors diffus, et à 10 avec les empiriques."],
          ["Pourquoi HS3 est-il non tranché ?", "Les écarts d'ARI (0,050 ; 0,041 ; 0,093) sont de l'ordre de la marge ou au-dessus ; pour K = 4 et 5, l'équivalence ne serait démontrée qu'au double de la marge (section 5.4)."],
        ],
        renvoi: "Sections 4.2.3 et 4.3.2, tableaux 4.4, 4.10 et 4.11 ; tableau 4.14 (HP5) ; section 5.2 (S8 et seuil d/2).",
      } });
    texte(s, "S9 : part de variance de K̂ expliquée par chaque hyperparamètre", { x: M, y: HAUT, w: 6.6, h: 0.35, fontFace: H, fontSize: 14, color: C.BLEU });
    const barres = [["α₀", 69.1, C.AMBRE], ["β₀", 4.1, C.BLEU], ["échelle de W₀", 2.1, C.BLEU], ["ν₀", 0.7, C.BLEU], ["résidu", 24.1, C.GRIS]];
    barres.forEach((b, i) => {
      const y = HAUT + 0.5 + i * 0.55, x0 = M + 1.7, zone = 4.3;
      texte(s, b[0], { x: M, y, w: 1.6, h: 0.42, fontSize: 13, align: "right", valign: "middle" });
      rect(s, x0, y + 0.04, Math.max(0.03, zone * b[1] / 75), 0.36, b[2]);
      texte(s, String(b[1]).replace(".", ",") + " %", { x: x0 + zone * b[1] / 75 + 0.08, y, w: 1.1, h: 0.42, fontFace: H, fontSize: 13, color: C.FONCE, valign: "middle" });
    });
    texte(s, "S10 : composantes actives selon le seuil d'activité", { x: M, y: HAUT + 3.35, w: 6.6, h: 0.35, fontFace: H, fontSize: 14, color: C.BLEU });
    tableau(s, ["α₀", "N_k ≥ 1", "≥ 0,5 %", "≥ 1 %", "≥ 5 %"], [
      ["1/6", "3,02", "3,00", "3,00", "3,00"],
      ["1", "3,09", "3,05", "3,03", "3,01"],
      ["2,5", "3,35", "3,35", "3,33", "3,09"],
      ["10", "6,00", "6,00", "6,00", "6,00"],
    ], M, HAUT + 3.72, 6.6, { fs: 11.5, surligne: [2] });
    carte(s, M + 6.9, HAUT, W - 2 * M - 6.9, 1.95, "HP5 (prix, N = 250) : conforme", [
      "Variance de K̂ du VB entre priors plausibles − variance de K̂ de l'EM entre ses choix :",
      ["écart 3,207 ", "[3,076 ; 3,333], p Holm 2,31 × 10⁻¹⁴."],
    ], { fs: 12.5, couleur: C.VERT });
    carte(s, M + 6.9, HAUT + 2.1, W - 2 * M - 6.9, 1.35, "HS3 (K sous-estimé) : non tranché", ["Écarts d'ARI 0,050 ; 0,041 ; 0,093 : équivalence non démontrée."], { fs: 12.5, couleur: C.GRIS });
    carte(s, M + 6.9, HAUT + 3.6, W - 2 * M - 6.9, 1.55, "S8 (seuil d/2, descriptif)", ["Le champ moyen reproduit l'ordre des seuils entre covariances, mais transite au-dessus de d/2."], { fs: 12.5, couleur: C.BLEU });
    source(s, "Source : mémoire, tableaux 4.10 (S9), 4.11 (S10), 4.14 (HP5) et 4.9 (HS3) ; section 5.2.");
  };

  // ───────────── 32. Scénarios S1 à S10
  O.D[32] = (opt = {}) => {
    const s = page({ partie: 5, section: "Partie 6 · Résultats : scénarios confirmatoires S1 à S10", titre: "Équivalence si séparés, VB meilleur si chevauchement, moins de dégénérescences",
      notes: {
        objectif: "Présenter les décisions des scénarios répliqués (110 réplications par point) pour RH1 et RH4, en séparant les décisions conformes, non tranchées et les différences sans sens prédit.",
        oral: "Sur les scénarios, 110 réplications par point. RH1 : quand les groupes sont séparés de 4 ou 5 écarts-types, le VB-emp et l'EM-BIC sont équivalents en ARI, à la marge de 0,05 : c'est conforme. Avec des aberrations, S7, les neuf combinaisons sont équivalentes, conformes aussi. Quand les groupes se chevauchent, de 1 à 3 écarts-types, et en dimension 10 et 20, le VB-emp a un ARI significativement plus élevé : écarts de 0,015 à 0,281 pour le chevauchement, 0,282 et 0,794 en dimension 10 et 20. Ces différences sont démontrées mais sans sens prédit par RH1 : elles montrent que le sens de l'écart dépend du contexte. Avec des poids déséquilibrés, S2, le VB perd moins souvent la composante minoritaire. S4, queues épaisses, et S5 en dimension 2 et 5 restent non tranchés. RH4 : à petit effectif, S6, le VB produit beaucoup moins d'ajustements dégénérés que l'EM à Kmax, avec un écart de fréquence de −0,764 à N = 30 jusqu'à −0,145 à N = 1 000, cinq décisions conformes.",
        formules: ["Écart = moyenne des différences appariées A − B, A = VB-emp, B = EM-BIC (RH1) ou EM-Kmax (RH4) ; IC à 95 % ; p de Holm."],
        simple: "Quand les groupes sont bien séparés, les deux méthodes font aussi bien. Quand ils se mélangent ou que la dimension augmente, le VB fait mieux sur ces plans. Et sur de petits échantillons, le VB s'effondre beaucoup moins souvent.",
        questions: [
          ["Le VB est donc supérieur quand les groupes se chevauchent ?", "Sur ces plans simulés, en covariance pleine, oui ; mais sur les prix réels, il retrouve moins bien le nombre de régimes et prévoit moins bien hors échantillon. D'où la conclusion : pas de supériorité générale, le sens dépend du contexte."],
          ["Pourquoi ces différences ne sont-elles pas comptées « pour » RH1 ?", "Parce que RH1 ne prédisait pas leur sens. Je les rapporte comme différences non orientées (6 au total), sans les compter pour ni contre."],
          ["La réduction des dégénérescences vient-elle du VB ?", "Elle vient des priors : le MAP-EM, avec les mêmes priors mais sans loi sur les paramètres, l'obtient aussi sur les prix (HP7 à N = 60 et 120)."],
        ],
        renvoi: "Section 4.3.1, tableau 4.9 (décisions des scénarios) ; tableau 3.6 (plans).",
      } });
    tableau(s, ["Test", "Comparaison", "Écart moyen A − B [IC 95 %]", "Décision", "Verdict"], [
      ["HS1 sép. 4 et 5 σ", "ARI VB-emp − EM-BIC", "0,003 [0,0009 ; 0,005] et −0,0001 [−0,001 ; 0,0008]", "équivalent", "conforme (×2)"],
      ["HS7 (9 cas)", "ARI hors aberrations", "|écart| ≤ 0,015 (IC dans la marge 0,05)", "équivalent", "conforme (×9)"],
      ["HS1 sép. 1, 2, 3 σ", "ARI VB-emp − EM-BIC", "0,015 ; 0,173 ; 0,281", "A > B", "sans sens prédit"],
      ["HS5 D = 10 et 20", "ARI VB-emp − EM-BIC", "0,282 [0,254 ; 0,312] et 0,794 [0,787 ; 0,801]", "A > B", "sans sens prédit"],
      ["HS2 poids 80/15/5", "minoritaire perdue", "−0,255 [−0,336 ; −0,173]", "A < B", "sans sens prédit"],
      ["HS4, HS5 D = 2 et 5", "ARI", "0,001 ; ≈ 0 ; −0,0005", "non démontrée", "non tranché"],
      ["HS6 N = 30", "dégénérés VB-emp − EM-Kmax", "−0,764 [−0,836 ; −0,673]", "A < B", "conforme"],
      ["HS6 N = 60, 120", "dégénérés", "−0,482 ; −0,291", "A < B", "conforme (×2)"],
      ["HS6 N = 300, 1 000", "dégénérés", "−0,145 ; −0,145", "A < B", "conforme (×2)"],
    ], M, HAUT + 0.05, W - 2 * M, { fs: 12.5, colW: [2.2, 2.4, 4.1, 1.55, 1.88], surligne: [6], rowH: 0.4 });
    rect(s, M, HAUT + 4.2, W - 2 * M, 0.95, C.FONCE);
    texte(s, "RH1 : 11 conformes, 0 contraire, 3 non tranchées, 6 différences sans sens prédit (sur 20). RH4 (S6) : 5 conformes sur 5. Le sens de l'écart dépend du contexte.", { x: M + 0.2, y: HAUT + 4.2, w: W - 2 * M - 0.4, h: 0.95, fontSize: 13.5, color: C.BLANC, valign: "middle" });
    source(s, "Source : mémoire, tableau 4.9 et lecture des décisions (section 4.3.1) ; 110 réplications par point, p de Holm.");
  };

  // ───────────── 33. Iris (réserve)
  O.D[33] = (opt = {}) => {
    const s = page({ partie: 5, reserve: true, section: "Partie 6 · Résultats : données réelles Iris", titre: "Iris : même qualité de partition, K̂ différents",
      notes: {
        objectif: "Diapositive de réserve : présenter la validation sur Iris, premier jeu réel aux groupes qui se chevauchent.",
        oral: "Sur Iris, 150 fleurs en dimension 4, mesures brutes en centimètres. Avec K = 6 imposé, l'EM garde six composantes, ARI 0,562 ; le VB à Kmax = 6 en garde trois, ARI 0,561. À K = 3, l'EM obtient 0,560 et le VB à Kmax = 3 n'en garde que deux, ARI 0,568. La qualité de partition est donc la même, environ 0,56, alors que les nombres de composantes diffèrent : versicolor et virginica se chevauchent, et le VB à Kmax = 3 les fusionne. C'est une exécution unique, exploratoire. Les mesures n'ont pas été standardisées, ce qui, avec une régularisation absolue commune à tous les jeux, a un effet : le mémoire recommande de standardiser.",
        simple: "Sur de vraies fleurs, les deux méthodes trient aussi bien (ou aussi mal) ; le VB fusionne deux espèces qui se ressemblent beaucoup.",
        questions: [
          ["Pourquoi un ARI si faible (0,56) ?", "Parce que versicolor et virginica se chevauchent fortement dans l'espace des mesures, et que les données ne sont pas standardisées ; c'est une limite déclarée, qui sert justement de cas difficile."],
          ["Peut-on conclure sur Iris ?", "Non : c'est une exécution unique, exploratoire. Les conclusions confirmatoires viennent des scénarios répliqués et des tests déclarés."],
        ],
        renvoi: "Section 4.2.9, tableau 4.8 ; section 3.7.3 ; section 5.5 (recommandation de standardiser).",
      } });
    tableau(s, ["Modèle", "Actives", "ARI", "Silhouette", "Itérations", "Temps (s)"], [
      ["EM K = 6", "6", "0,562", "0,536", "443", "0,749"],
      ["VB Kmax = 6", "3", "0,561", "0,518", "243", "0,568"],
      ["EM K = 3", "3", "0,560", "0,534", "241", "0,308"],
      ["VB Kmax = 3", "2", "0,568", "0,686", "13", "0,289"],
    ], M, HAUT + 0.1, 7.2, { fs: 13 });
    carte(s, M, HAUT + 2.4, 7.2, 2.7, "Lecture", [
      "ARI ≈ 0,56 pour tous : même qualité de partition.",
      "Le VB à Kmax = 3 fusionne versicolor et virginica (2 composantes).",
      "Mesures brutes en cm : standardiser est recommandé (section 5.5).",
      "Exécution unique, exploratoire.",
    ], { fs: 13 });
    carte(s, M + 7.45, HAUT + 0.1, W - 2 * M - 7.45, 2.2, "Jeu Iris (Fisher 1936)", ["N = 150 fleurs, D = 4 mesures, 3 espèces.", "Fichier UCI versionné, étiquettes connues."], { fs: 13 });
    source(s, "Source : mémoire, section 4.2.9 et tableau 4.8 ; Fisher (1936).");
  };

  // ───────────── 34. Prix au Cameroun
  O.D[34] = (opt = {}) => {
    const s = page({ partie: 5, section: "Partie 6 · Résultats : cas pratique des prix au Cameroun", titre: "Régimes de tension des prix : 2 régimes (EM-BIC), 4 ou 8 (VB)",
      notes: {
        objectif: "Présenter les résultats du cas pratique : nombre de régimes retenus, qualité de prévision, équivalences non démontrées, et confrontation qualitative aux épisodes datés.",
        oral: "Sur toute la période d'apprentissage, l'EM-BIC retient deux régimes, le VB à priors empiriques quatre et le VB calibré huit : le nombre de régimes dépend fortement de la méthode et des priors. Sur le jeu semi-synthétique, le VB s'écarte davantage du K générateur que l'EM-BIC, de 0,35 à 1,02 composante selon N, et sa log-vraisemblance de test est inférieure de 0,159 nat par observation, intervalle [−0,172 ; −0,147] : l'équivalence n'est démontrée ni pour K̂ ni pour la vraisemblance. En prévision sur 32 mois de test, aucune méthode ne fait mieux qu'une gaussienne unique : tous les tests de Diebold-Mariano sont non tranchés. Pour l'alerte, en août 2023, mois de hausse du maïs dans l'Extrême-Nord, l'EM-BIC met en alerte 4 des 17 marchés observés, le VB 2 ; en avril 2026, mois de baisse qui sert de contrôle négatif, aucune méthode ne déclenche d'alerte. Les deux méthodes ne définissent pas la tension de la même façon : maïs pour l'EM-BIC, niébé pour le VB. Cette confrontation est qualitative, ce n'est pas une validation statistique.",
        formules: [
          "Variable : e_j(m, t) = ln p_j(m, t) − moyenne des ln p_j(m, u) sur les mois relevés u des 12 mois précédents (au moins 3 relevés).",
          "Probabilité d'alerte : responsabilité du régime de tension (composante active de plus grande moyenne des trois écarts). Alerte si p > 0,5, règle de Bayes à coûts égaux ; sinon seuil c_FA/(c_FA + c_AM).",
          "HP1 : |K̂ − K_ref| du VB − celui de l'EM-BIC ; marge d'une demi-composante. HP2-LL : log-vraisemblance de test VB − EM-BIC ; marge 0,05 nat.",
        ],
        simple: "Sur les vrais prix, les deux méthodes ne voient pas le même nombre de « régimes ». Aucune ne prévoit mieux qu'un modèle très simple à une seule cloche. Elles détectent la hausse d'août 2023 de façon partielle et ne déclenchent pas de fausse alerte en avril 2026.",
        questions: [
          ["Pourquoi aucune méthode ne bat la gaussienne simple ?", "En partie à cause du changement de distribution entre apprentissage et test : l'écart moyen du maïs passe de +0,04 à −0,12, conformément à la baisse des céréales signalée par FEWS NET. Les log-scores de test mesurent aussi ce changement."],
          ["Le VB serait-il donc moins bon sur des données réelles ?", "Sur ce cas, il retrouve moins bien le nombre de régimes et prévoit un peu moins bien que l'EM-BIC, mais le générateur semi-synthétique est l'EM-BIC, ce qui peut le favoriser : je le déclare comme limite et propose de reproduire avec un autre générateur."],
          ["Votre outil peut-il servir au PAM ?", "Il décrit les prix, pas l'insécurité alimentaire ; la règle de nettoyage utilise le mois suivant, donc elle convient à une analyse rétrospective, pas telle quelle à une alerte en temps réel. Une confrontation avec les phases du Cadre Harmonisé est une perspective."],
        ],
        renvoi: "Section 3.7.4 (données), section 4.4, tableaux 4.13 à 4.18, figures 4.4 à 4.6 ; annexe C (captures de l'outil).",
      } });
    tableau(s, ["Bras", "K̂", "LL test (par obs.)"], [
      ["EM-BIC (= EM-K = EM-ICL)", "2", "−4,290"],
      ["MAP-EM", "7", "−4,266"],
      ["VB-emp (prédictive)", "4", "−4,308"],
      ["VB-cal (prédictive)", "8", "−4,249"],
    ], M, HAUT + 0.05, 5.5, { fs: 12, colW: [3.0, 0.7, 1.8] });
    carte(s, M, HAUT + 1.95, 5.5, 1.6, "Équivalences non démontrées", [
      ["HP1 : ", "|K̂ − K| du VB plus grand de 0,35 à 1,02 composante."],
      ["HP2-LL : ", "−0,159 nat [−0,172 ; −0,147]."],
    ], { fs: 12.5, couleur: C.GRIS });
    carte(s, M, HAUT + 3.7, 5.5, 1.45, "Prévision (Diebold-Mariano, 32 mois)", ["Aucune méthode ne bat une gaussienne unique : HPP1 à HPP6 non tranchés."], { fs: 12.5, couleur: C.AMBRE });
    image(s, FIGM("prix_alerte"), M + 5.75, HAUT + 0.05, W - 2 * M - 5.75, 3.05);
    texte(s, "Figure 4.4 : probabilité d'alerte du régime de tension.", { x: M + 5.75, y: HAUT + 3.1, w: W - 2 * M - 5.75, h: 0.3, fontSize: 11, color: C.GRIS, align: "center" });
    tableau(s, ["Mois", "Épisode", "Marchés obs.", "Alertes EM-BIC", "Alertes VB-emp"], [
      ["2023-08", "hausse du maïs (Extrême-Nord)", "17", "4", "2"],
      ["2026-04", "baisse (contrôle négatif)", "11", "0", "0"],
    ], M + 5.75, HAUT + 3.5, W - 2 * M - 5.75, { fs: 11 });
    texte(s, "Lecture qualitative, non une validation statistique.", { x: M + 5.75, y: HAUT + 4.75, w: W - 2 * M - 5.75, h: 0.35, fontSize: 11.5, italic: true, color: C.GRIS });
    source(s, "Source : mémoire, section 4.4, tableaux 4.15, 4.16 et 4.18, figure 4.4 ; données PAM (HDX).");
  };

  // ───────────── 35. Incertitude (RH3)
  O.D[35] = (opt = {}) => {
    const s = page({ partie: 5, section: "Partie 6 · Résultats : intervalles à 90 % et couverture (RH3)", titre: "Aucun intervalle n'atteint 90 % ; ceux du VB couvrent le moins",
      notes: {
        objectif: "Présenter la couverture empirique des intervalles à 90 % (HP6) : le VB sous-couvre fortement, comme prévu ; mais le bootstrap de l'EM sous-couvre aussi, ce qui rend contraires quatre décisions de RH3.",
        oral: "Sur le jeu semi-synthétique des prix, dont les paramètres vrais sont connus, j'ai mesuré la part des intervalles à 90 % qui contiennent la vraie valeur. Les intervalles de crédibilité du VB couvrent 22,2 % pour les poids et 63,8 % pour les moyennes : très en dessous de 90 %, ce que prédit la sous-estimation de variance du champ moyen. Le VB couvre significativement moins que le bootstrap de l'EM-BIC : écarts de −21,5 points pour les poids et −14,6 points pour les moyennes. Ces quatre décisions sont conformes. Mais RH3 supposait aussi que le bootstrap de l'EM serait proche du niveau nominal. Ce n'est pas le cas : 43,7 % et 78,4 % pour l'EM-BIC, et encore 48,3 % et 82,3 % pour l'EM à K connu. Ces quatre décisions sont contraires, et ce sont les seules contraires du mémoire. Le bootstrap n'est donc pas une référence calibrée ici, seulement une référence moins mal calibrée. La couverture mesurée est inconditionnelle : une composante vraie sans composante active appariée compte comme non couverte.",
        formules: [
          "Couverture = proportion des intervalles à 90 % qui contiennent la valeur vraie ; niveau nominal 0,90.",
          "Appariement des composantes estimées aux vraies par l'algorithme hongrois ; intervalle de la couverture par bootstrap par grappes de réplications.",
          "HP6-diff : couverture VB − couverture bootstrap EM-BIC : −0,215 [−0,270 ; −0,157] (π) et −0,146 [−0,175 ; −0,117] (μ).",
        ],
        simple: "Un intervalle à 90 % devrait contenir la vraie valeur 9 fois sur 10. Celui du VB la contient environ 2 fois sur 10 pour les poids : il est beaucoup trop sûr de lui. Le bootstrap fait mieux, mais n'atteint pas non plus 9 sur 10.",
        questions: [
          ["Pourquoi le bootstrap de l'EM sous-couvre-t-il aussi ?", "En partie parce qu'il ne propage pas l'incertitude du choix de K ; mais il sous-couvre encore à K connu (48 % et 82 %), donc ce n'est pas la seule cause. Les petits effectifs et la couverture inconditionnelle (composantes manquées comptées non couvertes) y contribuent."],
          ["Que recommandez-vous pour une alerte ?", "Le bootstrap de l'EM-BIC plutôt que le VB, qui couvre moins, en sachant qu'aucun n'atteint 90 % ; et, en perspective, une comparaison à un posterior par MCMC et à un bootstrap qui propage le choix de K."],
          ["Ces contraires invalident-ils votre thèse ?", "Non, ils la précisent : la partie « le VB sous-couvre » est confirmée ; la partie « le bootstrap est proche du nominal » est réfutée. Je les rapporte comme telles."],
        ],
        renvoi: "Section 3.9.3 (couverture), section 4.4, tableau 4.14 (HP6) ; section 5.2 (mise en relation avec Wang et Titterington 2005, Blei et al. 2017).",
      } });
    const bars = [["VB : poids π", 22.2, C.ROUGE], ["VB : moyennes μ", 63.8, C.ROUGE], ["Bootstrap EM-BIC : π", 43.7, C.BLEU], ["Bootstrap EM-BIC : μ", 78.4, C.BLEU], ["Bootstrap EM-K : π", 48.3, C.CLAIR], ["Bootstrap EM-K : μ", 82.3, C.CLAIR]];
    const x0 = M + 2.6, zone = 5.0, y0 = HAUT + 0.35;
    texte(s, "Couverture empirique des intervalles à 90 % (HP6, semi-synthétique des prix)", { x: M, y: HAUT, w: 8.6, h: 0.3, fontFace: H, fontSize: 13.5, color: C.BLEU });
    bars.forEach((b, i) => {
      const y = y0 + 0.15 + i * 0.62;
      texte(s, b[0], { x: M, y, w: 2.5, h: 0.48, fontSize: 12.5, align: "right", valign: "middle" });
      rect(s, x0, y + 0.04, zone * b[1] / 100, 0.4, b[2]);
      texte(s, String(b[1]).replace(".", ",") + " %", { x: x0 + zone * b[1] / 100 + 0.08, y, w: 1.0, h: 0.48, fontFace: H, fontSize: 13, color: C.FONCE, valign: "middle" });
    });
    const xr = x0 + zone * 0.9;
    s.addShape(pres.shapes.LINE, { x: xr, y: y0, w: 0, h: 3.95, line: { color: C.ROUGE, width: 2, dashType: "dash" } });
    texte(s, "nominal 90 %", { x: xr - 0.8, y: y0 + 3.95, w: 1.6, h: 0.3, fontSize: 11.5, color: C.ROUGE, align: "center" });
    carte(s, M + 8.75, HAUT, W - 2 * M - 8.75, 2.4, "Conformes (4)", ["VB < 90 % (π et μ).", "VB < bootstrap EM-BIC : −21,5 points (π), −14,6 points (μ)."], { fs: 12.5, couleur: C.VERT });
    carte(s, M + 8.75, HAUT + 2.55, W - 2 * M - 8.75, 2.6, "Contraires (4)", ["Le bootstrap de l'EM est lui aussi sous 90 % (EM-BIC et EM-K) : RH3 le supposait proche du nominal.", "Seules décisions contraires du mémoire."], { fs: 12.5, couleur: C.ROUGE });
    source(s, "Source : mémoire, tableau 4.14 (HP6) et section 5.2 ; couverture inconditionnelle, appariement hongrois, bootstrap par grappes.");
  };

  // ───────────── 36. Coût (réserve)
  O.D[36] = (opt = {}) => {
    const s = page({ partie: 5, reserve: true, section: "Partie 6 · Résultats : temps d'exécution (RH5)", titre: "Coût par itération contre temps total jusqu'au modèle",
      notes: {
        objectif: "Diapositive de réserve : présenter les résultats de coût, en séparant le coût par itération et le temps total jusqu'au modèle final.",
        oral: "Deux mesures à ne pas confondre. Par itération, le VB coûte 1,1 à 2,2 fois plus que l'EM, comme le prévoit l'analyse de complexité : digammas et inversion des W_k. Mais pour choisir K, l'EM-BIC doit ajuster un modèle par valeur de K. En temps total jusqu'au modèle final, sur les prix en dimension 3, avec 20 répétitions, le rapport médian EM-BIC sur VB vaut 3,68 à N = 60, 4,70 à N = 120, 5,02 à N = 250 et 2,58 à N = 500 : le pipeline EM-BIC est 2,6 à 5 fois plus long dès 60 observations. À N = 30, le rapport est 1,52 avec un intervalle [0,91 ; 1,80] qui contient 1 : non tranché. Ces temps dépendent d'une machine et d'une implémentation.",
        formules: ["Rapport médian = temps du pipeline EM-BIC complet (K de 1 à Kmax) / temps d'un ajustement VB, à relances égales, mesuré dans un seul processus.", "Complexité par itération : O(NKD² + KD³) pour les deux (tableau 3.3)."],
        simple: "Un tour de VB est plus lent qu'un tour d'EM ; mais l'EM doit refaire tout le travail pour chaque nombre de groupes testé, alors que le VB le fait une seule fois.",
        questions: [
          ["Pourquoi le rapport baisse-t-il à N = 500 ?", "Le VB demande plus d'itérations quand N croît (jusqu'au plafond de 1 800 à N = 5 000 et 20 000 dans le chronométrage), ce qui réduit son avantage en temps total ; le mémoire rapporte ces chiffres sans les extrapoler."],
          ["Ce résultat est-il généralisable ?", "Il dépend de la machine, de l'implémentation et de Kmax ; il est donc décrit comme un résultat de cette implémentation (limite déclarée)."],
        ],
        renvoi: "Section 3.5.1 (complexité), section 4.2.4 (tableau 4.5, figure 4.2), section 4.3.3 (tableau 4.12), tableau 4.14 (HP4).",
      } });
    tableau(s, ["N", "EM-BIC (s)", "VB (s)", "Rapport médian", "IC [bas ; haut]", "Décision"], [
      ["30", "0,28", "0,19", "1,52", "[0,91 ; 1,80]", "non tranché"],
      ["60", "1,40", "0,39", "3,68", "[3,07 ; 4,08]", "ratio > 1"],
      ["120", "2,86", "0,52", "4,70", "[3,94 ; 5,42]", "ratio > 1"],
      ["250", "3,87", "0,91", "5,02", "[3,74 ; 5,48]", "ratio > 1"],
      ["500", "4,19", "1,56", "2,58", "[2,40 ; 2,92]", "ratio > 1"],
    ], M, HAUT + 0.35, 6.9, { fs: 12 });
    texte(s, "Temps total jusqu'au modèle final (prix, D = 3, 20 répétitions)", { x: M, y: HAUT, w: 6.9, h: 0.3, fontFace: H, fontSize: 13, color: C.BLEU });
    carte(s, M, HAUT + 2.85, 6.9, 2.3, "Lecture", [
      ["Par itération : ", "VB 1,1 à 2,2 fois plus coûteux (tableau 4.5)."],
      ["En temps total : ", "EM-BIC 2,6 à 5 fois plus long dès N = 60."],
      ["N = 30 : ", "non tranché (IC contient 1)."],
    ], { fs: 13 });
    image(s, FIGM("fig07"), M + 7.15, HAUT + 0.05, W - 2 * M - 7.15, 4.45);
    texte(s, "Figure 4.2 : temps selon N et D (rapport VB / EM indiqué).", { x: M + 7.15, y: HAUT + 4.55, w: W - 2 * M - 7.15, h: 0.5, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, tableaux 4.5, 4.12 et 4.14 (HP4), figure 4.2.");
  };

  // ───────────── 37. Texte (réserve)
  O.D[37] = (opt = {}) => {
    const s = page({ partie: 5, reserve: true, section: "Partie 6 · Résultats : pLSA contre LDA (20 Newsgroups)", titre: "Le prior de Dirichlet limite le surapprentissage à petit N",
      notes: {
        objectif: "Diapositive de réserve : présenter la comparaison pLSA contre LDA (HT1), qui teste l'effet d'un prior de Dirichlet dans une autre famille de modèles.",
        oral: "Le pLSA de Hofmann estime ponctuellement la répartition des thèmes de chaque document ; la LDA de Blei, Ng et Jordan lui met un prior de Dirichlet. Dans mon code, la LDA est un EM variationnel à β ponctuel, pas un VB complet. Hypothèse HT1, rattachée à RH4 : le pLSA surapprend davantage quand le nombre de documents est petit. Mesure : l'écart relatif entre la perplexité de test et celle d'apprentissage. Les trois décisions sont conformes : à N = 50, l'écart du pLSA dépasse celui de la LDA de 2,39 × 10⁴², à N = 200 de 12 880, à N = 1 000 de 0,369. Avec un vocabulaire de 1 500 mots et 50 documents, 10,8 % des mots ont une probabilité nulle dans le pLSA, contre 0 % pour la LDA. Réserve : l'écart tient en partie au lissage de β dans la LDA.",
        formules: ["Écart relatif = (perplexité de test − perplexité d'apprentissage) / perplexité d'apprentissage.", "Perplexité = exp(− log-vraisemblance par mot) : plus elle est basse, mieux le modèle prédit.", "HT1 : écart relatif du pLSA − écart relatif de la LDA, par N ∈ {50, 200, 1 000}, 10 réplications, Wilcoxon exact, Holm."],
        simple: "Sans prior, le modèle apprend « par cœur » les quelques documents vus et se trompe énormément sur les nouveaux. Le prior de Dirichlet l'en empêche.",
        questions: [
          ["Pourquoi des valeurs aussi énormes (10⁴²) ?", "Parce que le pLSA attribue une probabilité nulle à des mots absents de l'apprentissage : la perplexité de test explose. C'est exactement le surapprentissage que la LDA corrige."],
          ["Est-ce une preuve en faveur du VB ?", "C'est une preuve en faveur du prior : la LDA du code n'est pas un VB complet. Cela rejoint RH4 : la régularisation vient des priors."],
        ],
        renvoi: "Section 3.7.5 (figure 3.4), section 4.5, tableaux 4.19 et 4.20.",
      } });
    tableau(s, ["V", "N", "Modèle", "Perplexité test", "Écart relatif", "Mots nuls"], [
      ["1 500", "50", "LDA", "968,8", "1,813", "0,0 %"],
      ["1 500", "50", "pLSA", "7,74 × 10⁴⁴", "2,39 × 10⁴²", "10,8 %"],
      ["1 500", "200", "LDA", "747,5", "0,533", "0,0 %"],
      ["1 500", "200", "pLSA", "6,47 × 10⁶", "12 880,865", "0,8 %"],
      ["500", "1 000", "LDA", "274,6", "0,067", "0,0 %"],
      ["500", "1 000", "pLSA", "295,0", "0,091", "0,0 %"],
    ], M, HAUT + 0.05, 7.0, { fs: 12, surligne: [1] });
    carte(s, M, HAUT + 2.95, 7.0, 2.2, "HT1 (RH4) : 3 décisions conformes", [
      ["N = 50 : ", "écart pLSA − LDA = 2,39 × 10⁴² (p Holm 0,0059)."],
      ["N = 200 : ", "12 880,332 ; N = 1 000 : 0,369."],
      ["Réserve : ", "LDA à β ponctuel (pas un VB complet) ; lissage de β."],
    ], { fs: 12.5, couleur: C.VERT });
    image(s, VISM("plsa_lda"), M + 7.25, HAUT + 0.05, W - 2 * M - 7.25, 4.45);
    texte(s, "Figure 3.4 : modèles graphiques du pLSA et de la LDA.", { x: M + 7.25, y: HAUT + 4.55, w: W - 2 * M - 7.25, h: 0.5, fontSize: 11, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, section 4.5, tableaux 4.19 et 4.20 ; Hofmann (1999) ; Blei, Ng et Jordan (2003).");
  };

  // ───────────── 38. Bilan
  O.D[38] = (opt = {}) => {
    const s = page({ partie: 6, section: "Partie 7 · Discussion", titre: "Bilan des 63 décisions et guide de choix",
      notes: {
        objectif: "Donner le bilan chiffré des hypothèses et le traduire en guide de choix pratique, avec niveau de preuve.",
        oral: "Sur les 63 décisions déclarées, 31 sont conformes, 4 contraires, toutes sur la couverture du bootstrap, 22 non tranchées et 6 sont des différences sans sens prédit. RH1 : aucune supériorité générale. RH2 : confirmé là où il est tranché, avec HP5 ; HS3 est non tranché. RH3 : la sous-couverture du VB est confirmée, mais l'hypothèse sur le bootstrap est réfutée. RH4 : onze conformes, l'effet vient des priors, puisque le MAP-EM l'obtient aussi. RH5 : quatre conformes sur cinq. Ce bilan se traduit en guide : si K est connu, les deux conviennent ; si K est inconnu, EM-BIC ou VB, le pipeline EM-BIC coûtant 2,6 à 5 fois plus ; en cas de chevauchement, le VB plutôt que l'EM-BIC ; pour une incertitude en aval, le bootstrap de l'EM plutôt que le VB ; à petit effectif, des priors, VB ou MAP-EM ; pour la prévision, d'abord une gaussienne simple. Chaque ligne a son niveau de preuve.",
        simple: "Le VB gagne certains matchs et en perd d'autres. Le bon choix dépend de la situation : nombre de groupes connu ou non, taille de l'échantillon, besoin d'une incertitude fiable.",
        questions: [
          ["22 non tranchées, c'est beaucoup : votre protocole manque-t-il de puissance ?", "En partie : 9 sont des équivalences non démontrées dont l'écart est de l'ordre de la marge, et pour HP7-N120 la puissance simulée est 0,74, sous l'objectif de 0,8. Je les rapporte comme non tranchées plutôt que de les interpréter, ce qui est la lecture correcte."],
          ["Quelle est votre recommandation principale ?", "Ne pas choisir le VB pour « éviter de choisir K » : il remplace ce choix par celui de α₀. Choisir selon le besoin : incertitude, petit effectif, coût, en gardant l'EM-BIC comme référence."],
        ],
        renvoi: "Section 5.1 (tableau 5.1), section 5.5 (tableau 5.3, guide de décision), tableau 5.2 (grille axe × preuve).",
      } });
    tableau(s, ["RH", "Total", "Conf.", "Contr.", "Non tr.", "Sans sens"], [
      ["RH1 Absence de supériorité", "29", "11", "0", "12", "6"],
      ["RH2 Déplacement de K", "5", "1", "0", "4", "0"],
      ["RH3 Incertitude approchée", "9", "4", "4", "1", "0"],
      ["RH4 Régularisation", "15", "11", "0", "4", "0"],
      ["RH5 Coût", "5", "4", "0", "1", "0"],
      ["Total", "63", "31", "4", "22", "6"],
    ], M, HAUT + 0.05, 6.3, { fs: 12, surligne: [5], colW: [2.3, 0.7, 0.75, 0.8, 0.85, 0.9] });
    rect(s, M, HAUT + 3.05, 6.3, 2.1, C.FONCE);
    points(s, [["RH1 : ", "aucune supériorité générale démontrée."], ["RH2 : ", "K̂ dépend surtout de α₀ (69 %)."], ["RH3 : ", "VB sous-couvre ; bootstrap aussi (contraires)."], ["RH4 : ", "effet des priors (MAP-EM aussi)."], ["RH5 : ", "EM-BIC 2,6 à 5 fois plus long au total."]], M + 0.2, HAUT + 3.12, 5.9, 2.0, 12.5, blanc);
    texte(s, "Guide de décision (tableau 5.3, extrait)", { x: M + 6.55, y: HAUT, w: 6, h: 0.32, fontFace: H, fontSize: 13.5, color: C.BLEU });
    tableau(s, ["Situation", "Recommandation prudente", "Preuve"], [
      ["K connu", "EM ou VB ; confirmer l'équivalence", "répliquée"],
      ["K inconnu", "EM-BIC ou VB (EM-BIC 2,6 à 5 fois plus long)", "répliquée"],
      ["Chevauchement, D ≤ 20", "VB plutôt qu'EM-BIC (covariance pleine)", "répliquée"],
      ["Incertitude en aval", "bootstrap EM-BIC plutôt que VB ; aucun à 90 %", "répliquée"],
      ["Petit effectif", "priors (VB ou MAP-EM) contre la dégénérescence", "répliquée"],
      ["Prévision", "d'abord une gaussienne simple", "unique"],
      ["D > 20, très grand N", "non testé", "non testé"],
    ], M + 6.55, HAUT + 0.35, W - 2 * M - 6.55, { fs: 10.5, colW: [1.6, 3.15, 0.83] });
    source(s, "Source : mémoire, tableaux 5.1 et 5.3 ; section 5.6.");
  };

  // ───────────── 39. Limites
  O.D[39] = (opt = {}) => {
    const s = page({ partie: 6, section: "Partie 7 · Limites de l'étude", titre: "Ce que les résultats ne permettent pas de conclure",
      notes: {
        objectif: "Présenter honnêtement les limites, avant que le jury ne les relève : portée du VB étudié, non tranchés, cas des prix, constats non démontrés, temps.",
        oral: "Plusieurs limites bornent mes conclusions. Le VB étudié est le champ moyen conjugué ; mes conclusions ne s'étendent pas aux familles variationnelles plus riches. La dimension est au plus 20. 22 décisions restent non tranchées, et une équivalence non démontrée n'est pas une différence. Le bruit d'optimisation de la log-vraisemblance, 0,066 nat par observation, dépasse la marge de 0,05 : une équivalence en log-vraisemblance non démontrée peut refléter ce bruit. Le jeu semi-synthétique des prix est tiré de l'EM-BIC, ce qui peut le favoriser ; les régimes de prix n'ont pas de vérité terrain, la période de test ne couvre que trois régions, et il y a un changement de distribution. Certains résultats sont des constats et non des démonstrations : le transfert du seuil d/2 au champ moyen est testé, non démontré ; l'irréversibilité de l'élagage et la dépendance à Kmax restent non testées. Enfin, les temps dépendent d'une machine et d'une implémentation.",
        simple: "Mes conclusions valent dans le cadre testé : ce type de VB, ces dimensions, ces données. Hors de ce cadre, je ne prétends rien.",
        questions: [
          ["Quelle est la limite la plus sérieuse ?", "Le générateur semi-synthétique tiré de l'EM-BIC pour les prix, qui peut favoriser l'EM-BIC dans HP1 et HP2 ; je propose de reproduire avec un autre générateur pour séparer l'effet de la méthode de celui du générateur."],
          ["Pourquoi ne pas avoir utilisé un modèle de Markov caché pour les prix ?", "Il modéliserait la persistance des régimes, mais le noyau du code ne traite que des émissions scalaires et les séries sont trouées ; c'est une perspective."],
        ],
        renvoi: "Section 3.13 (menaces à la validité et écarts au protocole), section 5.4 (discussion critique), conclusion (limites du travail).",
      } });
    const L = [
      ["Portée du VB", "Champ moyen conjugué seulement ; D ≤ 20 ; vision, bio-informatique, recommandation non testées."],
      ["Décisions non tranchées", "22 sur 63 ; 9 équivalences non démontrées ; puissance 0,74 pour HP7-N120."],
      ["Bruit d'optimisation", "0,066 nat par observation, au-dessus de la marge de 0,05 en log-vraisemblance."],
      ["Cas des prix", "Générateur semi-synthétique = EM-BIC ; pas de vérité terrain ; 3 régions au test ; changement de distribution ; prix nominaux."],
      ["Constats non démontrés", "Seuil d/2 transposé au champ moyen : testé, non démontré ; irréversibilité de l'élagage et dépendance à Kmax non testées."],
      ["Temps", "Dépendent de la machine et de l'implémentation."],
    ];
    L.forEach((l, i) => {
      const col = i % 2, lig = Math.floor(i / 2);
      carte(s, M + col * 6.1, HAUT + 0.05 + lig * 1.72, 5.95, 1.6, l[0], [l[1]], { puces: false, fs: 12.5, couleur: i === 3 ? C.AMBRE : C.BLEU });
    });
    source(s, "Source : mémoire, sections 3.13 et 5.4 ; conclusion générale (limites du travail).");
  };

  // ───────────── 40. Conclusion et perspectives
  O.D[40] = (opt = {}) => {
    const s = page({ partie: 6, section: "Partie 7 · Conclusion générale et perspectives", titre: "Conclusion : un déplacement, pas une victoire",
      notes: {
        objectif: "Conclure avec la phrase centrale, rappeler les contributions et ouvrir les perspectives.",
        oral: "Pour conclure : le VB ne bat pas systématiquement l'EM classique ; il déplace en partie le choix du nombre de groupes vers ses réglages et ses hypothèses a priori. Il régularise par ses priors, comme le ferait un MAP-EM, et il donne des intervalles qu'il ne faut pas lire comme calibrés. Mes contributions sont une présentation unifiée des fondements avec trois niveaux d'inférence, le comparateur MAP-EM, un protocole de comparaison équitable avec tests d'équivalence et correction de Holm, un cas pratique réel sur les prix au Cameroun, et une implémentation testée qui régénère chaque tableau. Les perspectives : sur le plan expérimental, la grande dimension, l'irréversibilité de l'élagage, la réestimation en fenêtre glissante et un modèle de Markov caché ; sur le plan méthodologique, un critère d'élagage indépendant du seuil, des familles variationnelles plus riches et une comparaison à un posterior par MCMC ; sur le plan applicatif, les autres pays de la CEMAC et du bassin du lac Tchad, et la confrontation aux phases du Cadre Harmonisé. Je vous remercie de votre attention et je suis prêt à répondre à vos questions.",
        simple: "Le VB n'est pas une version « meilleure » de l'EM : il change la question à laquelle il faut répondre. Au lieu de « combien de groupes ? », il faut répondre « quels réglages a priori ? ».",
        questions: [
          ["En une phrase, que retenir ?", "Le VB ne bat pas systématiquement l'EM classique ; il déplace en partie le choix du nombre de groupes vers ses réglages et ses hypothèses a priori."],
          ["Si vous deviez choisir pour un praticien ?", "L'EM-BIC comme référence ; le VB quand on a besoin d'une régularisation à petit effectif ou d'un seul ajustement, en fixant ses priors avant les données et en vérifiant la sensibilité ; le bootstrap de l'EM plutôt que le VB pour une incertitude en aval."],
          ["Quelle perspective prioritaire ?", "Une comparaison à un posterior par MCMC, pour disposer d'une référence calibrée des intervalles, puisque ni le VB ni le bootstrap n'atteignent 90 %."],
        ],
        renvoi: "Conclusion générale (réponses aux hypothèses, synthèse des contributions, perspectives).",
      } });
    rect(s, M, HAUT + 0.05, W - 2 * M, 1.35, C.FONCE);
    rect(s, M, HAUT + 0.05, 0.12, 1.35, C.AMBRE);
    texte(s, "Le VB ne bat pas systématiquement l'EM classique ; il déplace en partie le choix du nombre de groupes vers ses réglages et ses hypothèses a priori.", { x: M + 0.4, y: HAUT + 0.1, w: W - 2 * M - 0.6, h: 1.25, fontFace: H, fontSize: 19, color: C.BLANC, valign: "middle" });
    carte(s, M, HAUT + 1.6, 6.0, 3.55, "Contributions", [
      "Fondements unifiés : Jensen, ELBO, KL, trois niveaux d'inférence (Neal et Hinton redémontré).",
      "Comparateur MAP-EM : isole l'effet des priors.",
      "Protocole équitable : critère d'arrêt commun, EM-BIC/ICL, TOST, Holm, S1 à S10.",
      "Cas réel du Cameroun (prix du PAM) et pLSA contre LDA.",
      "Implémentation PyTorch testée, qui régénère chaque tableau.",
    ], { fs: 12.5, couleur: C.BLEU });
    carte(s, M + 6.25, HAUT + 1.6, W - 2 * M - 6.25, 3.55, "Perspectives", [
      ["Expérimentales : ", "grande dimension, irréversibilité de l'élagage, fenêtre glissante, modèle de Markov caché."],
      ["Méthodologiques : ", "élagage indépendant du seuil, familles plus riches (flux normalisants), comparaison à un posterior MCMC."],
      ["Applicatives : ", "CEMAC et bassin du lac Tchad ; confrontation aux phases du Cadre Harmonisé."],
    ], { fs: 12.5, couleur: C.AMBRE });
    source(s, "Source : mémoire, conclusion générale et perspectives.");
  };

  // ───────────── 41-42. Bibliographie
  O.D[41] = (opt = {}) => {
  const biblio = [
    "H. Attias, « A variational Bayesian framework for graphical models », NIPS 12, MIT Press, 2000, p. 209-215 (cité pour l'historique, non consulté).",
    "L. E. Baum, T. Petrie, G. Soules et N. Weiss, « A maximization technique occurring in the statistical analysis of probabilistic functions of Markov chains », Ann. Math. Stat., vol. 41, no 1, p. 164-171, 1970.",
    "* M. J. Beal, « Variational Algorithms for Approximate Bayesian Inference », thèse de doctorat, Gatsby Computational Neuroscience Unit, University College London, 2003.",
    "C. Biernacki, G. Celeux et G. Govaert, « Assessing a mixture model for clustering with the integrated completed likelihood », IEEE TPAMI, vol. 22, no 7, p. 719-725, 2000.",
    "C. M. Bishop, Pattern Recognition and Machine Learning, New York : Springer, 2006.",
    "D. M. Blei, A. Kucukelbir et J. D. McAuliffe, « Variational inference: A review for statisticians », JASA, vol. 112, no 518, p. 859-877, 2017.",
    "D. M. Blei, A. Y. Ng et M. I. Jordan, « Latent Dirichlet Allocation », JMLR, vol. 3, p. 993-1022, 2003.",
    "A. Corduneanu et C. M. Bishop, « Variational Bayesian model selection for mixture distributions », AISTATS 2001, p. 27-34.",
    "* N. E. Day, « Estimating the components of a mixture of normal distributions », Biometrika, vol. 56, p. 463-474, 1969.",
    "A. P. Dempster, N. M. Laird et D. B. Rubin, « Maximum likelihood from incomplete data via the EM algorithm », JRSS B, vol. 39, no 1, p. 1-38, 1977.",
    "F. X. Diebold et R. S. Mariano, « Comparing predictive accuracy », J. Bus. Econ. Stat., vol. 13, no 3, p. 253-263, 1995.",
    "R. A. Fisher, « The use of multiple measurements in taxonomic problems », Annals of Eugenics, vol. 7, no 2, p. 179-188, 1936.",
    "* Z. Ghahramani et M. J. Beal, « Variational inference for Bayesian mixtures of factor analysers », NIPS 12, MIT Press, 2000, p. 449-455.",
    "H. O. Hartley, « Maximum likelihood estimation from incomplete data », Biometrics, vol. 14, no 2, p. 174-194, 1958.",
    "G. E. Hinton et D. van Camp, « Keeping the neural networks simple by minimizing the description length of the weights », COLT 1993, p. 5-13.",
    "M. D. Hoffman, D. M. Blei, C. Wang et J. Paisley, « Stochastic variational inference », JMLR, vol. 14, p. 1303-1347, 2013.",
    "T. Hofmann, « Probabilistic latent semantic indexing », ACM SIGIR 1999, p. 50-57.",
    "S. Holm, « A simple sequentially rejective multiple test procedure », Scand. J. Stat., vol. 6, no 2, p. 65-70, 1979.",
    "* L. Hubert et P. Arabie, « Comparing partitions », J. Classification, vol. 2, no 1, p. 193-218, 1985.",
    "* T. S. Jaakkola et M. I. Jordan, « Bayesian parameter estimation via variational methods », Stat. Comput., vol. 10, p. 25-37, 2000.",
    "M. I. Jordan, Z. Ghahramani, T. S. Jaakkola et L. K. Saul, « An introduction to variational methods for graphical models », Machine Learning, vol. 37, no 2, p. 183-233, 1999.",
    "D. P. Kingma et M. Welling, « Auto-encoding variational Bayes », ICLR 2014.",
    "* S. Kullback et R. A. Leibler, « On information and sufficiency », Ann. Math. Stat., vol. 22, no 1, p. 79-86, 1951.",
    "D. Lakens, « Equivalence tests: A practical primer for t tests, correlations, and meta-analyses », Soc. Psychol. Personal. Sci., vol. 8, no 4, p. 355-362, 2017.",
    "K. Lang, « NewsWeeder: Learning to filter netnews », ICML 1995, p. 331-339.",
    "T. A. Louis, « Finding the observed information matrix when using the EM algorithm », JRSS B, vol. 44, no 2, p. 226-233, 1982.",
    "G. J. McLachlan et D. Peel, Finite Mixture Models, New York : Wiley, 2000.",
    "X.-L. Meng et D. B. Rubin, « Using EM to obtain asymptotic variance-covariance matrices: The SEM algorithm », JASA, vol. 86, no 416, p. 899-909, 1991.",
    "R. M. Neal et G. E. Hinton, « A view of the EM algorithm that justifies incremental, sparse, and other variants », in Learning in Graphical Models, M. I. Jordan, éd., Springer, 1998, p. 355-368.",
    "* S. Newcomb, « A generalized theory of the combination of observations so as to obtain the best result », Amer. J. Math., vol. 8, p. 343-366, 1886.",
    "T. Orchard et M. A. Woodbury, « A missing information principle: Theory and applications », 6th Berkeley Symp. Math. Stat. Prob., vol. 1, p. 697-715, 1972.",
    "* K. Pearson, « Contributions to the mathematical theory of evolution », Phil. Trans. R. Soc. A, vol. 185, p. 71-110, 1894.",
    "C. Peterson et J. R. Anderson, « A mean field theory learning algorithm for neural networks », Complex Systems, vol. 1, no 5, p. 995-1019, 1987.",
    "Programme alimentaire mondial (PAM), « Cameroon – Food Prices », Humanitarian Data Exchange (HDX), version du 4 octobre 2026, licence CC BY-IGO.",
    "J. Rousseau et K. Mengersen, « Asymptotic behaviour of the posterior distribution in overfitted mixture models », JRSS B, vol. 73, no 5, p. 689-710, 2011.",
    "* D. B. Rubin, « Inference and missing data », Biometrika, vol. 63, no 3, p. 581-592, 1976.",
    "* L. K. Saul, T. Jaakkola et M. I. Jordan, « Mean field theory for sigmoid belief networks », JAIR, vol. 4, p. 61-76, 1996.",
    "D. J. Schuirmann, « A comparison of the two one-sided tests procedure and the power approach for assessing the equivalence of average bioavailability », J. Pharmacokinet. Biopharm., vol. 15, no 6, p. 657-680, 1987.",
    "* G. Schwarz, « Estimating the dimension of a model », Ann. Stat., vol. 6, no 2, p. 461-464, 1978.",
    "D. Steinley, « Properties of the Hubert-Arabie adjusted Rand index », Psychol. Methods, vol. 9, no 3, p. 386-396, 2004.",
    "* M. J. Wainwright et M. I. Jordan, « Graphical models, exponential families, and variational inference », Found. Trends Mach. Learn., vol. 1, no 1-2, p. 1-305, 2008.",
    "B. Wang et D. M. Titterington, « Inadequacy of interval estimates corresponding to variational Bayesian approximations », AISTATS 2005 (cité d'après Blei et al. 2017, non consulté).",
    "C. F. J. Wu, « On the convergence properties of the EM algorithm », Ann. Stat., vol. 11, no 1, p. 95-103, 1983.",
  ];
  const choisie = opt.choix ? biblio.filter((r) => opt.choix.some((k) => r.includes(k))) : biblio;
  const moitie = opt.choix ? choisie.length : Math.ceil(choisie.length / 2);
  const pages = opt.choix ? [choisie] : [choisie.slice(0, moitie), choisie.slice(moitie)];
  pages.forEach((liste, p) => {
    const s = page({ partie: 6, section: opt.choix ? "Bibliographie" : "Bibliographie (" + (p + 1) + "/2)", titre: "Références citées dans la présentation",
      notes: {
        objectif: "Donner la bibliographie complète des références citées dans les diapositives.",
        oral: (opt.choix ? "Cette page donne les références citées sur les diapositives de l'exposé ; la liste complète est dans la bibliographie du mémoire, et les diapositives de réserve citent en plus Hofmann (1999), Lang (1995), Louis (1982), Meng et Rubin (1991) et Wang et Titterington (2005). Les références d'historique citées seulement à l'oral (Rubin 1976, Saul et al. 1996, Jaakkola et Jordan 2000, Wainwright et Jordan 2008) ont aussi été vérifiées. " : "") + "Les références marquées d'un astérisque ne figurent pas dans la bibliographie du mémoire : je les ai ajoutées pour l'historique et les définitions (Newcomb, Pearson, Day, Rubin 1976, Schwarz, Kullback et Leibler, Hubert et Arabie, Saul et al., Jaakkola et Jordan, Ghahramani et Beal, Beal, Wainwright et Jordan), et j'ai vérifié pour chacune les auteurs, l'année, le titre et la revue. Les autres sont les entrées de la bibliographie du mémoire. Deux références du mémoire sont citées d'après des sources secondaires et signalées comme non consultées : Attias (2000) et Wang et Titterington (2005).",
        questions: [["Avez-vous lu toutes ces références ?", "Celles marquées « non consulté » ne l'ont pas été (Attias 2000, Wang et Titterington 2005) et je ne leur attribue aucun résultat que je n'ai pas vérifié dans des sources secondaires. Les références ajoutées pour l'historique ont été vérifiées pour leurs données bibliographiques ; je n'en tire que leur apport principal, largement documenté."]],
      } });
    const demi = Math.ceil(liste.length / 2);
    [liste.slice(0, demi), liste.slice(demi)].forEach((col, c) => {
      const runs = [];
      col.forEach((r, i) => {
        const etoile = r.startsWith("* ");
        runs.push({ text: etoile ? r.slice(2) : r, options: { color: etoile ? C.BLEU : C.INK, breakLine: i < col.length - 1 } });
      });
      s.addText(runs, { x: M + c * 6.1, y: HAUT, w: 5.95, h: BAS - HAUT - 0.35, isTextBox: true, fontFace: B, fontSize: opt.fs || 9.5, margin: 0, valign: "top", paraSpaceAfter: 4 });
    });
    texte(s, "En bleu : références hors bibliographie du mémoire, vérifiées (auteurs, année, titre, revue). Les autres sont celles du mémoire." + (opt.choix ? " Liste complète : bibliographie du mémoire." : ""), { x: M, y: 6.4, w: W - 2 * M, h: 0.3, fontSize: 10.5, italic: true, color: C.BLEU });
  });
  };

  // ───────────── 43. Remerciements
  O.D[43] = (opt = {}) => {
    const s = page({ partie: -1, section: "Fin de la présentation", titre: "Remerciements",
      notes: {
        objectif: "Remercier le jury et ouvrir la séance de questions.",
        oral: "Je remercie les membres du jury pour leur attention et pour le temps consacré à l'évaluation de ce travail, ainsi que mes encadreurs, le Professeur Njionou Sadjang et le Professeur Takam Soh. Je suis prêt à répondre à vos questions.",
        questions: [["Pouvez-vous montrer l'outil de suivi des prix ?", "Oui : l'annexe C du mémoire en donne des captures (application de présentation du cas pratique et outil de suivi des prix) ; je peux en faire la démonstration si le jury le souhaite."]],
      } });
    rect(s, M, HAUT + 0.5, W - 2 * M, 2.4, C.FONCE);
    texte(s, "Merci de votre attention", { x: M, y: HAUT + 0.6, w: W - 2 * M, h: 1.2, fontFace: H, fontSize: 40, color: C.BLANC, align: "center", valign: "middle" });
    texte(s, "Je suis prêt à répondre à vos questions.", { x: M, y: HAUT + 1.8, w: W - 2 * M, h: 0.8, fontSize: 20, color: "BFD4F2", align: "center", valign: "middle" });
    texte(s, "KANA TIODONG Icare Brichel · Master SDIA · ENSPD, Université de Douala\nSous la co-direction du Prof. Dr. habil. P. Njionou Sadjang et du Prof. Patrice Takam Soh", { x: M, y: HAUT + 3.3, w: W - 2 * M, h: 0.9, fontSize: 15, color: C.FONCE, align: "center" });
    texte(s, "« Le VB ne bat pas systématiquement l'EM classique ; il déplace en partie le choix du nombre de groupes vers ses réglages et ses hypothèses a priori. »", { x: M + 1, y: HAUT + 4.3, w: W - 2 * M - 2, h: 0.8, fontSize: 14, italic: true, color: C.GRIS, align: "center" });
  };
};
