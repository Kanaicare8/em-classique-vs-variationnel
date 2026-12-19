// Diapositives 1 à 13 : page de garde, plan, contexte, histoire des mélanges, GMM, vraisemblance, naissance de l'EM, EM classique.
module.exports = function (O) {
  const { pres, C, H, B, W, M, HAUT, BAS, image, eq, texte, rect, points, carte, source, tableau, page, VIS, VISM, FIGM, LOGO } = O;

  // ───────────── 1. Page de garde
  O.D[1] = (opt = {}) => {
    const s = pres.addSlide();
    O.couverture("Page de garde");
    s.background = { color: C.BLANC };
    rect(s, 0, 0, W, 0.1, C.FONCE); rect(s, 0, 0.1, W, 0.035, C.CLAIR);
    image(s, LOGO("logo_udo.png"), M, 0.4, 1.05, 1.05, { align: "left", alt: "Logo de l'Université de Douala" });
    image(s, LOGO("logo_enspd.png"), M + 1.2, 0.4, 1.05, 1.05, { align: "left", alt: "Logo de l'ENSPD" });
    s.addText([
      { text: "UNIVERSITÉ DE DOUALA", options: { bold: true, breakLine: true } },
      { text: "École Nationale Supérieure Polytechnique de Douala (ENSPD)", options: { breakLine: true } },
      { text: "Master of Science, Sciences des données et Intelligence Artificielle (SDIA)", options: { color: C.GRIS } },
    ], { x: M + 2.5, y: 0.4, w: 9.5, h: 1.05, isTextBox: true, fontFace: B, fontSize: 14, color: C.INK, margin: 0, valign: "middle" });
    s.addShape(pres.shapes.LINE, { x: M, y: 1.7, w: W - 2 * M, h: 0, line: { color: C.FONCE, width: 2.25 } });
    texte(s, "Soutenance du mémoire de Master recherche", { x: M, y: 1.95, w: W - 2 * M, h: 0.35, fontSize: 15, color: C.CLAIR });
    texte(s, "Comparaison entre l'algorithme EM classique\net l'EM variationnel", { x: M, y: 2.4, w: W - 2 * M, h: 1.6, fontFace: H, fontSize: 38, color: C.FONCE });
    texte(s, "(avantages, inconvénients et applications)", { x: M, y: 4.05, w: W - 2 * M, h: 0.5, fontSize: 22, italic: true, color: C.GRIS });
    rect(s, 0, 5.0, W, 2.5, C.PALE);
    texte(s, "Présenté par", { x: M, y: 5.3, w: 5, h: 0.3, fontSize: 13, color: C.GRIS });
    texte(s, "KANA TIODONG Icare Brichel", { x: M, y: 5.6, w: 5.8, h: 0.45, fontFace: H, fontSize: 23, color: C.FONCE });
    texte(s, "Année académique 2025-2026", { x: M, y: 6.5, w: 5.5, h: 0.35, fontSize: 14, color: C.GRIS });
    texte(s, "Sous la co-direction de", { x: 6.9, y: 5.3, w: 5.7, h: 0.3, fontSize: 13, color: C.GRIS });
    s.addText([
      { text: "Prof. Dr. habil. P. Njionou Sadjang", options: { bold: true, color: C.FONCE, breakLine: true } },
      { text: "Professeur associé, ENSPD", options: { color: C.GRIS, breakLine: true } },
      { text: "Prof. Patrice Takam Soh", options: { bold: true, color: C.FONCE, breakLine: true } },
      { text: "Professeur associé, Université de Yaoundé 1", options: { color: C.GRIS } },
    ], { x: 6.9, y: 5.62, w: 5.8, h: 1.4, isTextBox: true, fontFace: B, fontSize: 15, margin: 0, valign: "top" });
    s.addNotes(O.notes({
      objectif: "Ouvrir la soutenance : saluer le jury, me présenter, annoncer le titre exact du mémoire et les encadreurs.",
      oral: "Monsieur le Président du jury, Mesdames et Messieurs les membres du jury, bonjour. Je suis KANA TIODONG Icare Brichel, étudiant en Master SDIA à l'ENSPD. J'ai l'honneur de vous présenter mon mémoire intitulé « Comparaison entre l'algorithme EM classique et l'EM variationnel : avantages, inconvénients et applications », réalisé sous la co-direction du Professeur Njionou Sadjang et du Professeur Takam Soh. Ma présentation part des origines des modèles de mélange, explique les deux algorithmes et leurs équations, puis présente ma comparaison expérimentale et ce qu'elle permet réellement de conclure.",
      simple: "EM et EM variationnel sont deux façons d'ajuster un modèle qui suppose que les données viennent de plusieurs groupes cachés. Le mémoire compare honnêtement ce que chacune apporte et ce qu'elle coûte.",
      questions: [
        ["Pourquoi ce sujet ?", "Parce que l'EM variationnel est souvent présenté comme une amélioration « automatique » de l'EM (il choisirait seul le nombre de groupes). Je voulais vérifier cette affirmation par un protocole équitable, sur des données simulées et sur un problème réel du Cameroun."],
        ["Le titre dit « applications » : lesquelles ?", "Le cas pratique sur les prix alimentaires du PAM au Cameroun (repérage de régimes de tension) et une comparaison pLSA contre LDA sur un corpus de texte (20 Newsgroups)."],
      ],
    }));
  };

  // ───────────── 2. Plan
  O.D[2] = (opt = {}) => {
    const s = page({ partie: -1, section: "Plan de la présentation", titre: "Une progression en sept parties",
      notes: {
        objectif: "Donner au jury la carte de la présentation : d'abord les fondements (histoire, EM, inférence variationnelle), puis la comparaison théorique, puis mon travail et ses résultats.",
        oral: "Je commence par le contexte et l'histoire des modèles de mélange, puis j'explique l'EM classique et ses limites. Je présente ensuite l'inférence variationnelle et l'EM variationnel, en distinguant les équations générales et celles du modèle que j'ai implémenté. Je compare les deux méthodes en théorie, puis je présente ma problématique, mon protocole, mes résultats et leur discussion. Les diapositives marquées « Réserve » sont des compléments que j'ouvrirai seulement si vous le souhaitez.",
        simple: "On construit d'abord les outils (parties 1 à 4), puis on les utilise pour répondre à une question précise (parties 5 à 7).",
        questions: [["Pourquoi tant de théorie avant les résultats ?", "Parce que mes résultats ne se comprennent qu'avec les mécanismes : par exemple, l'élagage du VB vient de la fonction digamma dans E[log πk], et la sous-couverture des intervalles vient de l'hypothèse du champ moyen. Sans ces bases, les chiffres ne seraient pas interprétables."]],
      } });
    const items = [
      ["1", "Contexte et origines", "groupes cachés, histoire des mélanges, GMM, naissance de l'EM", "3 à 7"],
      ["2", "L'EM classique", "fonction Q, responsabilités, étape M, convergence, limites, BIC", "8 à 13"],
      ["3", "Inférence variationnelle et EM variationnel", "histoire, KL, ELBO, champ moyen, priors, élagage", "14 à 22"],
      ["4", "Comparaison théorique", "formules côte à côte, tableau comparatif", "23 et 24"],
      ["5", "Mon travail de recherche", "problématique, hypothèses, protocole, données, métriques", "25 à 29"],
      ["6", "Résultats", "référence, hyperparamètres, S1 à S10, Iris, prix, incertitude, coût, texte", "30 à 37"],
      ["7", "Discussion et conclusion", "bilan des 63 décisions, limites, conclusion, perspectives", "38 à 40"],
    ];
    items.forEach((it, i) => {
      const y = HAUT + 0.08 + i * 0.73;
      rect(s, M, y, 0.6, 0.6, i < 4 ? C.BLEU : C.FONCE);
      texte(s, it[0], { x: M, y, w: 0.6, h: 0.6, fontFace: H, fontSize: 22, color: C.BLANC, align: "center", valign: "middle" });
      texte(s, it[1], { x: M + 0.8, y, w: 5.2, h: 0.6, fontFace: H, fontSize: 18, color: C.FONCE, valign: "middle" });
      texte(s, it[2], { x: M + 6.0, y, w: 5.0, h: 0.6, fontSize: 14, color: C.INK, valign: "middle" });
      texte(s, "diapos " + it[3], { x: W - M - 1.4, y, w: 1.4, h: 0.6, fontSize: 12, color: C.GRIS, align: "right", valign: "middle" });
    });
  };

  // ───────────── 3. Contexte
  O.D[3] = (opt = {}) => {
    const s = page({ partie: 0, section: "Partie 1 · Contexte général", titre: "Des groupes cachés dans les données",
      notes: {
        objectif: "Montrer le problème concret : beaucoup de données sont faites de sous-populations que l'on n'observe pas directement. D'où deux questions pratiques : combien de groupes, et avec quelle confiance ?",
        oral: "Beaucoup de données ne disent pas directement ce que l'on cherche à y lire. Un relevé de prix ne dit pas si le marché est en tension. Un document ne dit pas de quel thème il parle. Une mesure de fleur ne dit pas l'espèce. Les modèles de mélange formalisent ces structures cachées. Leur estimation pose deux questions pratiques : combien de groupes retenir, et avec quelle confiance ? Deux algorithmes répondent différemment : l'EM classique, qui donne un point, et l'EM variationnel, qui donne une loi approchée. Sur la figure, les 300 points du jeu de référence de mon mémoire viennent de trois groupes gaussiens ; l'algorithme ne voit que les points, sans les couleurs.",
        simple: "Imaginez un sac de billes mélangées sans étiquette : on voit les billes, pas leur boîte d'origine. Le modèle de mélange essaie de retrouver les boîtes, leur nombre et leur taille.",
        questions: [
          ["Quelle différence avec le clustering classique (k-means) ?", "k-means affecte chaque point à un seul groupe. Le mélange gaussien donne une probabilité d'appartenance (affectation souple) et un modèle de densité. Le mémoire rappelle que k-means est un cas limite de l'EM quand les covariances valent σ²I avec σ² qui tend vers 0 (section 1.4)."],
          ["Pourquoi la confiance est-elle importante ?", "Pour une alerte sur les prix, une probabilité d'alerte de 0,55 avec un intervalle [0,2 ; 0,9] n'a pas la même valeur qu'avec [0,5 ; 0,6]. Il faut donc mesurer si l'incertitude fournie est fiable : c'est l'objet de l'hypothèse RH3."],
        ],
        renvoi: "Introduction (contexte) ; figure 3.2 (jeu de référence, N = 300).",
      } });
    const ex = [
      ["Prix des marchés", "Le relevé ne dit pas si le marché est en « régime de tension »."],
      ["Documents", "Le texte ne dit pas de quels thèmes il parle."],
      ["Mesures biologiques", "La mesure ne dit pas l'espèce (Iris, Fisher 1936)."],
    ];
    ex.forEach((e, i) => carte(s, M, HAUT + 0.1 + i * 1.12, 5.6, 1.0, e[0], [e[1]], { puces: false, fs: 13.5 }));
    rect(s, M, HAUT + 3.55, 5.6, 1.6, C.FONCE);
    texte(s, "Deux questions pratiques", { x: M + 0.2, y: HAUT + 3.62, w: 5.2, h: 0.4, fontFace: H, fontSize: 16, color: C.BLANC });
    points(s, [["Combien", " de groupes K retenir ?"], ["Avec quelle confiance", " sur les paramètres et les affectations ?"]], M + 0.2, HAUT + 4.05, 5.2, 1.0, 15, { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" });
    image(s, FIGM("fig03"), M + 5.9, HAUT, W - 2 * M - 5.9, BAS - HAUT - 0.45);
    texte(s, "Jeu de référence du mémoire : 3 groupes gaussiens, 100 points chacun (N = 300).", { x: M + 5.9, y: BAS - 0.4, w: W - 2 * M - 5.9, h: 0.35, fontSize: 11.5, color: C.GRIS, align: "center" });
    source(s, "Source : mémoire, introduction et figure 3.2.");
  };

  // ───────────── 4. Histoire des modèles de mélange
  O.D[4] = (opt = {}) => {
    const s = page({ partie: 0, section: "Partie 1 · Historique des modèles de mélange", titre: "Des fondements statistiques aux algorithmes d'estimation",
      notes: {
        objectif: "Situer historiquement les modèles de mélange et séparer deux familles de contributions : ceux qui ont posé l'idée statistique du mélange, et ceux qui ont donné les algorithmes d'estimation utilisés aujourd'hui.",
        oral: "L'idée de mélange est ancienne. En 1886, Simon Newcomb modélise des erreurs d'observation par un mélange de lois normales pour traiter les observations discordantes. En 1894, Karl Pearson ajuste un mélange de deux lois normales à des mesures de crabes de Naples, par la méthode des moments, pour savoir s'il y a deux sous-populations. Ces travaux posent l'idée, pas l'algorithme moderne. Côté estimation, Hartley en 1958 traite le maximum de vraisemblance avec des données incomplètes, Day en 1969 estime par maximum de vraisemblance les composantes d'un mélange de lois normales, et Dempster, Laird et Rubin en 1977 donnent la forme générale de l'EM. Les ouvrages de McLachlan et Peel (2000) et de Bishop (2006) en sont les références modernes ; mon implémentation suit Bishop, section 10.2. Je signale que Newcomb, Pearson et Day ne sont pas dans la bibliographie du mémoire : je les ai ajoutés pour l'historique, après vérification de leurs références.",
        simple: "D'abord, des statisticiens ont eu l'idée : « ces données ressemblent à deux cloches superposées ». Ensuite, d'autres ont trouvé une méthode de calcul fiable pour retrouver les deux cloches : c'est l'EM.",
        questions: [
          ["Qui a inventé les modèles de mélange ?", "On ne peut pas désigner un inventeur unique. Newcomb (1886) et Pearson (1894) sont les premiers usages couramment cités ; McLachlan et Peel (2000) présentent cet historique. Pearson est le plus souvent cité comme première analyse d'un mélange de deux normales."],
          ["Pourquoi Pearson n'a-t-il pas utilisé le maximum de vraisemblance ?", "La méthode des moments était la méthode de son époque ; le maximum de vraisemblance a été développé ensuite par Fisher (années 1920). Pour un mélange, Pearson devait résoudre une équation polynomiale de degré élevé, sans ordinateur."],
          ["Pourquoi Fisher 1936 apparaît-il ici ?", "Ce n'est pas un travail sur les mélanges : c'est l'origine du jeu Iris, que j'utilise comme jeu réel de validation."],
        ],
        renvoi: "Chapitre 2 (travaux antérieurs) ; bibliographie [22] Hartley, [4] Dempster et al., [30] McLachlan et Peel, [6] Bishop. Hors bibliographie du mémoire : Newcomb 1886, Pearson 1894, Day 1969.",
      } });
    const ev = [
      [1886, "Newcomb", "mélange de normales pour les observations discordantes", 0, true],
      [1894, "Pearson", "mélange de deux normales (crabes de Naples), méthode des moments", 0, true],
      [1936, "Fisher", "jeu Iris (repris ici comme jeu réel)", 0, false],
      [1958, "Hartley", "maximum de vraisemblance, données incomplètes", 1, false],
      [1969, "Day", "maximum de vraisemblance d'un mélange de normales", 1, true],
      [1977, "Dempster, Laird, Rubin", "forme générale de l'algorithme EM", 1, false],
      [2000, "McLachlan et Peel", "Finite Mixture Models (ouvrage de référence)", 1, false],
      [2006, "Bishop", "PRML : GMM bayésien et VB (section 10.2), base de mon code", 1, false],
    ];
    const y0 = 3.9, x0 = M + 0.2, x1 = W - M - 0.2;
    s.addShape(pres.shapes.LINE, { x: x0, y: y0, w: x1 - x0, h: 0, line: { color: C.FONCE, width: 3, endArrowType: "triangle" } });
    const pas = (x1 - x0 - 0.4) / (ev.length - 1);
    ev.forEach((e, i) => {
      const x = x0 + i * pas, haut = e[3] === 0;
      const c = haut ? C.AMBRE : C.BLEU;
      s.addShape(pres.shapes.OVAL, { x: x - 0.1, y: y0 - 0.1, w: 0.2, h: 0.2, fill: { color: c }, line: { color: C.BLANC, width: 1.5 } });
      texte(s, String(e[0]), { x: x - 0.6, y: y0 + (i % 2 ? 0.15 : -0.45), w: 1.2, h: 0.3, fontFace: H, fontSize: 14, color: c, align: "center" });
      const yb = i % 2 ? y0 + 0.55 : y0 - 2.1;
      rect(s, x - 0.72, yb, 1.44, 1.5, C.PALE, { bord: c });
      texte(s, e[1] + (e[4] ? " *" : ""), { x: x - 0.68, y: yb + 0.05, w: 1.36, h: 0.45, fontFace: H, fontSize: 11.5, color: C.FONCE, align: "center", valign: "middle" });
      texte(s, e[2], { x: x - 0.68, y: yb + 0.5, w: 1.36, h: 0.95, fontSize: 10, color: C.INK, align: "center" });
    });
    rect(s, M, HAUT + 0.02, 0.25, 0.25, C.AMBRE); texte(s, "Fondements statistiques (idée du mélange, données)", { x: M + 0.35, y: HAUT, w: 6, h: 0.3, fontSize: 12.5 });
    rect(s, M + 6.4, HAUT + 0.02, 0.25, 0.25, C.BLEU); texte(s, "Algorithmes d'estimation et références modernes", { x: M + 6.75, y: HAUT, w: 5.5, h: 0.3, fontSize: 12.5 });
    texte(s, "* Référence hors bibliographie du mémoire, vérifiée : Newcomb, Amer. J. Math. 8 (1886) 343-366 ; Pearson, Phil. Trans. R. Soc. A 185 (1894) 71-110 ; Day, Biometrika 56 (1969) 463-474.", { x: M, y: 6.33, w: W - 2 * M, h: 0.35, fontSize: 10.5, color: C.GRIS });
  };

  // ───────────── 5. Le modèle de mélange gaussien
  O.D[5] = (opt = {}) => {
    const s = page({ partie: 0, section: "Partie 1 · Fondements du mélange gaussien (GMM)", titre: "Une population faite de K groupes gaussiens",
      notes: {
        objectif: "Définir précisément le mélange gaussien : la densité (éq. 1.9), le modèle génératif avec la variable latente z, et le rôle de chaque paramètre.",
        oral: "Le mélange de K gaussiennes est le modèle central du mémoire. On peut le lire de deux façons. Comme une densité : p(x | θ) est une somme pondérée de K densités gaussiennes. Comme un mécanisme de génération : pour chaque observation, on tire d'abord un groupe z_i selon les poids π, puis on tire x_i dans la gaussienne de ce groupe. La variable z_i est cachée : c'est elle qui rend l'estimation difficile. Les paramètres sont θ = {π_k, μ_k, Σ_k}. La figure, en une dimension, montre trois composantes pondérées dont la somme donne la courbe noire ; ses paramètres sont choisis pour l'illustration, ce n'est pas un résultat.",
        formules: [
          "Éq. 1.9 : p(x | θ) = Σ_k π_k N(x | μ_k, Σ_k). La somme va de k = 1 à K.",
          "K : nombre de composantes (groupes). π_k : poids (proportion) du groupe k, π_k ≥ 0 et Σ π_k = 1.",
          "μ_k : moyenne (centre) du groupe k, vecteur de dimension D. Σ_k : matrice de covariance D × D (forme et orientation du nuage).",
          "N(x | μ, Σ) : densité gaussienne multivariée (éq. 1.8) ; |Σ| est le déterminant ; (x − μ)ᵀ Σ⁻¹ (x − μ) est la distance de Mahalanobis au carré.",
          "z_i ∈ {1, …, K} : variable latente (groupe d'origine de x_i), loi catégorielle de paramètres π.",
          "Appartenance probabiliste : après estimation, chaque x_i reçoit une probabilité d'appartenir à chaque groupe (la responsabilité r_ik, diapositive 9).",
        ],
        simple: "Chaque groupe est une « cloche » : μ dit où elle est, Σ dit sa largeur et sa forme, π dit quelle part de la population elle représente. La population totale est la somme des cloches.",
        questions: [
          ["Pourquoi des gaussiennes ?", "Elles sont simples, entièrement décrites par μ et Σ, et un mélange de gaussiennes avec K assez grand peut approcher une large classe de densités continues (mémoire, section 1.4). Pour des queues épaisses, j'ai testé la robustesse avec des composantes de Student (scénario S4)."],
          ["Le modèle est-il identifiable ?", "Seulement à une permutation des étiquettes près (on peut renuméroter les groupes sans changer la densité). C'est le « label switching » ; c'est pourquoi j'apparie les composantes estimées aux vraies par l'algorithme hongrois pour la couverture."],
          ["Combien de paramètres libres ?", "En covariance pleine : (K − 1) poids + K·D moyennes + K·D(D+1)/2 covariances. En dimension 2, cela fait 6K − 1."],
        ],
        renvoi: "Section 1.4, éq. 1.8 et 1.9.",
      } });
    eq(s, "gmm", M, HAUT + 0.05, { echelle: 0.62, w: 7.3 });
    texte(s, "(1.9)", { x: M + 6.9, y: HAUT + 0.12, w: 0.6, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });
    eq(s, "gen", M, HAUT + 0.95, { echelle: 0.5, w: 7.3 });
    eq(s, "normale", M, HAUT + 1.5, { echelle: 0.45, w: 7.3 });
    texte(s, "(1.8)", { x: M + 6.9, y: HAUT + 1.55, w: 0.6, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });
    tableau(s, ["Symbole", "Rôle", "Nature"], [
      ["π_k", "poids (part du groupe k)", "paramètre"],
      ["μ_k", "moyenne (centre)", "paramètre"],
      ["Σ_k", "covariance (forme, orientation)", "paramètre"],
      ["z_i", "groupe d'origine de x_i", "variable latente (cachée)"],
      ["K", "nombre de composantes", "choix du modèle"],
    ], M, HAUT + 2.3, 7.3, { fs: 12, colW: [1.1, 3.6, 2.6] });
    image(s, VIS("melange"), M + 7.55, HAUT + 0.1, W - 2 * M - 7.55, 3.6);
    texte(s, "Illustration (paramètres choisis, aucun résultat) : trois composantes pondérées (tirets) et le mélange (trait plein).", { x: M + 7.55, y: HAUT + 3.75, w: W - 2 * M - 7.55, h: 0.6, fontSize: 11, color: C.GRIS, align: "center" });
    rect(s, M + 7.55, HAUT + 4.4, W - 2 * M - 7.55, 0.8, C.PALE);
    texte(s, "Appartenance probabiliste : un point entre deux cloches appartient « un peu » à chacune.", { x: M + 7.7, y: HAUT + 4.45, w: W - 2 * M - 7.85, h: 0.7, fontSize: 13, color: C.FONCE, valign: "middle" });
    source(s, "Source : mémoire, section 1.4 ; Bishop (2006), chapitre 9.");
  };

  // ───────────── 6. Pourquoi la vraisemblance est difficile
  O.D[6] = (opt = {}) => {
    const s = page({ partie: 0, section: "Partie 1 · Le problème des données incomplètes", titre: "Le « log d'une somme » : pourquoi le maximum de vraisemblance direct est difficile",
      notes: {
        objectif: "Expliquer pourquoi on ne peut pas maximiser directement la vraisemblance d'un mélange, ce qui motive l'algorithme EM.",
        oral: "Si l'on observait les groupes z_i, la log-vraisemblance complète serait une somme de logarithmes simples : chaque groupe s'estimerait séparément, avec des formules fermées, comme une moyenne et une covariance empiriques. Mais z est caché. La log-vraisemblance observée contient alors le logarithme d'une somme sur les K groupes. Ce logarithme ne se sépare pas : les paramètres de tous les groupes sont couplés et l'équation « dérivée nulle » n'a pas de solution fermée. De plus, la fonction a plusieurs maxima locaux et elle est même non bornée : si une composante se centre sur un point et que sa variance tend vers zéro, la vraisemblance tend vers l'infini. L'EM contourne la difficulté en remplaçant z inconnu par son espérance, à paramètres fixés.",
        formules: [
          "Éq. 1.3 : ℓ_c(θ) = log p(X, Z | θ) = Σ_i log p(x_i, z_i | θ) : log-vraisemblance complète (si Z était observé).",
          "Éq. 1.4 : ℓ(θ) = log p(X | θ) = Σ_i log Σ_k p(x_i, z_i = k | θ) : log-vraisemblance observée (incomplète), le log porte sur une somme.",
          "θ̂ = argmax_θ ℓ(θ) : estimateur du maximum de vraisemblance (EMV).",
          "X = {x_1, …, x_N} : observations ; Z = {z_1, …, z_N} : variables latentes ; θ : paramètres.",
        ],
        simple: "Quand on connaît l'étiquette de chaque bille, calculer la moyenne de chaque boîte est facile. Sans étiquette, chaque bille « hésite » entre plusieurs boîtes, et tout se mélange dans le calcul.",
        questions: [
          ["Pourquoi ne pas utiliser une descente de gradient directe ?", "C'est possible, mais il faut gérer les contraintes (π dans le simplexe, Σ définie positive) et choisir un pas. L'EM respecte les contraintes par construction, n'a pas de pas à régler et garantit que la vraisemblance ne diminue jamais."],
          ["Que veut dire « vraisemblance non bornée » ?", "Avec des covariances libres, une composante centrée sur un seul point avec une variance qui tend vers 0 fait tendre la densité en ce point vers l'infini. Le maximum global n'existe donc pas ; on cherche un maximum local raisonnable, et l'implémentation ajoute εI aux covariances (régularisation calibrée)."],
        ],
        renvoi: "Section 1.3, éq. 1.3 et 1.4 ; section 1.7.2 (limite du théorème pour le GMM).",
      } });
    carte(s, M, HAUT + 0.05, 5.95, 2.4, "Si Z était observé : vraisemblance complète", null, { couleur: C.VERT });
    eq(s, "lc", M + 0.15, HAUT + 0.6, { echelle: 0.5, w: 5.65 });
    points(s, [["Séparable : ", "chaque groupe s'estime à part."], ["Formules fermées : ", "proportion, moyenne et covariance empiriques."]], M + 0.15, HAUT + 1.3, 5.65, 1.1, 13.5);
    carte(s, M + 6.25, HAUT + 0.05, W - 2 * M - 6.25, 2.4, "Z est caché : vraisemblance observée", null, { couleur: C.ROUGE });
    eq(s, "l", M + 6.4, HAUT + 0.65, { echelle: 0.5, w: W - 2 * M - 6.55 });
    points(s, [["Log d'une somme : ", "les K groupes sont couplés, pas de solution fermée."], ["Maxima locaux multiples ; ", "vraisemblance non bornée (Σ_k → 0)."]], M + 6.4, HAUT + 1.3, W - 2 * M - 6.55, 1.1, 13.5);
    rect(s, M, HAUT + 2.7, W - 2 * M, 0.75, C.PALE);
    eq(s, "mle", M + 0.25, HAUT + 2.82, { echelle: 0.6 });
    texte(s, "Objectif : l'estimateur du maximum de vraisemblance, sans pouvoir l'écrire en forme fermée.", { x: M + 3.5, y: HAUT + 2.75, w: W - 2 * M - 3.7, h: 0.65, fontSize: 14, color: C.FONCE, valign: "middle" });
    rect(s, M, HAUT + 3.7, W - 2 * M, 1.45, C.FONCE);
    texte(s, "Idée de l'EM", { x: M + 0.25, y: HAUT + 3.78, w: 4, h: 0.4, fontFace: H, fontSize: 17, color: C.BLANC });
    points(s, [["Étape E : ", "à paramètres fixés, remplacer Z inconnu par sa loi a posteriori (des probabilités d'appartenance)."], ["Étape M : ", "maximiser la vraisemblance complète « en moyenne » : on retrouve des formules fermées pondérées."]], M + 0.25, HAUT + 4.2, W - 2 * M - 0.5, 0.95, 14.5, { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" });
    source(s, "Source : mémoire, section 1.3, éq. 1.3 et 1.4.");
  };

  // ───────────── 7. Naissance de l'EM
  O.D[7] = (opt = {}) => {
    const s = page({ partie: 0, section: "Partie 1 · Historique de l'algorithme EM", titre: "1977 : Dempster, Laird et Rubin unifient des méthodes antérieures",
      notes: {
        objectif: "Présenter la naissance de l'EM sans la confondre avec l'origine des mélanges : l'article de 1977 donne une forme générale à des méthodes particulières déjà connues.",
        oral: "Avant 1977, plusieurs méthodes de type EM existaient pour des cas particuliers : Hartley en 1958 pour des données incomplètes, Baum et ses coauteurs en 1970 pour les chaînes de Markov cachées (c'est l'algorithme de Baum-Welch), Orchard et Woodbury en 1972 avec le principe de l'information manquante. En 1976, Rubin publie dans Biometrika le cadre des données manquantes, dont la notion de données manquantes au hasard. En 1977, Arthur Dempster, Nan Laird et Donald Rubin publient dans le Journal of the Royal Statistical Society, série B, l'article « Maximum likelihood from incomplete data via the EM algorithm ». Leur apport est triple : une formulation générale en deux étapes, E et M, valable pour toute famille de modèles à données incomplètes ; le nom de l'algorithme ; et la propriété de croissance de la vraisemblance. En 1983, Wu renforce l'étude de la convergence. L'article est signé par trois auteurs et ne précise pas la part de chacun ; je ne leur attribue donc pas de contributions séparées.",
        formules: ["Aucune formule ici : la forme générale E/M est détaillée aux diapositives 9 et 10."],
        simple: "Plusieurs chercheurs avaient trouvé la même astuce pour des problèmes différents. En 1977, trois statisticiens ont montré que c'était une seule et même méthode, lui ont donné un nom et ont prouvé qu'elle améliore toujours l'ajustement.",
        questions: [
          ["Quelle est la contribution de chacun des trois auteurs ?", "L'article ne la précise pas et je n'ai pas de source fiable pour la répartir ; je présente donc leur contribution commune : la formulation générale, le nom et la propriété de croissance. Rubin avait publié en 1976 le cadre des données manquantes, ce qui éclaire l'intérêt du groupe pour ce problème."],
          ["La démonstration de convergence de 1977 était-elle complète ?", "Le théorème de convergence vers un point stationnaire est précisé par Wu (1983), sous des conditions de régularité (continuité, ensemble de niveau compact). Le mémoire note que le GMM à covariances libres ne vérifie pas ces conditions, la vraisemblance étant non bornée."],
          ["L'EM n'est-il qu'un algorithme pour les mélanges ?", "Non : il s'applique à tout modèle à données incomplètes (données manquantes, chaînes de Markov cachées, analyse factorielle…). Le mélange en est l'exemple le plus connu."],
        ],
        renvoi: "Chapitre 2, section 2.1 ; bibliographie [22] Hartley 1958, [23] Baum et al. 1970, [24] Orchard et Woodbury 1972, [4] Dempster et al. 1977, [13] Wu 1983. Hors bibliographie du mémoire : Rubin 1976.",
      } });
    const ev = [
      ["1958", "Hartley", "Maximum likelihood estimation from incomplete data", "Biometrics 14(2), 174-194"],
      ["1970", "Baum, Petrie, Soules, Weiss", "chaînes de Markov cachées (Baum-Welch)", "Ann. Math. Stat. 41(1), 164-171"],
      ["1972", "Orchard et Woodbury", "principe de l'information manquante", "6th Berkeley Symp., 697-715"],
      ["1976", "Rubin *", "Inference and missing data", "Biometrika 63(3), 581-592"],
      ["1977", "Dempster, Laird, Rubin", "Maximum likelihood from incomplete data via the EM algorithm", "JRSS-B 39(1), 1-38"],
      ["1983", "Wu", "On the convergence properties of the EM algorithm", "Ann. Stat. 11(1), 95-103"],
    ];
    ev.forEach((e, i) => {
      const y = HAUT + 0.05 + i * 0.66, fort = e[0] === "1977";
      rect(s, M, y, 0.95, 0.56, fort ? C.AMBRE : C.BLEU);
      texte(s, e[0], { x: M, y, w: 0.95, h: 0.56, fontFace: H, fontSize: 16, color: C.BLANC, align: "center", valign: "middle" });
      rect(s, M + 1.0, y, 7.0, 0.56, fort ? "FCEFD6" : C.PALE);
      s.addText([
        { text: e[1] + " : ", options: { bold: true, color: C.FONCE } },
        { text: e[2], options: { italic: true, color: C.INK, breakLine: true } },
        { text: e[3], options: { color: C.GRIS, fontSize: 10.5 } },
      ], { x: M + 1.1, y, w: 6.85, h: 0.56, isTextBox: true, fontFace: B, fontSize: 12.5, margin: 0, valign: "middle" });
    });
    carte(s, M + 8.25, HAUT + 0.05, W - 2 * M - 8.25, 3.0, "Apport de l'article de 1977", [
      ["Forme générale : ", "deux étapes E et M pour tout modèle à données incomplètes."],
      ["Unification : ", "les méthodes antérieures en sont des cas particuliers."],
      ["Propriété : ", "la vraisemblance ne décroît jamais."],
      ["Nom : ", "« EM algorithm »."],
    ], { fs: 12.5, couleur: C.AMBRE });
    carte(s, M + 8.25, HAUT + 3.25, W - 2 * M - 8.25, 1.75, "À ne pas confondre", [
      "Les mélanges (Newcomb 1886, Pearson 1894) précèdent l'EM de près d'un siècle : l'EM est une méthode d'estimation, pas l'origine du modèle.",
    ], { fs: 12, puces: false });
    texte(s, "* Hors bibliographie du mémoire, référence vérifiée.", { x: M, y: 6.35, w: 8, h: 0.3, fontSize: 10.5, color: C.GRIS });
  };

  // ───────────── 8. Définitions de l'EM
  O.D[8] = (opt = {}) => {
    const s = page({ partie: 1, section: "Partie 2 · Présentation de l'EM classique", titre: "Définitions : vraisemblance, variables latentes et borne de Jensen",
      notes: {
        objectif: "Poser le vocabulaire (observé, latent, paramètre, vraisemblance, log-vraisemblance, maximum de vraisemblance) et montrer d'où vient la borne inférieure que l'EM maximise.",
        oral: "L'EM, Espérance-Maximisation, estime les paramètres θ d'un modèle quand certaines variables Z ne sont pas observées. La vraisemblance L(θ) = p(X | θ) mesure à quel point θ explique les données ; on travaille avec son logarithme ℓ(θ), plus stable numériquement et qui transforme les produits en sommes. L'inégalité de Jensen, appliquée au logarithme, qui est concave, donne pour toute loi q(Z) une borne inférieure de ℓ(θ) : c'est l'ELBO(q, θ), éq. 1.6. L'EM maximise cette borne alternativement en q (étape E) et en θ (étape M). Cette même borne réapparaîtra dans l'EM variationnel : c'est le lien entre les deux algorithmes.",
        formules: [
          "Éq. 1.5 (Jensen) : f(E[X]) ≥ E[f(X)] pour f concave ; égalité si X est presque sûrement constante (f strictement concave).",
          "Éq. 1.6 : ℓ(θ) ≥ E_q[log p(X, Z | θ)] − E_q[log q(Z)] = ELBO(q, θ), pour toute loi q(Z).",
          "E_q[·] : espérance sous la loi q. − E_q[log q(Z)] est l'entropie de q.",
          "L'égalité a lieu quand q(Z) = p(Z | X, θ) : c'est exactement ce que fait l'étape E.",
        ],
        simple: "On ne sait pas monter directement au sommet de la montagne (la vraisemblance). On construit donc un « plancher » qui touche la montagne au point où l'on est ; on monte sur le plancher, puis on reconstruit un plancher plus haut, et ainsi de suite.",
        questions: [
          ["Pourquoi le logarithme ?", "Parce que la vraisemblance d'observations indépendantes est un produit de N densités, qui devient très petit (risque de dépassement de capacité vers 0). Le log transforme le produit en somme et ne change pas l'argument du maximum, car il est croissant."],
          ["Démontrez la borne 1.5.", "log p(X | θ) = log Σ_Z q(Z) [p(X, Z | θ) / q(Z)] ≥ Σ_Z q(Z) log [p(X, Z | θ) / q(Z)] par Jensen (log concave). Le membre de droite est l'ELBO(q, θ)."],
          ["Quand la borne est-elle serrée ?", "Quand q(Z) = p(Z | X, θ) ; l'écart est exactement KL[q(Z) || p(Z | X, θ)] (diapositive 17)."],
        ],
        renvoi: "Sections 1.2 et 1.3, éq. 1.5 (théorème 1.1 de Jensen) et 1.6.",
      } });
    tableau(s, ["Notion", "Notation", "Sens"], [
      ["Variables observées", "X = {x_1, …, x_N}", "les données mesurées"],
      ["Variables latentes", "Z = {z_1, …, z_N}", "les groupes, non observés"],
      ["Paramètres", "θ = {π_k, μ_k, Σ_k}", "ce que l'on estime"],
      ["Vraisemblance", "L(θ) = p(X | θ)", "plausibilité des données sous θ"],
      ["Log-vraisemblance", "ℓ(θ) = log p(X | θ)", "même maximum, sommes au lieu de produits"],
      ["Maximum de vraisemblance", "θ̂ = argmax ℓ(θ)", "l'estimateur visé par l'EM"],
    ], M, HAUT + 0.05, 6.4, { fs: 12.5, colW: [2.0, 2.2, 2.2] });
    carte(s, M + 6.7, HAUT + 0.05, W - 2 * M - 6.7, 1.3, "Inégalité de Jensen (1.5)", null);
    eq(s, "jensen", M + 6.85, HAUT + 0.6, { echelle: 0.55, w: W - 2 * M - 7.0 });
    carte(s, M + 6.7, HAUT + 1.55, W - 2 * M - 6.7, 1.6, "Borne inférieure de la log-vraisemblance (1.6)", null);
    eq(s, "borne", M + 6.85, HAUT + 2.15, { echelle: 0.5, w: W - 2 * M - 7.0 });
    rect(s, M + 6.7, HAUT + 3.35, W - 2 * M - 6.7, 1.8, C.FONCE);
    points(s, [["Étape E : ", "maximiser la borne en q, ce qui donne q(Z) = p(Z | X, θ^t) et la rend égale à ℓ(θ^t)."], ["Étape M : ", "maximiser la borne en θ, q fixé."], ["La même borne ", "sert à l'EM variationnel (diapositive 17)."]], M + 6.85, HAUT + 3.45, W - 2 * M - 7.0, 1.65, 13.5, { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" });
    source(s, "Source : mémoire, sections 1.2-1.3 ; Dempster, Laird et Rubin (1977) ; Neal et Hinton (1998).");
  };

  // ───────────── 9. Étape E
  O.D[9] = (opt = {}) => {
    const s = page({ partie: 1, section: "Partie 2 · Fondements mathématiques de l'EM classique", titre: "Étape E : la fonction Q et les responsabilités",
      notes: {
        objectif: "Expliquer l'étape E : ce qu'est la fonction Q, pourquoi on calcule une espérance, et comment se calculent les responsabilités dans un GMM.",
        oral: "À l'itération t, on fixe les paramètres courants θ^t. Comme Z est inconnu, on remplace la log-vraisemblance complète par son espérance sous la loi des Z sachant les données et θ^t : c'est la fonction Q(θ | θ^t). Pour un mélange gaussien, cette loi se résume aux responsabilités r_ik, la probabilité que le point i vienne du groupe k. La formule est simplement la règle de Bayes : poids du groupe fois densité du point dans ce groupe, divisé par la même quantité sommée sur tous les groupes. Les responsabilités sont positives et somment à 1 pour chaque point : ce sont des affectations souples. En pratique, on les calcule en log avec l'astuce du log-sum-exp, pour éviter que des densités très petites soient arrondies à zéro.",
        formules: [
          "Q(θ | θ^t) = E_{p(Z|X,θ^t)}[log p(X, Z | θ)] = Σ_i Σ_k r_ik [log π_k + log N(x_i | μ_k, Σ_k)].",
          "θ^t : paramètres à l'itération t (fixés pendant l'étape E). θ : variable que l'étape M optimisera.",
          "Éq. 1.13 : r_ik = π_k^t N(x_i | μ_k^t, Σ_k^t) / Σ_j π_j^t N(x_i | μ_j^t, Σ_j^t) ; r_ik ≥ 0 et Σ_k r_ik = 1.",
          "Éq. 1.15 (log-sum-exp) : log Σ_k exp(a_k) = a_max + log Σ_k exp(a_k − a_max), avec a_k = log π_k + log N(x_i | μ_k, Σ_k).",
        ],
        simple: "Pour chaque point, on demande à chaque groupe « quelle est la chance que ce point vienne de toi ? ». On normalise les réponses pour qu'elles fassent 100 % : ce sont les responsabilités.",
        questions: [
          ["Pourquoi une espérance et pas la valeur la plus probable de Z ?", "Prendre la valeur la plus probable donne un algorithme « dur » (comme k-means, ou l'EM de classification) qui ne maximise plus la vraisemblance du mélange. L'espérance garde toute l'information et c'est elle qui garantit la croissance de ℓ."],
          ["Quel est le coût de l'étape E ?", "O(N K D²) pour les formes quadratiques, plus O(K D³) pour les factorisations de Cholesky (tableau 3.3, section 3.5.1)."],
          ["Pourquoi le log-sum-exp est-il nécessaire ?", "En dimension moyenne, N(x | μ, Σ) peut valoir 10⁻³⁰⁰ ou moins : le calcul direct donne 0/0. En soustrayant le maximum, le plus grand terme vaut exp(0) = 1 et le calcul reste stable."],
        ],
        renvoi: "Section 1.7.1 b), e) et f), éq. 1.13 et 1.15.",
      } });
    texte(s, "Fonction Q : espérance de la log-vraisemblance complète sous les Z sachant X et θ^t", { x: M, y: HAUT, w: W - 2 * M, h: 0.35, fontFace: H, fontSize: 15, color: C.BLEU });
    rect(s, M, HAUT + 0.4, W - 2 * M, 0.85, C.PALE);
    eq(s, "Q", M + 0.2, HAUT + 0.5, { echelle: 0.55, w: W - 2 * M - 0.4 });
    texte(s, "Responsabilités (règle de Bayes)", { x: M, y: HAUT + 1.45, w: 6, h: 0.35, fontFace: H, fontSize: 15, color: C.BLEU });
    rect(s, M, HAUT + 1.85, 7.2, 1.35, C.PALE);
    eq(s, "r", M + 0.2, HAUT + 1.93, { echelle: 0.6, w: 6.4, h: 1.2 });
    texte(s, "(1.13)", { x: M + 6.5, y: HAUT + 2.4, w: 0.6, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });
    carte(s, M + 7.45, HAUT + 1.45, W - 2 * M - 7.45, 1.75, "Lecture", [
      ["Numérateur : ", "poids du groupe × densité du point."],
      ["Dénominateur : ", "même chose sommée sur les groupes."],
      ["Affectation souple : ", "r_ik ≥ 0, Σ_k r_ik = 1."],
    ], { fs: 12.5 });
    texte(s, "Stabilité numérique : l'astuce du log-sum-exp", { x: M, y: HAUT + 3.4, w: 8, h: 0.35, fontFace: H, fontSize: 15, color: C.BLEU });
    rect(s, M, HAUT + 3.8, W - 2 * M, 0.7, C.PALE);
    eq(s, "lse", M + 0.2, HAUT + 3.9, { echelle: 0.52 });
    texte(s, "(1.15)", { x: W - M - 0.8, y: HAUT + 3.98, w: 0.6, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });
    texte(s, "Coût de l'étape E : O(NKD²) + O(KD³). Après l'étape E, la borne (1.6) est égale à ℓ(θ^t).", { x: M, y: HAUT + 4.65, w: W - 2 * M, h: 0.4, fontSize: 13, color: C.INK });
    source(s, "Source : mémoire, section 1.7.1 ; Dempster, Laird et Rubin (1977) ; Bishop (2006), section 9.2.");
  };

  // ───────────── 10. Étape M
  O.D[10] = (opt = {}) => {
    const s = page({ partie: 1, section: "Partie 2 · Fondements mathématiques de l'EM classique", titre: "Étape M : mises à jour fermées des poids, moyennes et covariances",
      notes: {
        objectif: "Montrer comment l'étape M met à jour π, μ et Σ, et l'interprétation intuitive de ces formules.",
        oral: "L'étape M maximise Q en θ. Pour le GMM, la solution est fermée. Le poids π_k est la part effective de points attribués au groupe k, N_k / N, où N_k est la somme des responsabilités, un nombre réel et pas forcément entier. La moyenne μ_k est la moyenne des points pondérée par leurs responsabilités. La covariance Σ_k est la covariance empirique pondérée. On obtient π par un lagrangien sous la contrainte Σ π_k = 1, et μ, Σ en annulant les dérivées. L'algorithme alterne E et M jusqu'à ce que l'augmentation de la log-vraisemblance passe sous un seuil commun à toutes les méthodes comparées.",
        formules: [
          "θ^{t+1} = argmax_θ Q(θ | θ^t).",
          "Éq. 1.14 : π_k = N_k / N ; μ_k = (1/N_k) Σ_i r_ik x_i ; Σ_k = (1/N_k) Σ_i r_ik (x_i − μ_k)(x_i − μ_k)ᵀ ; N_k = Σ_i r_ik.",
          "N_k : effectif « effectif » du groupe k (somme des probabilités d'appartenance).",
          "(x_i − μ_k)(x_i − μ_k)ᵀ : produit extérieur, matrice D × D.",
          "Dérivation : lagrangien pour π (contrainte Σ_k π_k = 1) ; dérivées nulles pour μ_k et Σ_k.",
        ],
        simple: "Chaque groupe recalcule son centre et sa largeur en écoutant surtout les points qui lui « appartiennent » le plus. Un point partagé 50/50 compte pour moitié dans chacun des deux groupes.",
        questions: [
          ["Démontrez π_k = N_k / N.", "On maximise Σ_k N_k log π_k sous Σ_k π_k = 1. Le lagrangien Σ_k N_k log π_k + λ(1 − Σ_k π_k) donne N_k / π_k = λ, donc π_k = N_k / λ ; en sommant, λ = Σ_k N_k = N."],
          ["Que se passe-t-il si N_k devient très petit ?", "La covariance Σ_k est estimée sur presque rien et peut devenir singulière : c'est la solution dégénérée. D'où la régularisation εI dans mon EM et le comptage des ajustements dégénérés (valeur propre minimale < 10⁻⁶ fois la trace, ou N_k < D + 1)."],
          ["Quel critère d'arrêt utilisez-vous ?", "Un critère commun à tous les bras (figure 3.6) : l'augmentation relative du critère (log-vraisemblance pour l'EM, ELBO pour le VB) sous un seuil, avec un nombre maximal d'itérations ; les exécutions non convergées sont rapportées."],
        ],
        renvoi: "Section 1.7.1 c) et d), éq. 1.14 ; figure 3.6 (critère d'arrêt commun).",
      } });
    rect(s, M, HAUT + 0.05, W - 2 * M, 0.7, C.PALE);
    eq(s, "argmax", M + 0.2, HAUT + 0.15, { echelle: 0.6 });
    texte(s, "On maximise Q en θ, les responsabilités r_ik étant fixées.", { x: M + 4.3, y: HAUT + 0.1, w: 7.5, h: 0.6, fontSize: 14, color: C.FONCE, valign: "middle" });
    rect(s, M, HAUT + 0.95, W - 2 * M, 1.15, C.PALE);
    eq(s, "M", M + 0.2, HAUT + 1.07, { echelle: 0.55, w: W - 2 * M - 1.2, h: 0.95 });
    texte(s, "(1.14)", { x: W - M - 0.8, y: HAUT + 1.35, w: 0.6, h: 0.3, fontSize: 12, color: C.GRIS, align: "right" });
    const cartes = [
      ["Poids π_k", "part effective des points du groupe k"],
      ["Moyenne μ_k", "moyenne des points, pondérée par r_ik"],
      ["Covariance Σ_k", "dispersion pondérée autour de μ_k"],
    ];
    cartes.forEach((c, i) => carte(s, M + i * 2.42, HAUT + 2.35, 2.3, 1.35, c[0], [c[1]], { puces: false, fs: 12.5 }));
    // cycle E-M
    const cx = M + 7.6;
    s.addShape(pres.shapes.OVAL, { x: cx, y: HAUT + 2.3, w: 1.9, h: 1.9, fill: { color: C.FONCE }, line: { color: C.FONCE } });
    texte(s, "E\nr_ik", { x: cx, y: HAUT + 2.3, w: 1.9, h: 1.9, fontFace: H, fontSize: 20, color: C.BLANC, align: "center", valign: "middle" });
    s.addShape(pres.shapes.OVAL, { x: cx + 2.75, y: HAUT + 2.3, w: 1.9, h: 1.9, fill: { color: C.CLAIR }, line: { color: C.CLAIR } });
    texte(s, "M\nπ, μ, Σ", { x: cx + 2.75, y: HAUT + 2.3, w: 1.9, h: 1.9, fontFace: H, fontSize: 18, color: C.BLANC, align: "center", valign: "middle" });
    s.addShape(pres.shapes.LINE, { x: cx + 1.95, y: HAUT + 2.85, w: 0.75, h: 0, line: { color: C.FONCE, width: 2.5, endArrowType: "triangle" } });
    s.addShape(pres.shapes.LINE, { x: cx + 1.95, y: HAUT + 3.65, w: 0.75, h: 0, flipH: true, line: { color: C.CLAIR, width: 2.5, endArrowType: "triangle" } });
    texte(s, "On répète jusqu'au critère d'arrêt commun (figure 3.6).", { x: cx - 0.2, y: HAUT + 4.3, w: 5.1, h: 0.35, fontSize: 12, color: C.GRIS, align: "center" });
    rect(s, M, HAUT + 3.95, 7.05, 1.2, C.FONCE);
    points(s, [["Dérivation : ", "lagrangien pour π (Σ π_k = 1), dérivées nulles pour μ_k et Σ_k."], ["N_k = Σ_i r_ik ", "est réel, pas forcément entier."]], M + 0.2, HAUT + 4.05, 6.7, 1.05, 13.5, { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2" });
    source(s, "Source : mémoire, section 1.7.1, éq. 1.14 ; Bishop (2006), section 9.2.2.");
  };

  // ───────────── 11. Propriétés (réserve)
  O.D[11] = (opt = {}) => {
    const s = page({ partie: 1, reserve: true, section: "Partie 2 · Propriétés théoriques de l'EM", titre: "Croissance monotone, convergence locale et vitesse linéaire",
      notes: {
        objectif: "Diapositive de réserve : préciser les garanties théoriques de l'EM et leurs limites pour le GMM.",
        oral: "Trois propriétés. Premièrement, la log-vraisemblance ne décroît jamais d'une itération à l'autre : c'est la conséquence de la borne de Jensen. Deuxièmement, sous des conditions de régularité, la suite converge vers un point stationnaire, théorème de Dempster et al. renforcé par Wu en 1983 ; ce n'est pas forcément le maximum global. Pour le GMM à covariances libres, les conditions ne sont pas vérifiées, car la vraisemblance est non bornée. Troisièmement, la vitesse locale est linéaire, avec un taux égal à la plus grande valeur propre de la fraction d'information manquante : plus les groupes se chevauchent, plus le taux est proche de 1 et plus l'EM est lent. À droite, l'argument de la croissance : ℓ(θ) = Q(θ | θ^t) + H(θ | θ^t), où H(θ | θ^t) = − E_{p(Z|X,θ^t)}[log p(Z | X, θ)] ; l'étape M augmente Q, et H est minimal en θ = θ^t par l'inégalité de Gibbs, donc ℓ ne peut pas diminuer.",
        formules: [
          "ℓ(θ^{t+1}) ≥ ℓ(θ^t) : croissance monotone.",
          "Éq. 1.16 : r = λ_max(I_comp⁻¹ I_man) ∈ [0, 1) ; I_comp : information de Fisher complète (si Z observé) ; I_man : information manquante ; I_obs = I_comp − I_man.",
          "λ_max : plus grande valeur propre. r proche de 1 : convergence lente.",
        ],
        simple: "L'EM monte toujours, jamais ne redescend, mais il peut s'arrêter sur une colline qui n'est pas la plus haute, et il ralentit quand les groupes se ressemblent.",
        questions: [
          ["Pourquoi la croissance est-elle garantie ?", "ℓ(θ) = Q(θ | θ^t) − E[log p(Z | X, θ)] + constante. L'étape M augmente Q, et le second terme ne peut que diminuer par l'inégalité de Gibbs (KL ≥ 0) ; donc ℓ ne décroît pas."],
          ["Comment éviter les mauvais optima locaux ?", "Par plusieurs initialisations (relances) et en gardant la meilleure ; c'est ce que fait mon protocole, avec le même nombre de relances pour tous les bras."],
          ["Comment obtenir une incertitude avec l'EM ?", "Par l'information observée (formule de Louis 1982), l'EM supplémenté (Meng et Rubin 1991) ou le bootstrap, que j'ai utilisé pour la couverture (HP6)."],
        ],
        renvoi: "Section 1.7.1 f) et 1.7.2, théorème 1.3 (Wu), éq. 1.16. Si le jury cite la figure 4.3 : la courbe EM y baisse légèrement (−933,6 à −937) puis remonte, car elle est tracée avec la régularisation εI, qui modifie l'étape M et rompt la garantie de monotonie (légende corrigée dans le mémoire). La monotonie a été vérifiée sans régularisation (ε = 0) sur 20 graines : aucune baisse (section 4.2.6, tableau de validation des propriétés).",
      } });
    carte(s, M, HAUT + 0.05, 5.6, 1.15, "1. Croissance monotone", null);
    eq(s, "mono", M + 0.2, HAUT + 0.58, { echelle: 0.6 });
    carte(s, M, HAUT + 1.35, 5.6, 1.7, "2. Convergence (Dempster et al. 1977 ; Wu 1983)", [
      "Vers un point stationnaire, sous conditions de régularité ; pas forcément le maximum global.",
      "Limite : le GMM à covariances libres a une vraisemblance non bornée.",
    ], { fs: 12.5 });
    carte(s, M, HAUT + 3.2, 5.6, 1.95, "3. Vitesse linéaire (1.16)", null);
    eq(s, "taux", M + 0.2, HAUT + 3.75, { echelle: 0.58 });
    texte(s, "Chevauchement fort : r proche de 1, convergence lente.", { x: M + 0.2, y: HAUT + 4.5, w: 5.2, h: 0.5, fontSize: 12.5 });
    carte(s, M + 5.85, HAUT + 0.05, W - 2 * M - 5.85, 5.1, "Pourquoi ℓ ne décroît jamais (section 1.7.1 f)", [
      "Décomposition : ℓ(θ) = Q(θ | θ^t) + H(θ | θ^t), avec H(θ | θ^t) = − E_{p(Z|X,θ^t)}[log p(Z | X, θ)].",
      ["Étape M : ", "Q(θ^{t+1} | θ^t) ≥ Q(θ^t | θ^t)."],
      ["Gibbs : ", "H(θ | θ^t) ≥ H(θ^t | θ^t), car leur différence est une divergence KL ≥ 0."],
      ["Donc : ", "ℓ(θ^{t+1}) ≥ ℓ(θ^t)."],
      ["Mais : ", "la convergence se fait vers un point stationnaire (maximum local ou point selle), et l'arrêt dépend du critère commun."],
    ], { fs: 14 });
    source(s, "Source : mémoire, sections 1.7.1 f) et 1.7.2 ; Dempster, Laird et Rubin (1977) ; Wu (1983).");
  };

  // ───────────── 12. Limites de l'EM
  O.D[12] = (opt = {}) => {
    const s = page({ partie: 1, section: "Partie 2 · Limites de l'EM classique", titre: "Cinq limites qui motivent une autre approche",
      notes: {
        objectif: "Présenter les limites de l'EM classique qui motivent le passage au bayésien variationnel, en restant précis sur ce qui est un défaut réel et ce qui se corrige.",
        oral: "Première limite : K doit être fixé avant l'estimation ; s'il est sous-estimé, des groupes fusionnent, s'il est surestimé, l'EM crée des composantes redondantes ou dégénérées. Deuxième limite : le résultat dépend de l'initialisation. Troisième : on converge vers un maximum local. Quatrième : les solutions dégénérées, quand une composante s'effondre sur peu de points. Cinquième : pour choisir K, il faut ajuster l'EM pour chaque valeur candidate, avec plusieurs relances, puis comparer par un critère comme le BIC ; c'est un coût répété. J'ajoute un point d'honnêteté : mon EM n'est pas « sans protection », il ajoute εI aux covariances, ce qui rend la comparaison avec le VB équitable. Enfin, l'EM ne donne qu'un point : l'incertitude doit être calculée après coup.",
        simple: "L'EM est rapide et simple, mais il faut lui dire combien de groupes chercher, il peut se tromper selon le point de départ, et il ne dit pas à quel point il est sûr de lui.",
        questions: [
          ["Ces limites ne sont-elles pas corrigées par des variantes ?", "En partie : EM stochastique (Celeux et Diebolt) pour quitter des optima locaux, initialisations multiples (Biernacki et al. 2003), régularisation des covariances, MAP-EM avec des priors. Le mémoire inclut d'ailleurs un MAP-EM comme comparateur, pour isoler l'effet des priors."],
          ["Le VB supprime-t-il ces limites ?", "Non. Il reste sensible à l'initialisation et aux optima locaux, il dépend en plus de ses hyperparamètres, et son incertitude est approchée. C'est précisément ce que mes hypothèses testent."],
        ],
        renvoi: "Section 1.7.5 (inconvénients et limites de l'EM classique) ; section 3.5.2 (comportement numérique et stabilité).",
      } });
    const L = [
      ["K fixé a priori", "sous-estimé : fusion de groupes ; surestimé : composantes redondantes ou dégénérées."],
      ["Sensibilité à l'initialisation", "le point d'arrivée dépend du point de départ ; on multiplie les relances."],
      ["Maxima locaux", "convergence vers un point stationnaire, pas forcément le maximum global."],
      ["Solutions dégénérées", "une composante s'effondre sur peu de points (Σ_k quasi singulière) ; régularisation εI nécessaire."],
      ["Coût de la sélection de K", "un ajustement par valeur de K et par relance, puis un critère (BIC, ICL)."],
    ];
    L.forEach((l, i) => {
      const col = i % 3, lig = Math.floor(i / 3);
      carte(s, M + col * 4.1, HAUT + 0.05 + lig * 2.0, 3.95, 1.85, (i + 1) + ". " + l[0], [l[1]], { puces: false, fs: 13, couleur: i === 4 ? C.AMBRE : C.BLEU });
    });
    carte(s, M + 2 * 4.1, HAUT + 2.05, 3.95, 1.85, "Et l'incertitude ?", ["Native : aucune. A posteriori : formule de Louis (1982), SEM (Meng et Rubin 1991), bootstrap."], { puces: false, fs: 13, couleur: C.GRIS });
    rect(s, M, HAUT + 4.1, W - 2 * M, 1.05, C.PALE);
    texte(s, "Précision d'équité : l'EM de mon mémoire est régularisé (εI ajouté à chaque Σ_k, ε calibré). Comparer « EM sans protection » à « VB protégé » serait inexact.", { x: M + 0.25, y: HAUT + 4.15, w: W - 2 * M - 0.5, h: 0.95, fontSize: 14, color: C.FONCE, valign: "middle" });
    source(s, "Source : mémoire, sections 1.7.5 et 3.5.2.");
  };

  // ───────────── 13. BIC
  O.D[13] = (opt = {}) => {
    const s = page({ partie: 1, section: "Partie 2 · Choisir K avec l'EM", titre: "Sélection externe de K : BIC, AIC et ICL",
      notes: {
        objectif: "Expliquer la sélection de K pour l'EM : on ajuste l'EM pour plusieurs valeurs de K et on garde celle qui minimise le critère. Montrer l'exemple réel du mémoire.",
        oral: "Comme l'EM ne choisit pas K, on l'ajuste pour K = 1, 2, …, Kmax, et on compare un critère pénalisé. Le BIC, critère de Schwarz (1978), vaut moins deux fois la log-vraisemblance maximale plus le nombre de paramètres libres multiplié par log N : le premier terme récompense l'ajustement, le second pénalise la complexité. On retient le K qui minimise le BIC. L'AIC pénalise moins, et l'ICL de Biernacki, Celeux et Govaert ajoute l'entropie des affectations, ce qui favorise des groupes bien séparés. Sur mon jeu de référence, les trois critères retrouvent K = 3 ; de K = 3 à K = 6, la log-vraisemblance ne gagne plus que 1,67. C'est ce qui fixe la base de comparaison pertinente de tout le mémoire : non pas « EM à K imposé contre VB », mais « EM avec K choisi par BIC ou ICL contre VB ».",
        formules: [
          "BIC(K) = −2 ℓ(θ̂_K) + p(K) log N. Votre notation « −2 log L + d log n » est la même : d = p(K) et n = N.",
          "ℓ(θ̂_K) : log-vraisemblance maximale atteinte avec K composantes. p(K) : nombre de paramètres libres. N : nombre d'observations.",
          "p(K) = (K − 1) + K·D + K·D(D + 1)/2 en covariance pleine ; pour D = 2 : 6K − 1.",
          "AIC(K) = −2 ℓ(θ̂_K) + 2 p(K). ICL(K) = BIC(K) + 2 EN(K), EN(K) = −Σ_i Σ_k r_ik log r_ik ≥ 0 (entropie des affectations).",
          "Règle : on retient K̂ = argmin_K BIC(K).",
        ],
        simple: "Un modèle avec plus de groupes s'ajuste toujours mieux, comme un costume avec plus de coutures. Le BIC fait payer chaque couture : on garde le modèle qui s'ajuste bien sans être inutilement compliqué.",
        questions: [
          ["Pourquoi log N dans le BIC ?", "Il vient de l'approximation de Laplace de la vraisemblance marginale (l'évidence) quand N est grand : Schwarz montre que les termes dominants sont −2ℓ + p log N, indépendants du prior. Le BIC est donc une approximation asymptotique d'un choix bayésien de modèle."],
          ["Le BIC est-il valable pour les mélanges ?", "Les conditions de régularité de l'approximation ne sont pas vérifiées aux frontières (composantes vides), mais le BIC est très utilisé et fonctionne bien en pratique pour les mélanges ; c'est pourquoi j'ai aussi utilisé l'ICL."],
          ["Pourquoi AIC donne-t-il aussi 3 ici ?", "Parce que les groupes sont bien séparés : le gain de log-vraisemblance au-delà de 3 est presque nul (1,67 de K = 3 à 6), donc même une pénalité faible suffit."],
        ],
        renvoi: "Section 3.5.3 (critères de sélection de modèle) ; tableau 4.2, section 4.2.1. Schwarz (1978) est hors bibliographie du mémoire (référence vérifiée).",
      } });
    rect(s, M, HAUT + 0.05, 6.6, 0.7, C.PALE);
    eq(s, "bic", M + 0.2, HAUT + 0.15, { echelle: 0.62 });
    texte(s, "Schwarz (1978) *", { x: M + 4.9, y: HAUT + 0.2, w: 1.6, h: 0.4, fontSize: 11.5, color: C.GRIS, align: "right" });
    eq(s, "aic", M + 0.2, HAUT + 0.9, { echelle: 0.5 });
    eq(s, "icl", M + 0.2, HAUT + 1.4, { echelle: 0.46, w: 6.4 });
    eq(s, "pK", M + 0.2, HAUT + 1.95, { echelle: 0.46, w: 6.4 });
    rect(s, M, HAUT + 2.6, 6.6, 2.55, C.FONCE);
    texte(s, "Procédure EM-BIC", { x: M + 0.2, y: HAUT + 2.68, w: 6, h: 0.4, fontFace: H, fontSize: 16, color: C.BLANC });
    points(s, [["1. ", "ajuster l'EM pour K = 1, …, Kmax (plusieurs relances chacun)."], ["2. ", "calculer BIC(K) pour chaque K."], ["3. ", "retenir K̂ = argmin BIC(K)."], ["Coût : ", "Kmax ajustements au lieu d'un seul (comparé au VB, RH5)."]], M + 0.2, HAUT + 3.1, 6.2, 2.0, 13.5, { couleur: C.BLANC, couleurGras: "BFD4F2", couleurPuce: "BFD4F2", puces: false });
    texte(s, "Jeu de référence (N = 300, 3 groupes), EM selon K", { x: M + 6.9, y: HAUT, w: W - 2 * M - 6.9, h: 0.35, fontFace: H, fontSize: 14, color: C.BLEU });
    tableau(s, ["K", "log-vrais.", "BIC", "AIC", "ICL"], [
      ["1", "−1347,86", "2724,24", "2705,72", "2724,24"],
      ["2", "−1064,38", "2191,49", "2150,75", "2191,60"],
      ["3", "−937,89", "1972,74", "1909,78", "1972,96"],
      ["4", "−937,18", "2005,55", "1920,37", "2088,17"],
      ["5", "−936,23", "2037,86", "1930,45", "2088,50"],
      ["6", "−936,22", "2072,08", "1942,45", "2261,01"],
    ], M + 6.9, HAUT + 0.4, W - 2 * M - 6.9, { fs: 12.5, surligne: [2], colW: [0.5, 1.7, 1.0, 1.0, 1.0] });
    rect(s, M + 6.9, HAUT + 3.45, W - 2 * M - 6.9, 1.7, C.PALE);
    points(s, [["Les trois critères retrouvent K = 3 ", "(BIC 1972,74)."], ["De K = 3 à 6, ", "la log-vraisemblance ne gagne que 1,67."], ["Base de comparaison retenue : ", "EM-BIC et EM-ICL contre VB."]], M + 7.05, HAUT + 3.55, W - 2 * M - 7.2, 1.55, 13);
    source(s, "Source : mémoire, section 3.5.3 et tableau 4.2 (section 4.2.1). * Schwarz, Ann. Stat. 6(2) (1978) 461-464, hors bibliographie du mémoire.");
  };
};
