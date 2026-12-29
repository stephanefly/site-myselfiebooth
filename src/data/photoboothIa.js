import { siteConfig } from "./site";

export const photoboothIa = {
  key: "photobooth-ia",
  name: "Photobooth IA",
  href: "/photobooth-ia",
  image: "/images/editorial-ai/photobooth-ia-couverture-900.webp",
  alt: "Illustration IA d’un même portrait en tenue de soirée et en aventurière de science-fiction",
  bookingUrl: `${siteConfig.quoteUrl}?prestations=photobooth-ia`,
  short: "MySelfieStudio® transforme la photo de vos invités en portrait de cinéma, en dessin manga ou en création aux couleurs de votre marque.",
};

export const photoboothIaVideo = {
  title: "Le Photobooth IA MySelfieBooth en action",
  description: "Des invités découvrent leurs portraits transformés avec MySelfieStudio® dans trois univers, Miami, manga et cinéma. Les images de départ reconstituées sont signalées dans la vidéo.",
  uploadDate: "2026-12-23",
  duration: "PT30S",
  poster: "/images/photobooth-ia/photobooth-ia-video-univers.webp",
  webm: "/videos/photobooth-ia-demonstration.webm",
  mp4: "/videos/photobooth-ia-demonstration.mp4",
};

export const photoboothIaStyles = [
  {
    name: "Jeu vidéo & science-fiction",
    description: "Des portraits en avatars d’aventure, explorateurs de l’espace ou personnages d’une ville futuriste.",
    image: "/images/editorial-ai/photobooth-ia-aventure-spatiale.webp",
    alt: "Illustration IA d’une exploratrice en veste bleue dans une station orbitale",
  },
  {
    name: "Fantasy & mondes imaginaires",
    description: "Des idées de décors sur mesure, d’une forêt enchantée à un royaume de glace, pour prolonger le thème d’une soirée.",
    image: "/images/editorial-ai/photobooth-ia-foret-enchantee.webp",
    alt: "Illustration IA d’un duo en cape au milieu d’une forêt éclairée par des lanternes",
  },
  {
    name: "Univers de marque",
    description: "Une palette, des références visuelles, un décor et une ambiance définis avec votre équipe pour une activation ou un lancement.",
    image: "/images/editorial-ai/photobooth-ia-univers-marque.webp",
    alt: "Illustration IA d’un portrait en costume ivoire dans un décor bleu saphir et doré",
  },
  { name: "Manga & animation", description: "Traits dessinés, expressions accentuées et décors illustrés. Imaginez un portrait dans les rues d’un Tokyo de fiction ou au cœur d’une aventure animée." },
  { name: "Cinéma & couvertures", description: "Éclairage de studio, costumes et cadrage d’affiche. Du film d’espionnage à la couverture rétro, chacun prend le premier rôle." },
  { name: "Époque romantique & rétro", description: "Costumes d’époque, jardins de château et bals aux chandelles. Un même style peut prendre l’allure d’une scène de bal ou d’un portrait peint." },
];

// Each pair requires the exact input portrait and its output, with publication permission.
export const photoboothIaComparisons = [];

// Add approved case studies with a title, description and link to the published story.
export const photoboothIaProjects = [];
