import { siteConfig } from "../../data/site";
import { photoboothIa } from "../../data/photoboothIa";

export const quoteFormUrl = siteConfig.quoteFormUrl;
export const machines = [
  {
    name: "Photobooth personnalisé",
    tag: "L'empreinte de votre marque",
    image: "/images/collection-2026/photobooth-noir-or-900.webp",
    alt: "Borne photo MySelfieBooth noire et dorée avec écran et appareil photo",
    real: true,
    href: "/prestations/photobooth/",
    text: "Une borne photo personnalisée pour faire vivre votre identité, du premier regard au souvenir imprimé.",
    features: [
      "Habillage extérieur, logo et couleurs de l'entreprise",
      "Écran d'accueil et cadres photo personnalisés",
      "Impression personnalisée, partage numérique selon configuration",
    ],
    ideal: "Salons, séminaires & soirées d'entreprise",
  },
  {
    name: "Miroirbooth personnalisé",
    tag: "L'élégance interactive",
    image: "/images/collection-2026/miroir-photo-dore-900.webp",
    alt: "Grand miroir photo interactif MySelfieBooth avec cadre doré et éclairage circulaire",
    real: true,
    href: "/prestations/miroirbooth/",
    text: "Un miroir grand format qui transforme le portrait en un véritable moment de réception.",
    features: [
      "Grand miroir interactif",
      "Décoration et habillage adaptés à l'événement",
      "Interface personnalisée et expérience photo premium",
    ],
    ideal: "Galas, soirées VIP & cérémonies",
  },
  {
    name: "VogueBooth personnalisé",
    tag: "Votre marque en couverture",
    image: "/images/ai-from-real/prestations-2026-voguebooth.webp",
    alt: "Projection d'un VogueBooth de type couverture de magazine dans un espace élégant",
    href: "/prestations/voguebooth/",
    text: "Une mise en scène éditoriale, pensée pour entrer dans l'univers de votre campagne.",
    features: [
      "Structure studio ou couverture de magazine",
      "Parois, couleurs et inscriptions personnalisables",
      "Identité de marque intégrée au décor, selon le projet",
    ],
    ideal: "Mode, beauté & maisons de luxe",
  },
  {
    name: "360 Booth personnalisé",
    tag: "Le mouvement comme signature",
    image: "/images/collection-2026/plateforme-video-360-900.webp",
    alt: "Plateau vidéo 360 MySelfieBooth avec bras caméra, éclairage et tapis rouge",
    real: true,
    href: "/prestations/videobooth/",
    text: "Une expérience vidéo immersive et des contenus dynamiques pensés pour les réseaux sociaux.",
    features: [
      "Plateau vidéo immersif, fond et décor personnalisables",
      "Logo intégré aux vidéos et habillage graphique sur mesure",
      "Animations et formats validés selon la configuration",
    ],
    ideal: "Activations & lancements de produits",
  },
  {
    ...photoboothIa,
    href: `${photoboothIa.href}/`,
    photoLabel: "Extrait de la vidéo officielle",
    tag: "Votre marque dans le portrait",
    text: "Vos invités prennent la pose et découvrent leur portrait dans un univers créé à partir de votre brief.",
    features: [
      "Univers adapté à la charte et au thème de l’événement",
      "Transformation des portraits avec MySelfieStudio®",
      "Version numérique ou imprimée selon la formule",
    ],
    ideal: "Salons, activations de marque et lancements de produits",
  },
];
export const customizations = [
  [
    "01",
    "Habillage intégral",
    "Une machine qui reprend les codes visuels de votre campagne.",
  ],
  [
    "02",
    "Logo & couleurs",
    "Votre identité déclinée avec précision sur le dispositif.",
  ],
  [
    "03",
    "Fonds & photocalls",
    "Un décor sur mesure pour donner du contexte à chaque portrait.",
  ],
  [
    "04",
    "Interface tactile",
    "Un écran d'accueil brandé, selon les fonctions de la machine.",
  ],
  [
    "05",
    "Templates photo",
    "Cadres, messages et formats d'impression personnalisés.",
  ],
  [
    "06",
    "Couvertures de magazine",
    "Une mise en page éditoriale à l'image de votre marque.",
  ],
  [
    "07",
    "Vidéos animées",
    "Logo et animations graphiques, selon le dispositif retenu.",
  ],
  [
    "08",
    "Scénographie coordonnée",
    "Décors, accessoires et signalétique composent un même univers.",
  ],
  [
    "09",
    "E-mails de partage",
    "Un parcours de remise personnalisé, selon les fonctionnalités disponibles.",
  ],
];
export const events = [
  {
    title: "Salons professionnels",
    text: "Attirez le regard sur votre stand avec un parcours photo lisible et adapté au flux des visiteurs.",
    machines: "Photobooth · Cabine sur étude",
    image: "/images/ai-from-real/prestations-2026-ipadbooth.webp",
    alt: "Projection d'une borne photo compacte pour un espace professionnel",
  },
  {
    title: "Lancements & activations",
    text: "Faites entrer vos invités dans votre campagne et créez des contenus qui en prolongent l'expérience.",
    machines: "360 Booth · VogueBooth",
    image: "/images/ai-from-real/activation-360-entreprise.webp",
    alt: "Projection issue d'une installation 360 Booth dans une boutique Sephora",
  },
  {
    title: "Soirées d'entreprise & galas",
    text: "Une expérience élégante pour réunir collaborateurs, clients et partenaires autour d'un souvenir commun.",
    machines: "Miroirbooth · Photobooth",
    image: "/images/ai-from-real/accueil-pack-duo.webp",
    alt: "Projection d'un duo de machines photo dans une salle de réception",
  },
  {
    title: "Presse, influence & relations publiques",
    text: "Un parti pris éditorial pour vos invités et des portraits cohérents avec votre univers de communication.",
    machines: "VogueBooth · 360 Booth",
    image: "/images/ai-from-real/prospect-entreprise-960.webp",
    alt: "Projection de participants en tenue professionnelle autour d'un photobooth",
  },
  {
    title: "Inaugurations & boutiques",
    text: "Intégrez une animation à votre espace et accompagnez les premiers instants de votre nouvelle adresse.",
    machines: "Photobooth · Miroirbooth",
    image: "/images/ai-from-real/miroirbooth-paris-premium.webp",
    alt: "Projection d'un miroir photo doré dans un espace parisien avec vue sur la tour Eiffel",
  },
  {
    title: "Roadshows & pop-up stores",
    text: "Étudions un dispositif cohérent d'une date à l'autre, avec une organisation adaptée aux événements de plusieurs jours.",
    machines: "Photobooth · Installation sur étude",
    image: "/images/ai-from-real/prestations-2026-air360booth.webp",
    alt: "Projection d'une structure vidéo immersive pour un espace événementiel temporaire",
  },
];
export const steps = [
  [
    "Le brief",
    "Nous précisons votre identité, vos objectifs, le public, le lieu et les contraintes de production.",
  ],
  [
    "La direction créative",
    "Une proposition et une projection visuelle donnent forme à votre expérience de marque.",
  ],
  [
    "La personnalisation",
    "Habillages, interfaces et rendus sont préparés, puis soumis à votre validation.",
  ],
  [
    "La préparation",
    "Accès, alimentation, encombrement, transport et planning technique sont cadrés en amont.",
  ],
  [
    "Le jour de l'événement",
    "Livraison, installation, tests et accompagnement sur place selon la prestation convenue.",
  ],
  [
    "Les contenus",
    "Vos photos et vidéos sont remis selon les formats et modalités définis dans votre formule.",
  ],
];
export const gallery = [
  {
    image: "/images/realisations/sephora-360booth.webp",
    title: "Activation 360 Booth · Sephora",
    alt: "Photos réelles du 360 Booth MySelfieBooth chez Sephora Champs-Élysées",
    real: true,
  },
  {
    image: "/images/event-archive/goldbooth-gala.webp",
    title: "L'élégance d'une installation de gala",
    alt: "Installation réelle d'un photobooth et d'un miroir photo doré lors d'un gala",
    real: true,
  },
  {
    image: "/images/realisations-machines/tirages-gala.webp",
    title: "Le souvenir imprimé d'un gala",
    alt: "Tirages photo réels personnalisés pour un gala",
    real: true,
  },
  {
    image: "/images/ai-from-real/prestations-2026-photobooth.webp",
    title: "Une borne, votre univers",
    alt: "Projection d'une borne photo noire et dorée dans un intérieur haut de gamme",
  },
  {
    image: "/images/ai-from-real/prestations-2026-miroirbooth.webp",
    title: "L'instant portrait",
    alt: "Projection d'un miroir interactif avec cadre doré et lumière circulaire",
  },
  {
    image: "/images/ai-from-real/prestations-2026-videobooth.webp",
    title: "Une scène à 360 degrés",
    alt: "Projection d'un plateau vidéo 360 avec fond lumineux immersif",
  },
  {
    image: "/images/ai-from-real/accueil-pack-vogue.webp",
    title: "L'allure éditoriale",
    alt: "Projection d'un VogueBooth dans l'ambiance d'une réception professionnelle",
  },
  {
    image: "/images/ai-from-real/accueil-machines-panorama.webp",
    title: "Des dispositifs qui se répondent",
    alt: "Projection panoramique des machines MySelfieBooth dans un salon parisien",
  },
];
export const packages = [
  {
    name: "Corporate Essential",
    subtitle: "Le souvenir qui rassemble.",
    text: "Une animation photo personnalisée pour vos événements professionnels.",
    features: [
      "Dispositif adapté à votre format",
      "Cadre photo à votre identité",
      "Installation et remise des contenus selon formule",
    ],
  },
  {
    name: "Brand Experience",
    subtitle: "Votre marque, en immersion.",
    text: "Une machine habillée aux couleurs de l'entreprise, un décor et une expérience photo de marque.",
    features: [
      "Habillage et déclinaisons graphiques",
      "Décor et parcours invité étudiés",
      "Accompagnement défini selon le projet",
    ],
  },
  {
    name: "Signature Luxury",
    subtitle: "Une expérience singulière.",
    text: "Un concept premium avec cabine ou installation sur mesure et scénographie spécifique.",
    features: [
      "Direction créative et projection visuelle",
      "Personnalisation poussée sur étude",
      "Faisabilité technique et logistique validée en amont",
    ],
  },
];
export const faq = [
  {
    question: "Quels éléments peut-on personnaliser sur les machines ?",
    answer:
      "Selon le modèle, nous étudions l'habillage extérieur, le logo, les couleurs, l'écran d'accueil, le cadre des tirages, le fond et les éléments graphiques vidéo. Le périmètre et les fonctions disponibles sont confirmés dans la proposition avant validation.",
  },
  {
    question: "Quel délai prévoir pour une personnalisation ?",
    answer:
      "Le délai dépend de la fabrication, des impressions, des validations graphiques et du planning de l'événement. Transmettez la date, le lieu et votre charte graphique dès le premier échange : un calendrier réaliste sera confirmé après étude du brief.",
  },
  {
    question: "Les cabines photo sur mesure sont-elles disponibles en stock ?",
    answer:
      "Les cabines présentées sont des concepts de projection, pas des modèles annoncés en stock. Toute cabine fermée ou semi-ouverte fait l'objet d'une étude de faisabilité, d'un devis et d'une validation technique. Un dispositif réutilisable peut être étudié, sans engagement de disponibilité avant cette validation.",
  },
  {
    question: "Quelles contraintes techniques faut-il anticiper ?",
    answer:
      "Nous vérifions l'emprise au sol, les accès, les horaires de montage, l'alimentation électrique, les règles de sécurité et la connexion éventuelle. Les besoins varient selon le dispositif et le lieu. Décors spécifiques, installations complexes et prestations supplémentaires sont sur devis.",
  },
  {
    question: "Pouvez-vous accompagner un événement sur plusieurs jours ?",
    answer:
      "Oui, une organisation multi-jours ou multi-dates peut être étudiée selon le calendrier, les accès, le stockage, la sécurité et les besoins d'animation. La présence de l'équipe et les conditions d'exploitation sont précisées au devis.",
  },
  {
    question: "Comment sont remis les contenus et les données ?",
    answer:
      "Impression, galerie ou partage numérique dépendent de la configuration retenue. Les formats, modalités et délais de remise sont définis dans la proposition. Toute collecte de coordonnées ou reporting éventuel nécessite un cadrage préalable des fonctions disponibles, du consentement et de la destination des données.",
  },
];
