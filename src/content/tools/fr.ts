import type { ToolCopy } from "../tools";

export const toolsFr: ToolCopy = {
  ui: {
    title: "Calculateurs gratuits",
    others: "Autres calculateurs",
    note: "Les chiffres sont un exemple : remplace-les par les tiens. Tout se calcule dans ton navigateur ; ce que tu écris n'est ni envoyé ni enregistré.",
    clear: "Effacer l'exemple",
    remove: "Retirer",
    copy: "Copier le résultat",
    copied: "Copié",
    how: "Comment c'est calculé",
    faq: "Questions",
    read: "À lire aussi",
  },
  split: {
    meta: { title: "Partage de frais : calculer qui doit combien à qui · Orti", description: "Calcul en ligne gratuit du partage de frais entre amis : note qui a payé quoi et vois qui doit combien à qui, en peu de paiements. Sans inscription." },
    name: "Partage de frais entre amis",
    card: "Plusieurs dépenses, plusieurs personnes : qui paie qui, et combien.",
    title: "Partage de frais : qui doit combien à qui ?",
    lead: "Note qui a payé quoi. Le calculateur trouve la part de chaque personne et te dit qui doit combien à qui. Sans inscription.",
    f: {
      people: "Personnes", name: "Prénom", person: "Personne {n}", addPerson: "Ajouter une personne",
      expenses: "Dépenses", what: "Pour quoi", amount: "Montant", paidBy: "Payé par", sharedBy: "Qui participe ?", addExpense: "Ajouter une dépense",
      result: "Qui paie qui", pay: "{from} paie {amount} à {to}", even: "Personne ne doit rien à personne.", total: "Total", paid: "Payé", share: "Part",
      example: ["Hôtel", "Courses", "Taxi"],
    },
    how: [
      { title: "Chaque dépense est partagée", text: "Une dépense est partagée à parts égales entre les personnes cochées en dessous. Si quelqu'un n'était pas là, décoche son nom : cette dépense ne lui coûte rien." },
      { title: "Payé moins la part", text: "Pour chaque personne, on retire sa part de ce qu'elle a payé. Au-dessus de zéro, on lui doit de l'argent ; en dessous, c'est elle qui en doit." },
      { title: "Peu de paiements", text: "La personne qui doit le plus paie celle qui doit recevoir le plus, et ainsi de suite. Il y a toujours moins de paiements que de personnes." },
    ],
    faq: [
      { q: "Faut-il un compte ?", a: "Non. Le calculateur est gratuit et s'ouvre dans le navigateur, sans rien installer." },
      { q: "La liste est-elle enregistrée ?", a: "Non. Si tu fermes ou recharges la page, la liste disparaît. Copie d'abord le résultat et envoie-le au groupe." },
      { q: "Et si on a payé dans plusieurs devises ?", a: "Convertis tout dans une seule devise avant de saisir ; le calculateur additionne les chiffres tels quels. Dans l'appli Orti, tu saisis chaque dépense dans la devise où tu l'as payée." },
      { q: "Et si les dépenses continuent ?", a: "Une liste que tout le monde peut compléter est alors plus simple. Dans l'appli Orti, la personne qui paie ajoute la dépense, même hors ligne, et les 3 premiers groupes que tu crées sont gratuits." },
    ],
  },
  rent: {
    meta: { title: "Partage du loyer : calcul au prorata ou par chambre · Orti", description: "Calcul du loyer en colocation selon la chambre, ou des frais de couple au prorata des salaires. Gratuit, sans inscription, dans ton navigateur." },
    name: "Partage du loyer",
    card: "Selon la taille des chambres, ou au prorata des revenus.",
    title: "Partage du loyer : par chambre ou au prorata des revenus",
    lead: "Des chambres inégales, ou des salaires différents ? Indique le loyer, choisis le critère et vois ce que paie chaque personne.",
    f: {
      modes: ["Par chambre", "Selon les revenus"], total: "Loyer et charges par mois", rooms: "Chambres", room: "Chambre {n}", size: "Surface (m²)", heads: "Personnes", addRoom: "Ajouter une chambre",
      shared: "Part du loyer pour les espaces communs (%)", sharedHint: "Cuisine, salon, salle de bain : cette part se divise par personne, le reste selon la taille des chambres.",
      people: "Personnes", person: "Personne {n}", income: "Revenu par mois", addPerson: "Ajouter une personne", name: "Prénom", roomName: "Nom", result: "Qui paie combien", each: "{amount} par personne",
      example: { total: "1200", incomes: ["3000", "2000"] },
    },
    how: [
      { title: "Par chambre", text: "La part des espaces communs est divisée par le nombre de personnes du logement. Le reste va aux chambres selon leur surface : une chambre deux fois plus grande en supporte deux fois plus." },
      { title: "Deux personnes dans une chambre", text: "Mets 2 comme nombre de personnes pour cette chambre. La part de la chambre reste celle d'une seule chambre, mais les deux comptent pour les espaces communs." },
      { title: "Au prorata des revenus", text: "Le revenu de chaque personne est divisé par le total des revenus. Qui gagne 60 % du total paie 60 % du loyer et des charges." },
    ],
    faq: [
      { q: "Chambre ou revenus : qu'est-ce qui est le plus juste ?", a: "En colocation, on s'accorde plus facilement sur la surface, car personne n'a à dire son salaire. Les couples et les amis proches aux salaires très différents préfèrent souvent le prorata. Décidez ensemble avant de choisir les chambres." },
      { q: "Quelle part du loyer pour les espaces communs ?", a: "Il n'y a pas de règle fixe. La moitié est un bon point de départ ; avec un grand salon et de petites chambres, montez plus haut." },
      { q: "Salaire net ou brut ?", a: "Les deux conviennent, tant que tout le monde prend le même. Le net est plus proche de ce que chaque personne peut vraiment dépenser." },
      { q: "Peut-on partager les charges de la même façon ?", a: "Oui. Ajoutez-les au total, ou calculez-les à part : le loyer par chambre, et l'électricité, l'eau et internet à parts égales." },
    ],
  },
  fuel: {
    meta: { title: "Calcul du partage d'essence et de péage · Orti", description: "Calcule l'essence d'un trajet et partage-la entre les personnes de la voiture, péages et parking compris. Gratuit et sans inscription." },
    name: "Partage de l'essence",
    card: "Essence, péages et parking d'un trajet, par personne.",
    title: "Calcul du partage d'essence pour un trajet",
    lead: "Distance, consommation et prix au litre : vois ce que coûte le trajet et ce que paie chaque personne.",
    f: {
      units: [{ id: "metric", label: "L/100 km", distance: "Distance (km)", consumption: "Consommation (L/100 km)", price: "Prix du litre", volume: "L", example: ["450", "7", "1,80"] }],
      unitLabel: "Unité", extras: "Péages et parking", people: "Personnes dans la voiture, au volant compris", round: "Aller-retour (distance doublée)", driver: "La personne au volant paie aussi",
      result: "Par personne", used: "Essence", fuelCost: "Coût de l'essence", total: "Total", text: "Essence {fuel}, péages et parking {extras}, total {total}. Par personne : {each}.",
    },
    how: [
      { title: "L'essence du trajet", text: "Distance multipliée par la consommation, divisée par 100 : on obtient les litres brûlés sur le trajet." },
      { title: "L'essence plus les péages", text: "Les litres sont multipliés par le prix du litre. On y ajoute les péages et le parking." },
      { title: "Divisé entre ceux qui paient", text: "Le total est partagé à parts égales entre les personnes de la voiture. Si la personne au volant ne paie pas, seuls les passagers partagent." },
    ],
    faq: [
      { q: "La personne au volant paie-t-elle l'essence ?", a: "C'est au groupe de décider. Certains l'exemptent parce que sa voiture s'use, d'autres divisent entre tous. Parlez-en avant le premier plein." },
      { q: "Où trouver la consommation de ma voiture ?", a: "La plupart des voitures affichent la moyenne au tableau de bord. Sinon, fais deux fois le plein : divise les litres du second par les kilomètres parcourus, puis multiplie par 100." },
      { q: "Et si quelqu'un ne fait que l'aller ?", a: "Calculez l'aller et le retour séparément, chacun avec le nombre de personnes présentes dans la voiture." },
    ],
  },
};
