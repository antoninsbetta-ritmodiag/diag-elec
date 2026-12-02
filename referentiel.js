// Généré par outils/extraire_referentiel.py, ne pas modifier à la main.
// Grille NF C 16-600 telle que Liciel la stocke (Table_Z_Elec.xml, 104 lignes).
export const POINTS = [
 {
  "index": 1000,
  "titre": true,
  "rubrique": "B1",
  "libelle": "Appareil général de commande et de protection"
 },
 {
  "index": 1001,
  "rubrique": "B1",
  "code": "B1.3 a",
  "libelle": "Présence (y compris annexe usage habitation)"
 },
 {
  "index": 1002,
  "rubrique": "B1",
  "code": "B1.3 b",
  "libelle": "Placé à l’intérieur du logement ou annexe en accès directe",
  "anomalies": [
   "L'AGCP (Appareil Général de Commande et de Protection) n'est pas placé à l'intérieur de la partie privative du logement ; Faire intervenir un électricien qualifié afin d'installer un AGCP à l'intérieur de la partie privative du logement",
   "L'AGCP (Appareil Général de Commande et de Protection) n'est pas placé à l'intérieur de la partie privative du logement ; Faire intervenir un électricien qualifié afin d'installer un organe de coupure général à l'intérieur de la partie privative du logement"
  ]
 },
 {
  "index": 1003,
  "rubrique": "B1",
  "code": "B1.3 c",
  "libelle": "Assure la coupure de l'ensemble de l'installation",
  "anomalies": [
   "L'installation n'était pas alimentée en électricité le jour de la visite.",
   "L'AGCP (Appareil Général de Commande et de Protection) n'assure pas la coupure de l'ensemble de l'installation ; Faire intervenir un électricien qualifié afin de modifier l'installation existante ou d'installer un nouvel AGCP qui assurera la coupure de l'ensemble de l'installation"
  ]
 },
 {
  "index": 1004,
  "rubrique": "B1",
  "code": "B1.3 d",
  "libelle": "Interrupteur ou disjoncteur"
 },
 {
  "index": 1005,
  "rubrique": "B1",
  "code": "B1.3 e",
  "libelle": "Uniquement à commande manuelle"
 },
 {
  "index": 1006,
  "rubrique": "B1",
  "code": "B1.3 f",
  "libelle": "Coupure simultanée et omnipolaire"
 },
 {
  "index": 1007,
  "rubrique": "B1",
  "code": "B1.3 g",
  "libelle": "Placé à une hauteur < 1,80 m du sol fini (hauteur supérieure admise si marches ou estrade)",
  "anomalies": [
   "L'AGCP (Appareil Général de Commande et de Protection) est placé à une hauteur > à 1,80 m du sol fini ; Faire intervenir un électricien qualifié afin de déplacer l' AGCP ou créer une marche ou une estrade"
  ]
 },
 {
  "index": 1008,
  "rubrique": "B1",
  "code": "B1.3 h",
  "libelle": "Placé en un endroit dont l’accès ne se fait pas par une trappe incluant ou non un escalier escamotable"
 },
 {
  "index": 1009,
  "rubrique": "B1",
  "code": "B1.3 i",
  "libelle": "Tableau, armoire, placard ou gaine accessible sans l’utilisation d’une clé ou d’un outil",
  "anomalies": [
   "L'AGCP (Appareil Général de Commande et de Protection) n'est pas accessible sans l'utilisation d'une clé ou d'un outil ; Faire intervenir un électricien qualifié afin de déplacer l' AGCP ou de le rendre accessible sans outil ou clé"
  ]
 },
 {
  "index": 1010,
  "rubrique": "B1",
  "code": "B1.3 j",
  "libelle": "Non placé sous un point d’eau ou au-dessus de feux ou plaques de cuisson"
 },
 {
  "index": 2020,
  "titre": true,
  "rubrique": "B2",
  "libelle": "Dispositifs de protection différentielle (DDR)"
 },
 {
  "index": 2021,
  "rubrique": "B2",
  "code": "B2.3.1 a",
  "libelle": "Présence",
  "anomalies": [
   "Absence de dispositifs différentiels de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2022,
  "rubrique": "B2",
  "code": "B2.3.1 b",
  "libelle": "Indication sur le ou les appareils du courant différentiel assigné (sensibilité)",
  "anomalies": [
   "Absence de dispositifs différentiels de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2023,
  "rubrique": "B2",
  "code": "B2.3.1 c",
  "libelle": "Protection de l'ensemble de l'installation",
  "anomalies": [
   "L'installation n'était pas alimentée en électricité le jour de la visite.",
   "Le dispositif différentiel de protection (DDR) ne protège pas l'ensemble de l'installation ; Faire intervenir un électricien qualifié afin de modifier l'installation",
   "Absence de dispositif différentiel de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2024,
  "rubrique": "B2",
  "code": "B2.3.1 d",
  "libelle": "Non réglable en courant différentiel résiduel (sensibilité) et en temps de déclenchement",
  "anomalies": [
   "Absence de dispositif différentiel de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2026,
  "rubrique": "B2",
  "code": "B2.3.1 f",
  "libelle": "Courant différentiel assigné au plus égal à 650mA (sauf branchement P.surveillé)",
  "anomalies": [
   "Absence de dispositif différentiel de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2028,
  "rubrique": "B2",
  "code": "B2.3.1 h",
  "libelle": "Déclenche, lors de l'essai de fonctionnement, pour un courant de défaut au plus égal à son courant différentiel-résiduel assigné (sensibilité)",
  "anomalies": [
   "L'installation n'était pas alimentée en électricité le jour de la visite.",
   "Le seuil de déclenchement du dispositif différentiel de protection (DDR) est supérieur au courant différentiel assigné (sensibilité) de ce dernier ; Faire intervenir un électricien qualifié afin de réparer ou de remplacer le DDR",
   "Absence de dispositif différentiel de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection",
   "Contrôle impossible: installation non alimentée"
  ]
 },
 {
  "index": 2029,
  "rubrique": "B2",
  "code": "B2.3.1 i",
  "libelle": "Déclenche par action sur le bouton test quand ce dernier est présent",
  "anomalies": [
   "L'installation n'était pas alimentée en électricité le jour de la visite.",
   "Le dispositif différentiel de protection (DDR) ne déclenche pas par action sur le bouton test ; Faire intervenir un électricien qualifié afin de réparer ou remplacer le DDR",
   "Contrôle impossible: installation non alimentée",
   "Contrôle impossible ; Absence de bouton test sur le dispositif différentiel de protection",
   "Absence de dispositifs différentiels de protection (DDR) ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 2036,
  "rubrique": "B2",
  "code": "B2.3.2 a",
  "libelle": "Liaison de classe II entre le disjoncteur de branchement non différentiel et les bornes aval des dispositifs différentiels protégeant l’ensemble de l’installation",
  "anomalies": [
   "Absence de dispositifs différentiels protégeant l'installation ; Faire intervenir un électricien qualifié afin d'installer un dispositif différentiel de protection"
  ]
 },
 {
  "index": 3000,
  "titre": true,
  "rubrique": "B3",
  "libelle": "Prise de terre et installation de mise à la terre"
 },
 {
  "index": 3002,
  "rubrique": "B3",
  "code": "B3.3.1 b",
  "libelle": "Elément constituant la prise de terre approprié",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Contrôle impossible: élément constituant la prise de terre non visible",
   "Elément constituant la prise de terre non visible",
   "Contrôle impossible: élément constituant la prise de terre non visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de vérifier le(les) élément(s) constituant la prise de terre et le(les) remplacer s'ils sont inappropriés.",
   "Elément constituant la prise de terre inapproprié ; Faire intervenir un électricien qualifié afin de remplacer le ou les élément(s) constituant la prise de terre"
  ]
 },
 {
  "index": 3003,
  "rubrique": "B3",
  "code": "B3.3.1 c",
  "libelle": "Prises de terre multiples interconnectées même bâtiment.",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Contrôle impossible: prises de terre multiples non visibles"
  ]
 },
 {
  "index": 3005,
  "rubrique": "B3",
  "code": "B3.3.1 d",
  "libelle": "Valeur de la résistance de la prise de terre adaptée au( x) dispositif(s) différentiel(s)",
  "anomalies": [
   "Valeur de la résistance de la prise de terre inadaptée au(x) dispositif(s) différentiel(s) ; Faire intervenir un électricien qualifié afin d'adapter la prise de terre au(x) dispositif(s) différentiel",
   "Valeur de la résistance de la prise de terre inadaptée au(x) dispositif(s) différentiel(s) ; Faire intervenir un électricien qualifié afin d'adapter la prise de terre au(x) dispositif(s) différentiel(s)",
   "Contrôle impossible: installation non alimentée"
  ]
 },
 {
  "index": 3006,
  "rubrique": "B3",
  "code": "B3.3.1 e",
  "libelle": "Etiquette mentionnant l’absence de P. de terre dans l'IC, installation protégé par différentiel 30 mA + LES en cuisine."
 },
 {
  "index": 3010,
  "rubrique": "B3",
  "code": "B3.3.2 a",
  "libelle": "Présence d’un conducteur de terre",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Contrôle impossible: Conducteur de terre non visible ou partiellement visible",
   "Conducteur de terre non visible"
  ]
 },
 {
  "index": 3011,
  "rubrique": "B3",
  "code": "B3.3.2 b",
  "libelle": "Section du conducteur de terre satisfaisante",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Conducteur de terre non visible",
   "Conducteur de terre non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier la section du conducteur de terre",
   "Section du conducteur de terre insatisfaisante ; Faire intervenir un électricien qualifié afin d'installer un conducteur de terre de section satisfaisante",
   "Conducteur de terre non visible ou partiellement visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de vérifier la section du conducteur de terre et le remplacer en cas de section insuffisante."
  ]
 },
 {
  "index": 3015,
  "rubrique": "B3",
  "code": "B3.3.3 a",
  "libelle": "Qualité satisfaisante de la connexion du conducteur de terre, de la liaison équipotentielle principale, du conducteur principal de protection, sur la borne ou barrette de terre principale",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Barrette principale de terre non visible"
  ]
 },
 {
  "index": 3020,
  "rubrique": "B3",
  "code": "B3.3.4 a",
  "libelle": "Connexions assurés entre les élts conducteurs et/ou canalisations métalliques et la LEP <= 2 ohms",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Présence d'éléments conducteurs non reliés à la LEP (Liaison Equipotentielle Principale) ; Faire intervenir un électricien qualifié afin de relier tout les éléments conducteurs à la LEP",
   "Absence de LEP (Liaison Equipotentielle Principale) ; Faire intervenir un électricien qualifié afin d'installer une LEP"
  ]
 },
 {
  "index": 3021,
  "rubrique": "B3",
  "code": "B3.3.4 b",
  "libelle": "Section satisfaisante du conducteur de liaison équipotentielle principale",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Conducteur de LEP (Liaison Equipotentielle Principale) non visible",
   "Conducteur de LEP (Liaison Equipotentielle Principale) non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier la section du conducteur de LEP et le remplacer si besoin"
  ]
 },
 {
  "index": 3023,
  "rubrique": "B3",
  "code": "B3.3.4 d",
  "libelle": "Qualité satisfaisante des connexions visibles du conducteur de liaison équipotentielle principale sur éléments conducteurs",
  "anomalies": [
   "Conducteur de LEP (Liaison Equipotentielle Principale) non visible",
   "Qualité insatisfaisante de la connexion du conducteur de LEP (Liaison Equipotentiel Principale), du conducteur principal de protection, sur les éléments conducteurs ; Faire intervenir un électricien qualifié afin de rétablir une connexion satisfaisante"
  ]
 },
 {
  "index": 3030,
  "rubrique": "B3",
  "code": "B3.3.5 a1",
  "libelle": "Présence d’un conducteur principal de protection",
  "anomalies": [
   "Conducteur principal de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de contrôler le conducteur principal de protection et d'en installer un si besoin",
   "Conducteur principal de protection non visible ou partiellement visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de vérifier la présence du conducteur principal de protection et à défaut, en installer un"
  ]
 },
 {
  "index": 3031,
  "rubrique": "B3",
  "code": "B3.3.5 b1",
  "libelle": "Section satisfaisante du conducteur principal de protection",
  "anomalies": [
   "Conducteur principal de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de contrôler le conducteur principal de protection existant et le remplacer si besoin par un conducteur de section satisfaisante",
   "Conducteur principal de protection non visible ou partiellement visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de vérifier la section du conducteur principal de protection et le modifier si besoin",
   "Section du conducteur principal de protection insatisfaisante ; Faire intervenir un électricien qualifié afin de remplacer le conducteur principal de protection existant par un conducteur de section satisfaisante"
  ]
 },
 {
  "index": 3032,
  "rubrique": "B3",
  "code": "B3.3.5 c",
  "libelle": "Eléments constituant le conducteur principal de protection appropriés",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Conducteur principal de protection non visible ou partiellement visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de contrôler le conducteur principal de protection existant et le remplacer si besoin par un conducteur approprié",
   "Conducteur principal de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de contrôler le conducteur principal de protection existant et le remplacer si besoin par un conducteur de section satisfaisante"
  ]
 },
 {
  "index": 3033,
  "rubrique": "B3",
  "code": "B3.3.5 d",
  "libelle": "Continuité satisfaisante du conducteur principal de protection",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre.",
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "Conducteur principal de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de contrôler le conducteur principal de protection existant et le remplacer si besoin par un conducteur de section satisfaisante",
   "Conducteur principal de protection non visible ou partiellement visible (ce dernier est situé dans les parties communes partiellement accessibles) ; Faire intervenir un électricien qualifié afin de contrôler la continuité du conducteur principal de protection existant et le remplacer si besoin par un autre conducteur assurant une continuité satisfaisante.",
   "Continuité du conducteur principal de protection insatisfaisante ; Faire intervenir un électricien qualifié afin de rétablir une continuité satisfaisante dans le conducteur principal de protection"
  ]
 },
 {
  "index": 3036,
  "rubrique": "B3",
  "code": "B3.3.6 a1",
  "libelle": "Tous les socles de prise comportent un contact de terre",
  "anomalies": [
   "Présence de circuits électriques non équipés de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection sur les circuits qui n'en sont pas équipés",
   "Absence de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection",
   "Absence de conducteurs de protection",
   "Absence de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer un ou des interrupteurs différentiels protégeant toute l'installation électrique (mesure compensatoire)"
  ],
  "mesures_compensatoires": [
   "B3.3.6 1 Alors que des socles de prise de courant ou des circuits de l’installation ne sont pas reliés à la terre (B.3.3.6 a1), a2 et a3), la mesure compensatoire suivante est correctement mise en œuvre :\r\n- protection du (des) CIRCUIT (s) concerné (s) ou de l’ensemble de l’installation électrique par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA."
  ]
 },
 {
  "index": 3029,
  "rubrique": "B3",
  "code": "B3.3.6 a2",
  "libelle": "Tous les socles de prise avec terre sont reliés à la terre",
  "anomalies": [
   "Présence de circuits électriques non équipés de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection sur les circuits qui n'en sont pas équipés",
   "Absence de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection",
   "Absence de conducteurs de protection",
   "Présence de circuits électriques non équipés de conducteurs de protection",
   "Bien meublé, seules les parties visibles et accessibles sont verifiées",
   "Contrôle impossible: installation non alimentée"
  ],
  "mesures_compensatoires": [
   "B3.3.6 1 Alors que des socles de prise de courant ou des circuits de l’installation ne sont pas reliés à la terre (B.3.3.6 a1), a2 et a3), la mesure compensatoire suivante est correctement mise en œuvre :\r\n- protection du (des) CIRCUIT (s) concerné (s) ou de l’ensemble de l’installation électrique par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA."
  ]
 },
 {
  "index": 3034,
  "rubrique": "B3",
  "code": "B3.3.6 a3",
  "libelle": "Tous les circuits (hors ceux des prises) sont reliés à la terre",
  "anomalies": [
   "Présence de circuits électriques non équipés de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection sur les circuits qui n'en sont pas équipés",
   "Conducteurs de protection au niveau des plafonniers non visible",
   "Conducteurs non visibles ou partiellement visibles",
   "Absence de conducteurs de protection",
   "Absence de conducteurs de protection ; Faire intervenir un électricien qualifié afin d'installer des conducteurs de protection"
  ],
  "mesures_compensatoires": [
   "B3.3.6 1 Alors que des socles de prise de courant ou des circuits de l’installation ne sont pas reliés à la terre (B.3.3.6 a1), a2 et a3), la mesure compensatoire suivante est correctement mise en œuvre :\r\n- protection du (des) CIRCUIT (s) concerné (s) ou de l’ensemble de l’installation électrique par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA."
  ]
 },
 {
  "index": 3043,
  "rubrique": "B3",
  "code": "B3.3.6 a4",
  "libelle": "Portes des ascenseurs, monte-charges privés reliés à la terre"
 },
 {
  "index": 3037,
  "rubrique": "B3",
  "code": "B3.3.6 b",
  "libelle": "Eléments constituant les conducteurs de protection appropriés",
  "anomalies": [
   "Conducteurs non visibles ou partiellement visibles",
   "Conducteurs de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier les conducteurs de protection partiellement visibles et les remplacer si besoin"
  ]
 },
 {
  "index": 3038,
  "rubrique": "B3",
  "code": "B3.3.6 c",
  "libelle": "Section satisfaisante des conducteurs de protection",
  "anomalies": [
   "Conducteurs non visibles ou partiellement visibles",
   "Conducteurs de protection non visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier les conducteurs de protection partiellement visibles et les remplacer si besoin"
  ]
 },
 {
  "index": 3041,
  "rubrique": "B3",
  "code": "B3.3.6.1",
  "libelle": "Mesure compensatoire correctement mise en œuvre, en l’absence de conducteur de protection dans les circuits",
  "anomalies": [
   "Contrôle impossible: installation non alimentée",
   "Absence de Dispositif Différentiel à Haute Sensibilité (DDHS) 30 mA ; Faire intervenir un électricien qualifié afin d'installer un DDHS 30 mA"
  ]
 },
 {
  "index": 3045,
  "rubrique": "B3",
  "code": "B3.3.7 a",
  "libelle": "Conduits métalliques apparent ou encastrés, avec conducteurs, reliés à la terre",
  "anomalies": [
   "Présence de conduits métalliques en montage apparent, contenant des conducteurs, non reliés à la terre ; Faire intervenir un électricien qualifié afin de supprimer les conduits métalliques en montage apparent"
  ],
  "mesures_compensatoires": [
   "B3.3.7 1 Alors que, dans les locaux autres que ceux contenant une baignoire ou une douche, au moins un conduit métallique en montage apparent ou encastré et contenant des conducteurs n’est pas relié à la terre, la mesure compensatoire suivante est correctement mise en œuvre : \r\n protection du (des) circuit(s) concerné(s) ou de l’ensemble de l’installation électrique par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA."
  ]
 },
 {
  "index": 3046,
  "rubrique": "B3",
  "code": "B3.3.7 b",
  "libelle": "Absence de conduits métalliques apparent ou encastrés, avec conducteurs, dans les locaux avec baignoire ou douche."
 },
 {
  "index": 3048,
  "rubrique": "B3",
  "code": "B3.3.7.1",
  "libelle": "Mesure compensatoire correctement mise en œuvre, en l’absence de mise à le terre des conduits métalliques"
 },
 {
  "index": 3049,
  "rubrique": "B3",
  "code": "B3.3.8 a",
  "libelle": "Huisseries ou goulottes métalliques avec conducteurs ou sur lesquelles sont fixés des appareillages, reliées à la terre",
  "mesures_compensatoires": [
   "B3.3.8 1 Alors que, dans les locaux autres que ceux contenant une baignoire ou une douche, au moins une huisserie métallique contenant des conducteurs et/ou de l’appareillage fixé ou encastré n’est pas reliée à la terre, la mesure compensatoire suivante est correctement mise en œuvre :\r\n- protection du (des) circuit(s) concerné(s) ou de l’ensemble de l’installation électrique par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA."
  ]
 },
 {
  "index": 3050,
  "rubrique": "B3",
  "code": "B3.3.8 b",
  "libelle": "Absence de conducteurs cheminant dans les huisseries ou goulottes métalliques ou d’appareillage fixé/encastré sur ou dans les huisseries ou goulottes métalliques des locaux contenant une baignoire ou une douche"
 },
 {
  "index": 3051,
  "rubrique": "B3",
  "code": "B3.3.8.1",
  "libelle": "Mesure compensatoire correctement mise en œuvre, en l’absence de mise à le terre des huisseries ou goulottes métalliques, reliées à la terre"
 },
 {
  "index": 3052,
  "rubrique": "B3",
  "code": "B3.3.9 a",
  "libelle": "Absence de boîtes de connexion métalliques en montage apparent/encastré dans les locaux contenant une baignoire ou une douche"
 },
 {
  "index": 3053,
  "rubrique": "B3",
  "code": "B3.3.9 b",
  "libelle": "Boîtes de connexion métalliques en montage apparent/encastré, contenant des conducteurs, reliées à la terre"
 },
 {
  "index": 3054,
  "rubrique": "B3",
  "code": "B3.3.9.1",
  "libelle": "Mesure compensatoire correctement mise en œuvre, en l’absence de mise à le terre des boîtes de connexion métalliques"
 },
 {
  "index": 3056,
  "rubrique": "B3",
  "code": "B3.3.10 a",
  "libelle": "Socles de prise de courant situés à l’extérieur protégés par dispositif différentiel à haute sensibilité li_infegale 30 mA"
 },
 {
  "index": 4000,
  "titre": true,
  "rubrique": "B4",
  "libelle": "Dispositif de protection contre les surintensités adapté à la section des conducteurs sur chaque circuit"
 },
 {
  "index": 4001,
  "rubrique": "B4",
  "code": "B4.3 a1",
  "libelle": "Présence d’une protection contre les surintensités à l’origine de chaque circuit",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "Absence de protection contre les surintensités à l'origine de chaque circuit ; Faire intervenir un électricien qualifié afin d'installer des protections contre les surintensités à l'origine de chaque circuit"
  ]
 },
 {
  "index": 4015,
  "rubrique": "B4",
  "code": "B4.3 a2",
  "libelle": "Tous les dispositifs de protection contre les surintensités sont placés sur les conducteurs de phase.",
  "anomalies": [
   "L'installation n'était pas alimentée en électricité le jour de la visite.",
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage."
  ]
 },
 {
  "index": 4002,
  "rubrique": "B4",
  "code": "B4.3 b",
  "libelle": "Le type de fusible est d’un modèle autorisé et le disjoncteur n’est pas réglable en courant.",
  "anomalies": [
   "Présence de fusible(s) de type à broche(s) rechargeable(s) ; Faire intervenir un électricien qualifié afin de remplacer le(s) fusible(s) de type à broche(s) rechargeable(s) par des protections autorisées",
   "Présence de fusibles de type à broches ; Faire intervenir un électricien qualifié afin de remplacer les fusibles de type à broches par des protections autorisées",
   "Présence de fusible(s) de type à tabatière ; Faire intervenir un électricien qualifié afin de remplacer le(s) fusible(s) de type à tabatière par des protections autorisées"
  ]
 },
 {
  "index": 4003,
  "rubrique": "B4",
  "code": "B4.3 c",
  "libelle": "Conducteurs de phase regroupés sous la même protection contre les surintensités en présence de conducteur neutre commun à plusieurs circuits",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "Présence de conducteur(s) neutre(s) commun(s) à plusieurs circuits avec des conducteurs de phase non regroupés sous la même protection contre les surintensités ; Faire intervenir un électricien qualifié afin de regrouper les conducteurs de phase sous une même protection ou de supprimer le(s) conducteur(s) neutre(s) commun",
   "Présence de conducteur(s) neutre(s) commun(s) à plusieurs circuits avec des conducteurs de phase non regroupés sous la même protection contre les surintensités ; Faire intervenir un électricien qualifié afin de regrouper les conducteurs de phase sous une même protection ou de supprimer le(s) conducteur(s) neutre(s) commun(s)"
  ]
 },
 {
  "index": 4005,
  "rubrique": "B4",
  "code": "B4.3 e",
  "libelle": "Courant assigné (calibre) de la protection contre les surintensités de chaque circuit adapté à la section des conducteurs",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "Présence de protections contre les surintensités inadaptées à la section des conducteurs ; Faire intervenir un électricien qualifié afin d'installer des protections contre les surintensités adaptés aux sections des conducteurs"
  ]
 },
 {
  "index": 4006,
  "rubrique": "B4",
  "code": "B4.3 f1",
  "libelle": "Section des conducteurs de la canalisation alimentant le tableau de répartition adaptée au courant de réglage du disjoncteur de branchement",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage."
  ]
 },
 {
  "index": 4016,
  "rubrique": "B4",
  "code": "B4.3 f2",
  "libelle": "Section des conducteurs d’alimentation en adéquation avec le courant assigné du DP placé en amont.",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage."
  ]
 },
 {
  "index": 4017,
  "rubrique": "B4",
  "code": "B4.3 f3",
  "libelle": "Section des conducteurs de pontage en adéquation avec le courant de réglage du disjoncteur de branchement.",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "La section des conducteurs de pontage n'est pas en adéquation avec le courant de réglage du disjoncteur de branchement ; Faire intervenir un électricien qualifié afin de remplacer les conducteurs inadaptés",
   "Présence de conducteurs d'alimentation de section inadaptée au courant assigné du disjoncteur principal placé en amont ; Faire intervenir un électricien qualifié afin de remplacer les conducteurs inadaptés",
   "La section des conducteurs de la canalisation alimentant le tableau de répartition est inadaptée au courant de réglage du disjoncteur de branchement ; Faire intervenir un électricien qualifié afin de remplacer les conducteurs d'alimentation du tableau par des conducteurs de section adaptée"
  ]
 },
 {
  "index": 4007,
  "rubrique": "B4",
  "code": "B4.3 g",
  "libelle": "Aucun tableau placé au-dessous d’un point d’eau, au-dessus de feux ou plaques de cuisson"
 },
 {
  "index": 4009,
  "rubrique": "B4",
  "code": "B4.3 h",
  "libelle": "Aucun point de connexion de conducteur ou d’appareillage ne présente de trace d'échauffement.",
  "anomalies": [
   "Présence d'appareillage présentant des traces d'échauffement ; Faire intervenir un électricien qualifié afin de remplacer les appareils présentant des traces d'échauffement",
   "Présence de conducteurs présentant des traces d'échauffement ; Faire intervenir un électricien qualifié afin de remplacer les conducteurs présentant des traces d'échauffement",
   "Le support sur lequel sont fixés directement les dispositifs de protection n'est pas à démonter dans le cadre du présent diagnostic. De fait, la section et l'état des conducteurs n'ont pu être vérifiés."
  ]
 },
 {
  "index": 4010,
  "rubrique": "B4",
  "code": "B4.3 i",
  "libelle": "Courant assigné (calibre) de l’interrupteur assurant la coupure de l’ensemble de l’installation électrique adapté",
  "anomalies": [
   "Le courant assigné (calibre) de l'interrupteur assurant la coupure de l'installation est inadapté ; Faire intervenir un électricien qualifié afin de remplacer l'interrupteur assurant la coupure de l'installation"
  ]
 },
 {
  "index": 4011,
  "rubrique": "B4",
  "code": "B4.3 j1",
  "libelle": "Courant assigné (calibre) de l'interrupteur différentiel placé en aval du disjoncteur de branchement adapté.",
  "anomalies": [
   "Le courant assigné (calibre) des interrupteurs différentiels placés en aval du disjoncteur de branchement est inadapté ; Faire intervenir un électricien qualifié afin de remplacer les interrupteurs différentiels existants par des interrupteurs différentiels dont le courant assigné est adapté",
   "Le courant assigné (calibre) des interrupteurs différentiels placés en aval du disjoncteur de branchement est inadapté ; Faire intervenir un électricien qualifié afin de remplacer les interrupteurs différentiels en 40A par des 63A",
   "Le courant assigné (calibre) de l'interrupteur différentiel placé en aval du disjoncteur de branchement est inadapté ; Faire intervenir un électricien qualifié afin de remplacer l'interrupteur différentiel en 40A par un 63A",
   "Le courant assigné (calibre) des interrupteurs différentiels placés en aval du disjoncteur de branchement est inadapté ; Faire intervenir un électricien qualifié afin de remplacer les interrupteurs différentiels existants en 40A par des interrupteurs différentiels en 63A"
  ]
 },
 {
  "index": 4018,
  "rubrique": "B4",
  "code": "B4.3 j2",
  "libelle": "Courants assignés des interrupteurs différentiels de plusieurs tableaux adaptés.",
  "anomalies": [
   "Le courant assigné (calibre) des interrupteurs différentiels placés en aval du disjoncteur de branchement est inadapté ; Faire intervenir un électricien qualifié afin de remplacer les interrupteurs différentiels existants par des interrupteurs différentiels dont le courant assigné est adapté"
  ]
 },
 {
  "index": 5000,
  "titre": true,
  "rubrique": "B5",
  "libelle": "Liaison équipotentielle supplémentaire (LES) dans chaque local contenant une baignoire ou une douche"
 },
 {
  "index": 5004,
  "rubrique": "B5",
  "code": "B5.3 a",
  "libelle": "Continuité satisfaisante de la liaison équipotentielle supplémentaire.",
  "anomalies": [
   "Le tableau électrique est manifestement non démontable : son capot, s'il est déposé, risque de ne plus pouvoir être remonté sans dommage.",
   "La LES (Liaison Equipotentielle Supplémentaire) n'est pas visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier la LES et la compléter si besoin",
   "Absence de LES (Liaison Equipotentielle Supplémentaire) ; Faire intervenir un électricien qualifié afin d'installer une LES",
   "La LES (Liaison Equipotentielle Supplémentaire) est incomplète ; Faire intervenir un électricien qualifié afin de compléter la LES",
   "La continuité de la LES (Liaison Equipotentielle Supplémentaire) est insatisfaisante ; Faire intervenir un électricien qualifié afin de rétablir une continuité satisfaisante"
  ],
  "mesures_compensatoires": [
   "B5.3 1 Locaux contenant une baignoire ou une douche : la mesure compensatoire appliquée dans le cas où la valeur de la résistance électrique est > 2 ohms entre un élément effectivement relié à la liaison équipotentielle supplémentaire et uniquement :\r\n- les huisseries métalliques de porte et de fenêtre ;\r\n- le corps métallique de la baignoire ou du receveur de douche ;\r\n- la canalisation de vidange métallique de la baignoire ou du receveur de douche ;\r\nest correctement mise en oeuvre."
  ]
 },
 {
  "index": 5003,
  "rubrique": "B5",
  "code": "B5.3 b",
  "libelle": "Section satisfaisante de la partie visible du conducteur de liaison équipotentielle supplémentaire",
  "anomalies": [
   "La LES (Liaison Equipotentielle Supplémentaire) n'est pas visible",
   "La LES (Liaison Equipotentielle Supplémentaire) n'est pas visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier la LES et la compléter si besoin"
  ]
 },
 {
  "index": 5005,
  "rubrique": "B5",
  "code": "B5.3 d",
  "libelle": "Qualité satisfaisante des connexions du conducteur de la liaison équipotentielle supplémentaire aux éléments conducteurs et masses",
  "anomalies": [
   "La LES (Liaison Equipotentielle Supplémentaire) n'est pas visible",
   "La LES (Liaison Equipotentielle Supplémentaire) n'est pas visible ou partiellement visible ; Faire intervenir un électricien qualifié afin de vérifier la LES et la compléter si besoin",
   "Qualité insatisfaisante des connexions du conducteur de la LES (Liaison Equipotentielle Supplémentaire) sur les éléments conducteurs et masses ; Faire intervenir un électricien qualifié afin de rétablir des connexions de qualité satisfaisante"
  ]
 },
 {
  "index": 5006,
  "rubrique": "B5",
  "code": "B5.3.1",
  "libelle": "Mesure compensatoire à B.5.3 a) correctement mise en œuvre",
  "anomalies": [
   "Mesure compensatoire non mise en oeuvre ; Faire intervenir un électricien qualifié afin de mettre en oeuvre correctement la mesure compensatoire",
   "Mesure compensatoire partiellement mise en oeuvre: absence de Dispositif Différentiel à Haute Sensibilité (DDHS) 30 mA ; Faire intervenir un électricien qualifié afin de compléter la mesure compensatoire par la pose d'un DDHS 30 mA"
  ]
 },
 {
  "index": 6000,
  "titre": true,
  "rubrique": "B6",
  "libelle": "Respect des règles liées aux zones dans chaque local contenant une baignoire ou une douche"
 },
 {
  "index": 6001,
  "rubrique": "B6",
  "code": "B6.3.1 a",
  "libelle": "Installation électrique répondant aux prescriptions particulières appliquées à ces locaux",
  "anomalies": [
   "Installation électrique ne répondant pas aux prescriptions particulières appliqués aux locaux contenant une baignoire ou une douche ; Faire intervenir un électricien qualifié afin de modifier l'installation pour la rendre adaptée aux locaux contenant une douche ou une baignoire",
   "Présence de matériel électrique inadapté placé en zone 2 d'un local contenant une douche ou une baignoire ; Faire intervenir un électricien qualifié afin de supprimer le matériel électrique inadapté ou le remplacer par du matériel adapté",
   "Présence de matériel électrique inadapté placé en zone 1 d'un local contenant une douche ou une baignoire ; Faire intervenir un électricien qualifié afin de supprimer le matériel électrique inadapté ou le remplacer par du matériel adapté",
   "Présence de matériel électrique inadapté placé en zone 0 d'un local contenant une douche ou une baignoire ; Faire intervenir un électricien qualifié afin de supprimer le matériel électrique inadapté ou le remplacer par du matériel adapté"
  ]
 },
 {
  "index": 6003,
  "rubrique": "B6",
  "code": "B6.3.1 c",
  "libelle": "Matériel électrique BT (>50VAC ou >120VCC) placé sous la baignoire accessible qu’en retirant le tablier ou la trappe à l’aide d’un outil"
 },
 {
  "index": 7000,
  "titre": true,
  "rubrique": "B7",
  "libelle": "Matériels présentant des risques de contact direct avec des éléments sous tension"
 },
 {
  "index": 7001,
  "rubrique": "B7",
  "code": "B7.3 a",
  "libelle": "Enveloppe des matériels électriques en place et non détériorée",
  "anomalies": [
   "Présence de matériel électrique en place dont l'enveloppe présente des détériorations ; Faire intervenir un électricien qualifié afin de remplacer les matériels présentant des détériorations",
   "Absence d'un obturateur sur les deux tableaux électriques principaux ; Mettre en place des obturateurs",
   "Présence de matériel électrique en place dont l'enveloppe présente des détériorations",
   "Absence d'un obturateur sur les deux tableaux électriques principaux",
   "Faire intervenir un électricien qualifié afin de remplacer les matériels présentant des détériorations",
   "Présence de matériel électrique en place dont l'enveloppe présente des détériorations ; Mettre en place des obturateurs"
  ]
 },
 {
  "index": 7002,
  "rubrique": "B7",
  "code": "B7.3 b",
  "libelle": "Isolant des conducteurs en bon état",
  "anomalies": [
   "Présence de conducteurs dont l'isolant présente des détériorations ; Faire intervenir un électricien qualifié afin de remplacer les conducteurs dont l'isolant présente des détériorations"
  ]
 },
 {
  "index": 7007,
  "rubrique": "B7",
  "code": "B7.3 c2",
  "libelle": "Aucunes parties actives accessibles alimentés sous une tension > 25 VAC ou > 60 VDC ou non TBTS",
  "anomalies": [
   "Présence de parties actives accessibles alimentés par une tension >25 VAC (Courant Alternatif), ou >60 VDC (Courant Continu) ou non TBTS (Très Basse Tension de Sécurité) ; Faire intervenir un électricien qualifié afin de supprimer le(s) risque(s) de contact avec les parties actives",
   "Présence de parties actives accessibles alimentés par une tension >25 VAC (Courant Alternatif), ou >60 VDC (Courant Continu) ou non TBTS (Très Basse Tension de Sécurité) ; Faire intervenir un électricien qualifié afin de supprimer le(s) risque"
  ]
 },
 {
  "index": 7004,
  "rubrique": "B7",
  "code": "B7.3 d",
  "libelle": "Aucune connexion présentant des parties actives nues sous tension.",
  "anomalies": [
   "Présence de connexion de matériel électrique présentant des parties actives nues sous tension ; Faire intervenir un électricien qualifié afin de remplacer les matériels présentant des parties actives nues sous tension",
   "Présence de connexion de matériel électrique présentant des parties actives nues sous tension ; Faire intervenir un électricien qualifié afin de remplacer le matériel présentant des parties actives nues sous tension",
   "Présence de connexion de matériel électrique présentant des parties actives nues sous tension"
  ]
 },
 {
  "index": 7005,
  "rubrique": "B7",
  "code": "B7.3 e",
  "libelle": "Aucun dispositif de protection présentant des parties actives nues sous tension.",
  "anomalies": [
   "Présence de dispositif de protection de matériel électrique présentant des parties actives nues sous tension ; Faire intervenir un électricien qualifié afin de remplacer les matériels présentant des parties actives nues sous tension",
   "Présence d'un dispositif de protection de matériel électrique présentant des parties actives nues sous tension ; Faire intervenir un électricien qualifié afin d'installer des caches modules au tableau",
   "Présence de dispositif de protection de matériel électrique présentant des parties actives nues sous tension",
   "Présence d'un dispositif de protection présentant des parties actives nues sous tension ; Faire intervenir un électricien qualifié afin de remplacer le matériel présentant des parties actives nues sous tension"
  ]
 },
 {
  "index": 8000,
  "titre": true,
  "rubrique": "B8",
  "libelle": "Matériels électriques vétustes ou inadaptés à l’usage"
 },
 {
  "index": 8001,
  "rubrique": "B8",
  "code": "B8.3 a",
  "libelle": "Absence de matériel électrique vétuste",
  "anomalies": [
   "Présence de matériel électrique vétuste (douilles, interrupteurs, socles de prise...) ; Faire intervenir un électricien qualifié afin de remplacer les matériels électriques vétustes",
   "Présence de matériel électrique vétuste (douille métallique sans contact de mise à la terre) ; Faire intervenir un électricien qualifié afin de remplacer les matériels électriques vétustes",
   "Présence de matériel électrique vétuste (douille à baïonnette B22) ; Faire intervenir un électricien qualifié afin de remplacer le matériel électrique vétuste",
   "Présence de matériel électrique vétuste",
   "Présence de matériel électrique vétuste (douilles à baïonnette B22, interrupteurs, socles de prise...) ; Faire intervenir un électricien qualifié afin de remplacer le matériel électrique vétuste",
   "Présence de matériel électrique vétuste (douilles, interrupteurs, socles de prise...) ; Faire intervenir un électricien qualifié afin de remplacer le matériel électrique vétuste"
  ]
 },
 {
  "index": 8002,
  "rubrique": "B8",
  "code": "B8.3 b",
  "libelle": "Absence de matériel électrique inadapté à l’usage",
  "anomalies": [
   "Présence de matériel électrique inadapté à l'usage ; Faire intervenir un électricien qualifié afin de remplacer les matériels inadaptés par du matériel autorisé",
   "Présence de matériel électrique inadapté à l'usage (douille de chantier) ; Faire intervenir un électricien qualifié afin de remplacer les matériels inadaptés par du matériel autorisé",
   "Présence de matériel électrique inadapté à l'usage"
  ]
 },
 {
  "index": 8003,
  "rubrique": "B8",
  "code": "B8.3 c",
  "libelle": "Absence de conducteur repéré par la double coloration vert et jaune utilisé comme conducteur actif",
  "anomalies": [
   "Conducteurs non visibles ou partiellement visibles ; Faire intervenir un électricien qualifié afin de vérifier qu'aucun conducteur actif n'est repéré par la double coloration vert/jaune et les remplacer si besoin"
  ]
 },
 {
  "index": 8004,
  "rubrique": "B8",
  "code": "B8.3 d",
  "libelle": "Absence de conducteur actif dont le diamètre est inférieure à 12/10 mm (1,13 mm²).",
  "anomalies": [
   "Conducteurs non visibles ou partiellement visibles"
  ]
 },
 {
  "index": 7003,
  "rubrique": "B8",
  "code": "B8.3 e",
  "libelle": "Conducteurs protégés mécaniquement par conduits, goulottes, plinthes ou huisserie",
  "anomalies": [
   "Présence de conducteurs électriques non protégés mécaniquement ; Faire intervenir un électricien qualifié afin d'installer des protections mécanique sur les conducteurs non protégés",
   "Présence de conducteurs électriques non protégés mécaniquement ; Faire intervenir un électricien qualifié afin d'installer des protections mécaniques sur les conducteurs non protégés",
   "Présence de conducteurs électriques non protégés mécaniquement : des fils électriques isolés (conducteurs actifs) sont apparents et ne sont pas placés sous conduit, goulotte ou plinthe sur tout ou partie de leur parcours, ce qui les expose à un risque de détérioration mécanique et de contact direct avec des éléments sous tension ; Présence de conducteurs électriques isolés non protégés mécaniquement sur tout ou partie de leur parcours, exposant l'isolant à un risque d'endommagement et les personnes à un risque d'électrisation ou d'électrocution par contact direct, nécessitant l'intervention d'un installateur électricien qualifié afin de mettre en place une protection mécanique adaptée sous conduit, goulotte ou plinthe."
  ]
 },
 {
  "index": 8008,
  "titre": true,
  "rubrique": "B9",
  "libelle": "Appareils d’utilisation situés dans des parties privatives alimentés depuis les parties communes - Appareils d’utilisation situés dans des parties communes alimentés depuis les parties privatives"
 },
 {
  "index": 8011,
  "rubrique": "B9",
  "code": "B9.3.2 a",
  "libelle": "Installation électrique issue de la partie privative, alimentant des matériels d’utilisation placés dans les parties communes, mise en œuvre correctement"
 },
 {
  "index": 8015,
  "titre": true,
  "rubrique": "B10",
  "libelle": "Installation et équipement électrique de la piscine privée"
 },
 {
  "index": 8016,
  "rubrique": "B10",
  "code": "B10.3.1 a",
  "libelle": "L'installation et/ou les équipements électriques répond(ent) aux prescriptions particulières applicables (adéquation entre l'emplacement où est installé le matériel électrique et les caractéristiques de ce dernier - respect des règles de protection contre les chocs électriques liées aux volumes).",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8017,
  "rubrique": "B10",
  "code": "B10.3.1 b",
  "libelle": "Dans les volumes 0, 1 ou 2, les canalisations ne comportent pas de revêtement métallique et sont limitées à l’alimentation de matériel installés dans les volumes 0 ou 1",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8018,
  "rubrique": "B10",
  "code": "B10.3.1 c",
  "libelle": "Les matériels spécialement utilisés pour les piscines, disposés dans un local, sont correctement installés.",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8019,
  "rubrique": "B10",
  "code": "B10.3.1 d",
  "libelle": "Les matériels basse tension spécialement prévus pour être installés dans un volume 1 sont correctement installés.",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8020,
  "rubrique": "B10",
  "code": "B10.3.1 e",
  "libelle": "La continuité électrique de la liaison équipotentielle supplémentaire, reliant les éléments conducteurs et les masses des matériels électriques, est satisfaisante (résistance li_infegale 2 ohms).",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8030,
  "rubrique": "B10",
  "code": "B10.3.2 a",
  "libelle": "L'installation et/ou les équipements électriques répond(ent) aux prescriptions particulières applicables (adéquation entre l'emplacement où est installé le matériel électrique et les caractéristiques de ce dernier - respect des règles de protection contre les chocs électriques liées aux volumes).",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8031,
  "rubrique": "B10",
  "code": "B10.3.2 b",
  "libelle": "Dans les volumes 0 ou 1, les canalisations ne comportent pas de revêtement métallique et sont limitées à l’alimentation de matériel installés dans les volumes 0 ou 1",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8032,
  "rubrique": "B10",
  "code": "B10.3.2 c",
  "libelle": "Les matériels électrique 0 ou 1 sont inaccessibles.",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8033,
  "rubrique": "B10",
  "code": "B10.3.2 d",
  "libelle": "Les luminaires des volumes 0 et 1 sont fixés.",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 8034,
  "rubrique": "B10",
  "code": "B10.3.2 e",
  "libelle": "La continuité électrique de la liaison équipotentielle supplémentaire, reliant les éléments conducteurs et les masses des matériels électriques, est satisfaisante (résistance li_infegale 2 ohms).",
  "anomalies": [
   "Contrôle impossible: prise de terre non visible (cette dernière est située dans les parties communes); Vérifier auprès de la copropriété l'existence d'une prise de terre."
  ]
 },
 {
  "index": 9000,
  "titre": true,
  "rubrique": "B11",
  "libelle": "Autres vérifications recommandées (informatives)"
 },
 {
  "index": 9001,
  "rubrique": "B11",
  "code": "B11 a1",
  "libelle": "L'ensemble de l’installation électrique est protégé par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA"
 },
 {
  "index": 9005,
  "rubrique": "B11",
  "code": "B11 a2",
  "libelle": "Une partie seulement de l’installation électrique est protégée par au moins un dispositif différentiel à haute sensibilité li_infegale 30 mA"
 },
 {
  "index": 9003,
  "rubrique": "B11",
  "code": "B11 b1",
  "libelle": "L'ensemble des socles de prise de courant est du type à obturateur",
  "anomalies": [
   "Présence de socles de prises non équipés d'obturateur ; Faire intervenir un électricien qualifié afin de remplacer les socles de prises non équipés d'obturateur par des socles de prises à obturateur"
  ]
 },
 {
  "index": 9004,
  "rubrique": "B11",
  "code": "B11 c1",
  "libelle": "L’ensemble des socles de prise de courant possède un puits de 15 mm.",
  "anomalies": [
   "absence de puit de15mm,",
   "absence de puit de15mm"
  ]
 }
];
