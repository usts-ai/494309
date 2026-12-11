export type WebinarStatus = "live" | "a-venir" | "replay";

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export interface Webinar {
  id: string;
  title: string;
  theme: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  status: WebinarStatus;
  image: string;
  speakerIds: string[];
  viewers?: number;
  inscriptions: number;
}

export const speakers: Speaker[] = [
  {
    id: "s1",
    name: "Camille Durand",
    role: "Directrice Innovation",
    company: "Horizon Tech",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: "s2",
    name: "Marc Lefevre",
    role: "Expert Cybersécurité",
    company: "SecureLab",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: "s3",
    name: "Sofia Benali",
    role: "Coach Leadership",
    company: "Pulse RH",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    id: "s4",
    name: "Thomas Moreau",
    role: "Product Designer",
    company: "Studio Nord",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

export const themes = [
  "Tous",
  "Innovation",
  "Marketing",
  "RH & Leadership",
  "Tech & Data",
  "Finance",
];

export const webinars: Webinar[] = [
  {
    id: "w1",
    title: "IA générative : transformer votre organisation dès demain",
    theme: "Innovation",
    description:
      "Découvrez les cas d’usage concrets de l’IA générative pour accélérer la productivité et créer de nouveaux services.",
    date: "11 déc. 2026",
    time: "11h00",
    duration: "60 min",
    status: "live",
    image:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=900&q=80",
    speakerIds: ["s1", "s4"],
    viewers: 1842,
    inscriptions: 3200,
  },
  {
    id: "w2",
    title: "Construire une marque employeur qui attire les talents",
    theme: "RH & Leadership",
    description:
      "Stratégies concrètes pour faire de votre culture d’entreprise un levier d’attraction et de rétention.",
    date: "18 déc. 2026",
    time: "14h30",
    duration: "45 min",
    status: "a-venir",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80",
    speakerIds: ["s3"],
    inscriptions: 890,
  },
  {
    id: "w3",
    title: "Zero Trust : sécuriser le cloud sans freiner l’innovation",
    theme: "Tech & Data",
    description:
      "Architecture, outils et bonnes pratiques pour déployer une approche Zero Trust à l’échelle.",
    date: "8 janv. 2027",
    time: "10h00",
    duration: "75 min",
    status: "a-venir",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=80",
    speakerIds: ["s2"],
    inscriptions: 1240,
  },
  {
    id: "w4",
    title: "Growth marketing : scaler sans brûler le budget",
    theme: "Marketing",
    description:
      "Frameworks et métriques pour piloter l’acquisition avec précision et créativité.",
    date: "2 déc. 2026",
    time: "16h00",
    duration: "50 min",
    status: "replay",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80",
    speakerIds: ["s1", "s3"],
    inscriptions: 2100,
  },
  {
    id: "w5",
    title: "Finance durable : piloter la performance RSE",
    theme: "Finance",
    description:
      "Comment intégrer les indicateurs ESG dans le reporting financier et convaincre les parties prenantes.",
    date: "28 nov. 2026",
    time: "09h30",
    duration: "55 min",
    status: "replay",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80",
    speakerIds: ["s2", "s4"],
    inscriptions: 1560,
  },
  {
    id: "w6",
    title: "Design systems : accélérer la delivery produit",
    theme: "Tech & Data",
    description:
      "Méthodes pour unifier UI, DX et gouvernance des composants à travers les équipes.",
    date: "15 janv. 2027",
    time: "15h00",
    duration: "60 min",
    status: "a-venir",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80",
    speakerIds: ["s4"],
    inscriptions: 640,
  },
];

export const stats = [
  { label: "Webinaires diffusés", value: 420, suffix: "+" },
  { label: "Participants actifs", value: 85000, suffix: "+" },
  { label: "Taux de satisfaction", value: 98, suffix: "%" },
  { label: "Heures de replay", value: 1200, suffix: "+" },
];

export const features = [
  {
    title: "Catalogue intelligent",
    text: "Filtrez par thématique, intervenant ou date et trouvez le webinaire parfait en quelques secondes.",
  },
  {
    title: "Live immersif",
    text: "Rejoignez la salle de diffusion HD à faible latence, chat et interactions en temps réel.",
  },
  {
    title: "Replays à la demande",
    text: "Revivez chaque session quand vous voulez, sur desktop ou mobile, avec qualité adaptative.",
  },
  {
    title: "Espace personnel",
    text: "Suivez vos inscriptions, rappels et historiques de visionnage depuis un tableau de bord clair.",
  },
];
