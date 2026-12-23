import type { SituationCopy } from "@/content/situations";
import type { Situation } from "@/content/guide-slugs";

const t = {
  addAlt: "Ajout d'une dépense dans Orti (en anglais) : montant, catégorie et mode de partage",
  splitAlt: "Écran de partage d'Orti (en anglais) : Égal, Montant et Pourcentage, qui participe et la part de chacun",
  payAlt: "Enregistrement d'un paiement dans Orti (en anglais) : qui, à qui, combien",
  payStep: "Paie par virement ou en espèces. Ensuite, enregistre-le dans Orti et la dette disparaît.",
  scanText: "Tape le montant ou scanne le ticket : le montant, la catégorie et la date se remplissent tout seuls.",
  noApp: "Pas de problème, ajoute cette personne au groupe avec son prénom. Elle pourra rejoindre le groupe plus tard avec un lien, un QR code ou un code à 6 chiffres et reprendre son nom.",
  offline: "Pas de souci. Orti marche aussi hors ligne, tu continues à ajouter tes dépenses.",
  noMoney: "Non. Orti ne déplace pas d'argent. Tu paies toi-même par virement ou en espèces, puis tu l'enregistres dans l'appli.",
};
const noMoneyQ = "Est-ce qu'Orti envoie l'argent ?";

export const situationsFr: Record<Situation, SituationCopy> = {
  tatil: {
    title: "Le voyage se termine. Les comptes aussi.",
    lead: "Partager les frais de voyage sans tableur : la personne qui paie l'hôtel, l'essence ou le dîner l'ajoute, et Orti fait le partage. Au retour, on sait qui rembourse qui, et combien.",
    stepsTitle: "Partager les frais de voyage en quatre étapes",
    steps: [
      { image: "06-invite-preview", alt: "Écran d'invitation d'Orti (en anglais) : rejoindre le groupe « Lisbon Trip » en choisissant un des noms", title: "Crée le groupe, écris les prénoms", text: "Tes amis n'ont pas besoin de télécharger l'appli. Ils peuvent rejoindre le groupe plus tard avec un lien, un QR code ou un code à 6 chiffres et reprendre leur nom." },
      { image: "04-add-expense", alt: t.addAlt, title: "La personne qui paie ajoute la dépense", text: t.scanText },
      { image: "03-group-detail", alt: "Écran de groupe d'Orti (en anglais) : Ali te doit 160 $", title: "Qui doit combien à qui, toujours visible", text: "Les comptes se mettent à jour à chaque dépense. Même au milieu du voyage, personne n'a à deviner." },
      { image: "03b-group-settled", alt: "Écran de groupe d'Orti (en anglais) : tout est réglé", title: "Au retour, régler en peu de paiements", text: "Orti défait le nœud. Payez par virement ou en espèces, enregistrez, c'est réglé." },
    ],
    factsTitle: "Ce qui arrive en voyage",
    facts: [
      { title: "Si vous êtes à l'étranger", text: "Entre chaque dépense dans la devise dans laquelle tu as payé. Orti propose plus de 30 devises." },
      { title: "S'il n'y a pas de réseau", text: "En montagne, en bateau, en avion : tu peux ajouter des dépenses sans internet." },
      { title: "Si vous faites une cagnotte", text: "Chacun met une somme au départ, et les petites dépenses en sortent. Orti a une cagnotte commune pour le groupe." },
      { title: "Si tout le monde ne fait pas tout", text: "Deux personnes seulement ont fait la sortie en bateau ? Partagez cette dépense entre elles : à parts égales, par montant ou en pourcentage." },
    ],
    readTitle: "À lire avant de partir",
    readText: "Cinq guides courts : une liste de préparation, des tableaux pour décider et des exemples avec de vrais chiffres.",
    faqTitle: "Questions sur les voyages",
    faq: [
      { q: "Et si on dépense dans une autre devise à l'étranger ?", a: "Tu entres chaque dépense dans la devise dans laquelle tu as payé. Orti propose plus de 30 devises." },
      { q: "Et s'il n'y a pas de réseau ?", a: t.offline },
      { q: "Et si quelqu'un ne télécharge pas l'appli ?", a: t.noApp },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  ev: {
    title: "La fin du mois arrive, et personne ne court après personne.",
    lead: "Les dépenses de la coloc, au clair : loyer, électricité, internet, courses. La personne qui paie ajoute la dépense, Orti partage, et à la fin du mois on sait qui rembourse qui, et combien.",
    stepsTitle: "Les comptes de la coloc en quatre étapes",
    steps: [
      { image: "02-groups", alt: "Écran des groupes d'Orti (en anglais) : Lisbon Trip, Flatmates et Friday Dinner", title: "Crée un groupe pour la coloc", text: "Ajoute tes colocs par leur prénom. Ceux qui veulent peuvent rejoindre le groupe plus tard avec un lien, un QR code ou un code à 6 chiffres." },
      { image: "04-add-expense", alt: t.addAlt, title: "La personne qui paie la facture l'ajoute", text: t.scanText },
      { image: "04b-split", alt: t.splitAlt, title: "Ajuste quand les parts ne sont pas égales", text: "Si les chambres sont différentes ou si quelqu'un était absent ce mois-là, partagez par montant ou en pourcentage." },
      { image: "07-record-payment", alt: t.payAlt, title: "Paie en fin de mois et enregistre-le", text: t.payStep },
    ],
    factsTitle: "Ce qui arrive en coloc",
    facts: [
      { title: "Si les chambres ne se valent pas", text: "Partagez le loyer par montant ou en pourcentage : chacun connaît sa part dès le départ." },
      { title: "Si le ticket de caisse est long", text: "Scanne-le ; le montant, la catégorie et la date se remplissent tout seuls." },
      { title: "Si quelqu'un emménage", text: "Ajoute la nouvelle personne par son prénom. Pas besoin d'attendre qu'elle ait l'appli ; elle pourra rejoindre le groupe plus tard et reprendre son nom." },
      { title: "Si la coloc n'est pas ton seul groupe", text: "Coloc, voyages, amis : les 3 premiers groupes que tu crées sont gratuits." },
    ],
    readTitle: "À lire avec tes colocs",
    readText: "Cinq guides courts : factures, courses, loyer, déménagement et caution.",
    faqTitle: "Questions de coloc",
    faq: [
      { q: "Et si mon coloc ne télécharge pas l'appli ?", a: t.noApp },
      { q: "Faut-il partager le loyer à parts égales ?", a: "Non. Chaque dépense peut être partagée à parts égales, par montant ou en pourcentage." },
      { q: "Combien de dépenses et de personnes puis-je ajouter ?", a: "Autant que tu veux. Dans la version gratuite, les dépenses et les participants sont illimités." },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  arkadas: {
    title: "L'addition arrive. La bonne humeur reste.",
    lead: "Partager l'addition entre amis : le dîner du vendredi, le cadeau commun, les cafés. La personne qui paie ajoute la dépense, Orti partage, et les petites dettes ne s'accumulent pas.",
    stepsTitle: "Partager l'addition en quatre étapes",
    steps: [
      { image: "11-receipt-scan", alt: "Ajout d'une dépense dans Orti (en anglais) : catégorie Courses, à parts égales entre quatre personnes", title: "Scanne le ticket quand l'addition arrive", text: "Le montant, la catégorie et la date se remplissent tout seuls. Ou saisis-les toi-même." },
      { image: "04b-split", alt: t.splitAlt, title: "À parts égales ou chacun sa commande ?", text: "Égal, Montant ou Pourcentage : prenez ce qui convient à la table." },
      { image: "14-friend-detail", alt: "Écran d'un ami dans Orti (en anglais) : trois groupes en commun avec Ali, qui te doit 190,65 $", title: "Vois où tu en es avec chacun", text: "Ton solde avec une personne, tous groupes communs confondus, sur un seul écran." },
      { image: "07-record-payment", alt: t.payAlt, title: "Enregistre-le une fois payé", text: t.payStep },
    ],
    factsTitle: "Ce qui arrive entre amis",
    facts: [
      { title: "Si tout le monde n'a pas mangé pareil", text: "Partagez l'addition par montant : le plat cher est payé par la personne qui l'a commandé." },
      { title: "Si c'est toujours la même personne qui paie", text: "Ajoutez chaque paiement et laissez les chiffres dire qui a le plus avancé." },
      { title: "Si réclamer te gêne", text: "Il y a des rappels tout prêts en six tons, du poli au formel. Tu peux les modifier avant de les envoyer." },
      { title: "Si les dettes s'emmêlent", text: "Orti ramène les dettes du groupe au plus petit nombre de paiements et te dit qui envoie quoi à qui." },
    ],
    readTitle: "À lire avant de passer à table",
    readText: "Cinq guides courts : des messages prêts à envoyer, des tableaux pour décider et des exemples avec de vrais chiffres.",
    faqTitle: "Questions entre amis",
    faq: [
      { q: "Et si un ami ne télécharge pas l'appli ?", a: t.noApp },
      { q: "Faut-il partager l'addition à parts égales ?", a: "Non. Chaque dépense peut être partagée à parts égales, par montant ou en pourcentage." },
      { q: "Et s'il n'y a pas de réseau ?", a: t.offline },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
};
