export const clinic = {
  name: "Clinique RectoVerso",
  phone: "(581) 700-3338",
  phoneHref: "tel:+15817003338",
  email: "info@cliniquerectoverso.ca",
  booking: "https://www.gorendezvous.com/",
  audience: "0 à 18 ans",
  region: "grande région de Québec",
};

export type Service = {
  id: string;
  title: string;
  short: string;
  summary: string;
  examples: string;
};

export const services: Service[] = [
  {
    id: "ergotherapie",
    title: "Ergothérapie",
    short: "Motricité, sensoriel, autonomie",
    summary: "Développement moteur, sensoriel et de l’autonomie dans les activités quotidiennes.",
    examples: "Préalable scolaire, écriture, organisation, retard de développement, TDC, TSA, alimentation…",
  },
  {
    id: "orthophonie",
    title: "Orthophonie",
    short: "Langage, parole, lecture",
    summary: "Précurseurs de la communication, développement du langage oral et compréhension en lecture et en écriture.",
    examples: "Retard de langage, trouble des sons et de la parole, dyspraxie, dyslexie et dysorthographie…",
  },
  {
    id: "education-specialisee",
    title: "Éducation spécialisée",
    short: "Développement global, coaching familial",
    summary: "Développement global et langagier, comportement et coaching familial.",
    examples: "Plans d’intervention, observations, évaluation des besoins, soutien dans les milieux de vie…",
  },
  {
    id: "psychoeducation",
    title: "Psychoéducation",
    short: "Adaptation, bien-être",
    summary: "Évaluer le fonctionnement adaptatif et développer les capacités d’adaptation de l’enfant pour soutenir son bien-être.",
    examples: "Capacités d’adaptation, équilibre entre les besoins de l’enfant et son environnement…",
  },
];

export const groups = [
  {
    title: "Camp d’été spécialisé",
    text: "Stimulation intensive en ergothérapie, chaque été.",
    detail: "Camp de stimulation intensive en ergothérapie, offert chaque été. Service de réadaptation permettant aux enfants nécessitant des interventions de poursuivre leur progression durant la période estivale.",
  },
  {
    title: "Apprentissage du vélo",
    text: "Séances de groupe de 90 minutes, avec un parent.",
    detail: "Séances de groupe de 90 minutes, offertes chaque été, permettant aux jeunes, accompagnés d’un parent, d’apprendre le vélo aux côtés d’autres enfants, avec le soutien et les conseils de nos professionnels.",
  },
  {
    title: "Groupe d’écriture RectoCalli",
    text: "8 semaines pour les élèves de 1re et 2e année.",
    detail: "Intervention en ergothérapie, sous forme de groupe, offerte sur 8 semaines, permettant aux enfants de 1re et 2e année qui présentent des difficultés dans l’apprentissage de l’écriture de développer leurs compétences graphiques. Un plan d’intervention en ergo est nécessaire ou une première rencontre d’évaluation sera demandée.",
  },
  {
    title: "Formations sur mesure",
    text: "Pour les équipes scolaires et les CPE.",
    detail: "Des formations en ergothérapie conçues sur mesure selon les besoins et la réalité des équipes scolaires et des centres de la petite enfance, pour soutenir leurs interventions et l’accompagnement des enfants dans leurs milieux de vie.",
  },
];

export const locations = [
  {
    name: "Clinique RectoVerso",
    partner: false,
    address: "1170, boulevard Lebourgneuf, local 208",
    city: "Québec",
    postal: "G2K 2E3",
    map: "https://www.google.com/maps/search/?api=1&query=1170%20boulevard%20Lebourgneuf%20local%20208%20Qu%C3%A9bec%20QC",
  },
  {
    name: "Clinique Focus",
    partner: true,
    address: "3679, rue de l’Hêtrière, local 120",
    city: "Saint-Augustin-de-Desmaures",
    map: "https://www.google.com/maps/search/?api=1&query=3679%20rue%20de%20l%27H%C3%AAtri%C3%A8re%20local%20120%20Saint-Augustin-de-Desmaures%20QC",
  },
  {
    name: "Ergo l’Escargot",
    partner: true,
    address: "1175, boulevard Guillaume-Couture",
    city: "Saint-Romuald",
    map: "https://www.google.com/maps/search/?api=1&query=1175%20boulevard%20Guillaume-Couture%20Saint-Romuald%20QC%20G6W%200S2",
  },
];

export const settings = ["En clinique", "À domicile", "En garderie", "À l’école"];
