// ============================
// CONFIGURATION
// ============================
export const CONFIG = {
  companyName: "Nanny Agency",
  phone: "+33123456789",
  whatsapp: "+33123456789",
  email: "contact@nannyagency.fr",
  quoteUrl: "https://example.com/devis",
  serviceAreas: ["Paris", "Lyon", "Marseille"], // Empty if not specified
  businessHours: "Lun-Ven: 8h-18h, Sam: 9h-17h", // Empty if not specified
}

// ============================
// KNOWLEDGE BASE
// ============================
export interface Intent {
  service: string
  intent: string
  keywords: string[]
  synonyms: string[]
  answer: string
  followUps?: string[]
  cta?: string
}

export const knowledgeBase: Intent[] = [
  // ============================
  // ENTRETIEN MÉNAGER
  // ============================
  {
    service: "menage",
    intent: "presentation",
    keywords: ["entretien", "ménage", "nettoyage", "nettoyer", "propre", "service"],
    synonyms: ["ménager", "propreté", "cleaning", "faire le ménage"],
    answer: `Nous serions ravis de vous accompagner avec notre service d'entretien ménager professionnel. Nous vous garantissons un logement impeccable grâce à notre personnel qualifié et nos produits de qualité. Comment pouvons-nous vous aider plus précisément ?`,
    followUps: ["Quelles tâches incluses ?", "Tarifs entretien", "Demander un devis"],
  },
  {
    service: "menage",
    intent: "taches_incluses",
    keywords: ["tâches", "inclus", "fait", "compris", "prestations", "travaux"],
    synonyms: ["services inclus", "ce qui est fait", "travail effectué"],
    answer: `Avec plaisir ! Nos prestations standard comprennent : dépoussiérage complet, nettoyage des sols, entretien de la cuisine (plan de travail, évier, plaques), de la salle de bain (sanitaires, douche/baignoire), aspiration, et vidage des poubelles. Nous proposons également des prestations additionnelles selon vos besoins spécifiques.`,
    followUps: ["Repassage inclus ?", "Ménage fin de bail ?", "Produits fournis ?"],
  },
  {
    service: "menage",
    intent: "repassage",
    keywords: ["repassage", "repasser", "linge", "fer", "vêtements"],
    synonyms: ["pressing", "repassage linge"],
    answer: `Certainement ! Le repassage est disponible en option supplémentaire. Nous pouvons prendre en charge votre linge lors de nos interventions. Pour obtenir plus de détails sur les tarifs, je vous invite à demander un devis personnalisé.`,
    followUps: ["Demander un devis", "Autres services ?"],
  },
  {
    service: "menage",
    intent: "menage_profond",
    keywords: ["profond", "grand", "complet", "approfondi", "intensif"],
    synonyms: ["nettoyage en profondeur", "grand nettoyage", "deep cleaning"],
    answer: `Excellente question ! Nous proposons des ménages approfondis comprenant le nettoyage des vitres, le dépoussiérage derrière les meubles, la désinfection complète, le nettoyage des appareils électroménagers, et bien plus encore. C'est la solution idéale pour un nettoyage de printemps ou après des travaux.`,
    followUps: ["Ménage fin de bail ?", "Demander un devis", "Fréquence possible ?"],
  },
  {
    service: "menage",
    intent: "fin_de_bail",
    keywords: ["bail", "déménagement", "état des lieux", "quitter", "fin"],
    synonyms: ["nettoyage fin de bail", "départ logement"],
    answer: `Nous serions ravis de vous accompagner ! Notre service de ménage de fin de bail vous garantit un logement impeccable pour votre état des lieux de sortie. Nous effectuons un nettoyage complet et minutieux, conforme aux exigences des bailleurs.`,
    followUps: ["Demander un devis", "Délai d'intervention ?"],
  },
  {
    service: "menage",
    intent: "frequence",
    keywords: ["fréquence", "combien", "fois", "régulier", "hebdomadaire", "mensuel"],
    synonyms: ["planning", "récurrence", "périodicité"],
    answer: `Nous nous adaptons entièrement à vos besoins ! La fréquence de nos interventions peut être ponctuelle, hebdomadaire, bi-hebdomadaire ou mensuelle. Plus la fréquence est régulière, plus nous pouvons vous proposer des tarifs avantageux.`,
    followUps: ["Tarifs selon fréquence ?", "Demander un devis"],
  },
  {
    service: "menage",
    intent: "produits",
    keywords: ["produits", "matériel", "fourni", "écologique", "bio"],
    synonyms: ["équipement", "produits d'entretien"],
    answer: `Nous fournissons tous les produits et le matériel nécessaires pour votre confort. Nous utilisons des produits professionnels de qualité et pouvons également utiliser des produits écologiques sur demande. Si vous préférez utiliser vos propres produits, nous pouvons bien sûr nous adapter.`,
    followUps: ["Demander un devis", "Autres questions ?"],
  },
  {
    service: "menage",
    intent: "tarifs",
    keywords: ["prix", "tarif", "coût", "coûte", "payé", "facture", "€"],
    synonyms: ["montant", "budget", "combien"],
    answer: `Nos tarifs sont personnalisés selon la surface, la fréquence des prestations et les services demandés. Pour obtenir un tarif précis adapté à vos besoins, je vous invite à demander un devis gratuit et sans engagement. Nous vous répondrons rapidement.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
    cta: "devis",
  },

  // ============================
  // GARDE D'ENFANTS
  // ============================
  {
    service: "enfants",
    intent: "presentation",
    keywords: ["garde", "enfants", "enfant", "baby", "nounou", "babysitting"],
    synonyms: ["garderie", "babysitter", "assistante maternelle"],
    answer: `Nous serions honorés de prendre soin de vos enfants ! Notre service de garde d'enfants vous propose des professionnels qualifiés et soigneusement vérifiés pour assurer la sécurité et le bien-être de vos enfants. Que ce soit pour une garde ponctuelle ou régulière, nous nous adaptons à vos besoins avec bienveillance.`,
    followUps: ["Garde ponctuelle ?", "Garde régulière ?", "Après l'école ?"],
  },
  {
    service: "enfants",
    intent: "ponctuelle",
    keywords: ["ponctuel", "occasionnel", "une fois", "soirée", "weekend"],
    synonyms: ["garde occasionnelle", "babysitting"],
    answer: `Avec plaisir ! Nous proposons des gardes ponctuelles pour vos soirées, weekends ou événements spéciaux. Nos intervenants qualifiés peuvent s'occuper de vos enfants à votre domicile en toute sécurité et dans la bonne humeur.`,
    followUps: ["Disponibilités ?", "Tarifs garde ponctuelle ?", "Demander un devis"],
  },
  {
    service: "enfants",
    intent: "reguliere",
    keywords: ["régulier", "régulière", "hebdomadaire", "quotidien", "permanent"],
    synonyms: ["garde à temps plein", "garde permanente"],
    answer: `Excellente décision pour la stabilité de vos enfants ! Pour une garde régulière, nous pouvons vous proposer un intervenant dédié qui suivra vos enfants de manière continue. Cela permet de créer une relation de confiance stable et rassurante pour toute la famille.`,
    followUps: ["Planning possible ?", "Tarifs garde régulière ?", "Demander un devis"],
  },
  {
    service: "enfants",
    intent: "apres_ecole",
    keywords: ["école", "sortie", "après", "récupérer", "chercher", "périscolaire"],
    synonyms: ["sortie d'école", "garde périscolaire"],
    answer: `Nous serions ravis d'accompagner vos enfants après l'école ! Nos intervenants peuvent les récupérer à la sortie, les ramener à la maison en toute sécurité, leur donner le goûter, et les accompagner dans leurs activités ou devoirs jusqu'à votre retour.`,
    followUps: ["Aide aux devoirs ?", "Demander un devis"],
  },
  {
    service: "enfants",
    intent: "devoirs",
    keywords: ["devoirs", "aide", "scolaire", "étude", "leçons"],
    synonyms: ["soutien scolaire", "aide éducative"],
    answer: `Bien sûr ! Nos intervenants peuvent aider vos enfants avec leurs devoirs et leçons de manière bienveillante. Pour du soutien scolaire plus approfondi, nous vous recommandons toutefois de faire appel à des enseignants spécialisés.`,
    followUps: ["Garde après l'école ?", "Demander un devis"],
  },
  {
    service: "enfants",
    intent: "age",
    keywords: ["âge", "ans", "bébé", "nourrisson", "petit", "grand"],
    synonyms: ["tranche d'âge", "quel âge"],
    answer: `Nous accueillons avec joie les enfants de tous âges, des tout-petits nourrissons aux adolescents ! Nos intervenants sont formés aux spécificités de chaque tranche d'âge et adaptent leur accompagnement avec attention et professionnalisme.`,
    followUps: ["Qualifications ?", "Demander un devis"],
  },
  {
    service: "enfants",
    intent: "securite",
    keywords: ["sécurité", "sûr", "confiance", "qualifié", "vérifié", "diplôme"],
    synonyms: ["fiabilité", "qualification", "certification"],
    answer: `La sécurité de vos enfants est notre priorité absolue et nous la prenons très au sérieux. Tous nos intervenants sont rigoureusement sélectionnés, vérifiés (extrait de casier judiciaire), et possèdent les qualifications nécessaires. Beaucoup ont également des formations en petite enfance ou aux premiers secours.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
  },
  {
    service: "enfants",
    intent: "tarifs",
    keywords: ["prix", "tarif", "coût", "coûte", "payé"],
    synonyms: ["montant", "budget"],
    answer: `Nos tarifs sont personnalisés selon le type de garde (ponctuelle/régulière), le nombre d'enfants, les horaires et les prestations demandées. Pour un tarif adapté à votre situation, je vous invite à demander un devis gratuit et sans engagement.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
    cta: "devis",
  },

  // ============================
  // ACCOMPAGNEMENT AÎNÉS
  // ============================
  {
    service: "aines",
    intent: "presentation",
    keywords: ["aînés", "âgés", "personnes âgées", "seniors", "accompagnement", "aide"],
    synonyms: ["accompagnement seniors", "aide aux personnes âgées"],
    answer: `Nous serions honorés d'accompagner vos proches âgés avec respect et bienveillance. Notre service d'accompagnement des aînés offre une présence attentionnée et un soutien au quotidien pour les aider à maintenir leur autonomie et leur bien-être à domicile.`,
    followUps: ["Compagnie ?", "Aide aux repas ?", "Courses ?"],
  },
  {
    service: "aines",
    intent: "compagnie",
    keywords: ["compagnie", "visite", "présence", "parler", "discussion", "solitude"],
    synonyms: ["accompagnement social", "présence"],
    answer: `Avec grand plaisir ! Nous proposons des visites de compagnie chaleureuses pour rompre l'isolement. Nos intervenants bienveillants passent du temps de qualité avec la personne : discussions, jeux, lecture, promenade, ou simplement une présence rassurante et réconfortante.`,
    followUps: ["Promenades ?", "Fréquence des visites ?", "Demander un devis"],
  },
  {
    service: "aines",
    intent: "courses",
    keywords: ["courses", "achats", "magasin", "ravitaillement", "commission"],
    synonyms: ["faire les courses", "achats alimentaires"],
    answer: `Certainement ! Nos intervenants peuvent accompagner la personne pour faire ses courses ou les effectuer à sa place selon ses besoins et préférences. Nous veillons toujours à respecter ses habitudes et ses choix avec attention.`,
    followUps: ["Aide aux repas ?", "Demander un devis"],
  },
  {
    service: "aines",
    intent: "repas",
    keywords: ["repas", "cuisine", "manger", "préparer", "nourriture", "alimentation"],
    synonyms: ["préparation des repas", "aide alimentaire"],
    answer: `Bien sûr ! Nous pouvons aider avec bienveillance à la préparation des repas, au service, et veiller à ce que la personne s'alimente correctement. Nos intervenants respectent scrupuleusement les régimes spéciaux et les préférences alimentaires de chacun.`,
    followUps: ["Courses incluses ?", "Demander un devis"],
  },
  {
    service: "aines",
    intent: "promenades",
    keywords: ["promenade", "sortie", "marche", "balade", "extérieur"],
    synonyms: ["accompagnement promenade", "sortie extérieure"],
    answer: `Avec plaisir ! Nous accompagnons les personnes âgées lors de promenades agréables, à pied ou en fauteuil roulant selon leurs capacités. Ces moments sont précieux pour leur moral, leur santé physique et pour maintenir un lien social enrichissant avec l'extérieur.`,
    followUps: ["Compagnie ?", "Demander un devis"],
  },
  {
    service: "aines",
    intent: "rendez_vous",
    keywords: ["rendez-vous", "médecin", "rdv", "accompagner", "transport", "hôpital"],
    synonyms: ["accompagnement médical", "transport médical"],
    answer: `Nous serions ravis d'accompagner votre proche ! Nos intervenants peuvent l'accompagner à ses rendez-vous médicaux, administratifs ou autres avec attention. Ils assurent le transport (si véhiculés) et offrent une présence rassurante et soutenante lors du rendez-vous.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
  },
  {
    service: "aines",
    intent: "stimulation",
    keywords: ["stimulation", "activités", "jeux", "mémoire", "cognitive"],
    synonyms: ["activités cognitives", "stimulation cognitive"],
    answer: `Excellente idée ! Nous proposons des activités stimulantes et adaptées : jeux de société, lecture, puzzles, conversations enrichissantes, exercices de mémoire. Ces moments contribuent au maintien des capacités cognitives et au bien-être général de la personne.`,
    followUps: ["Compagnie ?", "Demander un devis"],
  },
  {
    service: "aines",
    intent: "securite_aines",
    keywords: ["sécurité", "formation", "qualifié", "urgence"],
    synonyms: ["fiabilité", "qualification"],
    answer: `La sécurité et le bien-être de vos proches nous tiennent à cœur. Nos intervenants sont spécialement formés à l'accompagnement des personnes âgées et sensibilisés aux situations d'urgence. Ils savent alerter rapidement les proches ou les services médicaux si nécessaire. La bienveillance, le respect et la dignité sont au cœur de toutes nos interventions.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
  },
  {
    service: "aines",
    intent: "tarifs_aines",
    keywords: ["prix", "tarif", "coût", "coûte"],
    synonyms: ["montant", "budget"],
    answer: `Nos tarifs pour l'accompagnement des aînés sont personnalisés selon le type d'aide, la fréquence et la durée des interventions. Pour obtenir un devis adapté aux besoins spécifiques de votre proche, je vous invite à nous contacter. Nous vous répondrons avec attention et rapidité.`,
    followUps: ["Demander un devis", "Parler à un conseiller"],
    cta: "devis",
  },

  // ============================
  // GÉNÉRAL
  // ============================
  {
    service: "general",
    intent: "devis",
    keywords: ["devis", "estimation", "tarif personnalisé", "prix précis"],
    synonyms: ["demande de devis", "obtenir un tarif"],
    answer: `Avec plaisir ! Pour obtenir un devis gratuit et personnalisé adapté à vos besoins, vous pouvez :\n• Cliquer sur le bouton "Devis" ci-dessus\n• Nous appeler au ${CONFIG.phone}\n• Nous écrire à ${CONFIG.email}\n\nNous reviendrons vers vous très rapidement avec une proposition sur mesure.`,
    followUps: ["Appeler maintenant", "Envoyer un email"],
    cta: "devis",
  },
  {
    service: "general",
    intent: "disponibilites",
    keywords: ["disponible", "disponibilité", "quand", "horaires", "date"],
    synonyms: ["planning", "créneau"],
    answer: CONFIG.businessHours
      ? `Nous sommes à votre disposition : ${CONFIG.businessHours}. Pour connaître nos disponibilités précises pour une intervention, n'hésitez pas à nous contacter en nous indiquant vos dates et créneaux souhaités. Nous ferons notre maximum pour nous adapter à votre emploi du temps.`
      : `Pour connaître nos disponibilités, nous vous invitons à nous contacter par téléphone ou via notre formulaire de devis en précisant vos dates et créneaux souhaités. Nous ferons notre possible pour répondre à vos besoins.`,
    followUps: ["Demander un devis", "Appeler"],
  },
  {
    service: "general",
    intent: "zones",
    keywords: ["zone", "secteur", "ville", "où", "géographique", "intervenir"],
    synonyms: ["zone d'intervention", "secteur géographique"],
    answer:
      CONFIG.serviceAreas.length > 0
        ? `Nous intervenons avec plaisir dans les zones suivantes : ${CONFIG.serviceAreas.join(", ")}. Pour vérifier si nous couvrons votre secteur, n'hésitez pas à nous contacter. Nous étudierons votre demande avec attention.`
        : `Pour connaître nos zones d'intervention, nous vous invitons à nous contacter en précisant votre ville ou code postal. Nous vous confirmerons rapidement et avec plaisir si nous pouvons intervenir chez vous.`,
    followUps: ["Demander un devis", "Contacter"],
  },
  {
    service: "general",
    intent: "reservation",
    keywords: ["réserver", "réservation", "commander", "prendre rendez-vous"],
    synonyms: ["booking", "rdv"],
    answer: `Nous serions ravis de vous accompagner ! Pour réserver nos services, vous pouvez :\n1. Demander un devis via notre formulaire en ligne\n2. Nous appeler directement\n3. Nous contacter par WhatsApp\n\nNous confirmerons ensemble avec attention la date, l'heure et tous les détails de l'intervention.`,
    followUps: ["Demander un devis", "Appeler", "WhatsApp"],
  },
  {
    service: "general",
    intent: "annulation",
    keywords: ["annuler", "annulation", "reporter", "changer", "modifier"],
    synonyms: ["annulation rdv", "modification"],
    answer: `Nous comprenons que les imprévus arrivent ! Pour toute annulation ou modification de rendez-vous, merci de bien vouloir nous prévenir le plus tôt possible. Nos conditions d'annulation vous seront précisées lors de la réservation. N'hésitez surtout pas à nous contacter pour tout changement, nous ferons notre maximum pour nous adapter.`,
    followUps: ["Parler à un conseiller", "Demander un devis"],
  },
  {
    service: "general",
    intent: "contact",
    keywords: ["contacter", "contact", "joindre", "téléphone", "email", "parler", "humain"],
    synonyms: ["appeler", "écrire"],
    answer: `Nous serions ravis d'échanger avec vous ! Vous pouvez nous contacter de plusieurs façons :\n• Téléphone : ${CONFIG.phone}\n• WhatsApp : ${CONFIG.whatsapp}\n• Email : ${CONFIG.email}\n\nNotre équipe se fera un plaisir de vous répondre et de vous accompagner dans votre demande avec attention et professionnalisme.`,
    followUps: ["Demander un devis"],
  },
  {
    service: "general",
    intent: "urgence",
    keywords: ["urgence", "urgent", "immédiat", "maintenant", "vite", "danger"],
    synonyms: ["urgence médicale", "situation urgente"],
    answer: `⚠️ En cas d'urgence médicale ou de situation dangereuse, veuillez immédiatement appeler les services d'urgence appropriés (15 pour le SAMU, 17 pour la police, 18 pour les pompiers).\n\nPour une demande de service urgente (mais non médicale), n'hésitez pas à nous contacter au ${CONFIG.phone}. Nous ferons notre maximum pour vous aider rapidement.`,
    followUps: ["Appeler les services d'urgence"],
  },
]
