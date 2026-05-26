export const exercises = [
  {
    id: "1",
    title: "Addition",
    contract: "Addition",
    tag: "view + pure",
    accent: "emerald",
    summary: "Deux variables d'etat, une addition stockee et une addition parametree.",
  },
  {
    id: "2",
    title: "Conversion Ether / Wei",
    contract: "CryptoConverter",
    tag: "unites",
    accent: "amber",
    summary: "Conversion directe entre Ether et Wei sans etat persistant.",
  },
  {
    id: "3",
    title: "Gestion de chaines",
    contract: "GestionChaines",
    tag: "string",
    accent: "violet",
    summary: "Message stocke, concatenation, longueur et comparaison de chaines.",
  },
  {
    id: "4",
    title: "Nombre positif",
    contract: "Positif",
    tag: "conditions",
    accent: "cyan",
    summary: "Verification booleenne d'un entier positif ou nul.",
  },
  {
    id: "5",
    title: "Parite",
    contract: "Parite",
    tag: "modulo",
    accent: "rose",
    summary: "Detection d'un entier pair ou impair avec l'operateur modulo.",
  },
  {
    id: "6",
    title: "Tableau et somme",
    contract: "TableauSomme",
    tag: "array",
    accent: "lime",
    summary: "Tableau dynamique, ajout d'elements, lecture indexee et somme.",
  },
  {
    id: "7",
    title: "Rectangle",
    contract: "Rectangle",
    tag: "heritage",
    accent: "indigo",
    summary: "Heritage depuis Forme, coordonnees, dimensions et surface.",
  },
  {
    id: "8",
    title: "Payment",
    contract: "Payment",
    tag: "payable",
    accent: "coral",
    summary: "Reception d'Ethers, solde du contrat et retrait par le destinataire.",
  },
];

export function getExercise(id) {
  return exercises.find((exercise) => exercise.id === id);
}
