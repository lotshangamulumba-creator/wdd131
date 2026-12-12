const CONTACT_API_URL =
  "https://school-manager-system-production.up.railway.app/api/edusoft/contact";

const siteTranslations = {
  fr: {
    "title.home": "EduSoft Worldwide | Accueil",
    "title.product": "MonPilot School ERP | EduSoft Worldwide",
    "title.about": "À propos et contact | EduSoft Worldwide",
    "title.privacy": "Politique de confidentialité | EduSoft Worldwide",
    "title.siteplan": "EduSoft Worldwide | Plan du site",
    "meta.home": "EduSoft Worldwide crée des outils numériques pour l’éducation, à commencer par MonPilot School ERP.",
    "meta.product": "Découvrez comment MonPilot School ERP aide les établissements à organiser les informations sur les élèves, les notes et les dossiers scolaires.",
    "meta.about": "Découvrez EduSoft Worldwide et contactez-nous au sujet des technologies éducatives.",
    "meta.privacy": "Découvrez quelles informations EduSoft Worldwide reçoit par le formulaire de contact et comment elles sont utilisées.",
    "meta.siteplan": "Plan du site EduSoft Worldwide et de son produit Monpilot School ERP.",
    "brand.aria": "Accueil EduSoft Worldwide",
    "nav.aria": "Navigation principale",
    "nav.home": "Accueil",
    "nav.product": "MonPilot School ERP",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.menu.open": "Ouvrir le menu principal",
    "nav.menu.close": "Fermer le menu principal",
    "language.label": "Choisir la langue",
    "language.fr": "Afficher le site en français",
    "language.en": "Afficher le site en anglais",
    "home.eyebrow": "MonPilot School ERP pour les écoles d’Afrique francophone",
    "home.title": "Une gestion scolaire plus claire commence ici.",
    "home.intro": "MonPilot aide les équipes éducatives à suivre les élèves, les résultats et les dossiers de leur établissement.",
    "home.demo": "Demander une démo",
    "home.open": "Ouvrir l’application",
    "home.account.note": "Réservé aux écoles ayant déjà un compte MonPilot.",
    "home.features.title": "Des tâches scolaires simplifiées au quotidien",
    "home.feature.bulletins.title": "Préparez les bulletins en quelques minutes",
    "home.feature.bulletins.body": "Retrouvez les résultats utiles sans reprendre les informations à plusieurs endroits.",
    "home.feature.averages.title": "Calculez moyennes et classements automatiquement",
    "home.feature.averages.body": "Les résultats sont calculés à partir des notes enregistrées.",
    "home.feature.identity.title": "Affichez les couleurs et le logo de votre école",
    "home.feature.identity.body": "Adaptez l’espace de travail à l’identité de votre établissement.",
    "home.feature.backups.title": "Protégez le suivi avec des sauvegardes",
    "home.feature.backups.body": "Gérez aussi les licences adaptées aux besoins de votre établissement.",
    "product.eyebrow": "Un outil EduSoft Worldwide pour les écoles d’Afrique francophone",
    "product.intro": "Organisez les informations scolaires et suivez les résultats de votre établissement depuis un seul espace.",
    "product.open": "Ouvrir l’application",
    "product.steps.title": "Comment ça marche",
    "product.step.setup.title": "Configurez votre établissement",
    "product.step.setup.body": "Ajoutez les classes et préparez les espaces de suivi de votre école.",
    "product.step.records.title": "Enregistrez les informations",
    "product.step.records.body": "Rassemblez les dossiers des élèves et les notes de chaque période.",
    "product.step.results.title": "Consultez les résultats",
    "product.step.results.body": "Préparez les bulletins et suivez les moyennes et classements calculés.",
    "product.preview.title": "Aperçu de MonPilot School ERP",
    "product.preview.dashboard": "Tableau de bord des élèves et des classes",
    "product.preview.report": "Bulletin scolaire et résultats",
    "product.preview.identity": "Personnalisation de l’identité de l’école",
    "product.audience.title": "Pour qui ?",
    "product.audience.owner.title": "Propriétaires d’école",
    "product.audience.owner.body": "Gardez une vue d’ensemble des élèves et de l’activité de l’établissement.",
    "product.audience.direction.title": "Direction",
    "product.audience.direction.body": "Suivez les résultats et préparez les bulletins de l’école.",
    "product.audience.secretariat.title": "Secrétariat",
    "product.audience.secretariat.body": "Organisez les dossiers et les informations administratives des élèves.",
    "product.audience.teacher.title": "Enseignants",
    "product.audience.teacher.body": "Saisissez les notes et consultez les résultats de vos classes.",
    "product.cta.title": "Parlons de votre établissement",
    "product.cta.body": "Notre équipe peut vous aider à voir comment MonPilot s’intègre à votre organisation scolaire.",
    "product.cta.link": "Contacter l’équipe",
    "about.title": "À propos d’EduSoft Worldwide",
    "about.intro": "EduSoft Worldwide est une initiative logicielle consacrée aux technologies éducatives. Son premier produit, MonPilot School ERP, aide les établissements à organiser les informations sur les élèves, les notes et les dossiers scolaires.",
    "about.mission.title": "La mission d’EduSoft Worldwide",
    "about.mission.body": "EduSoft Worldwide est une équipe qui conçoit des outils numériques pratiques pour aider les établissements à mieux gérer leur activité scolaire.",
    "about.team.title": "L’équipe EduSoft Worldwide",
    "about.team.intro": "Une équipe engagée pour des outils numériques utiles aux écoles d’Afrique francophone.",
    "about.team.portrait.open": "Agrandir le portrait de Mulumba Justin Célestin Stéphane",
    "about.team.dialog.close": "Fermer le portrait",
    "about.team.founder.name": "Mulumba Justin Célestin Stéphane",
    "about.team.founder.role": "Fondateur · Développeur front-end et designer",
    "about.team.founder.description": "À la fondation d’EduSoft Worldwide, il contribue au projet par le développement front-end et le design.",
    "about.team.founder.alt": "Portrait de Mulumba Justin Célestin Stéphane",
    "about.team.cofounder.name": "Mulumba Tigana",
    "about.team.cofounder.role": "Cofondateur · Développeur full-stack",
    "about.team.cofounder.description": "Comme cofondateur, il contribue au projet avec son expertise de développeur full-stack.",
    "about.team.raphael.name": "Raphael Mulumba",
    "about.team.raphael.role": "Développeur full-stack",
    "about.team.raphael.description": "Il contribue à l’équipe dans son rôle de développeur full-stack.",
    "about.team.james.name": "James Mofelendza",
    "about.team.james.role": "Chef de produit",
    "about.team.james.description": "Il accompagne le travail de l’équipe dans son rôle de chef de produit.",
    "about.contact.title": "Contacter EduSoft Worldwide",
    "about.contact.intro": "Vous avez une question sur MonPilot ou les technologies éducatives pour votre établissement ? Décrivez votre demande dans le formulaire ci-dessous.",
    "form.required.legend": "Les champs marqués d’un astérisque (*) sont obligatoires.",
    "form.name": "Votre nom",
    "form.name.placeholder": "Saisissez votre nom",
    "form.email": "Adresse e-mail",
    "form.email.placeholder": "nom@exemple.com",
    "form.school": "Établissement ou organisation",
    "form.school.placeholder": "Nom de votre établissement",
    "form.phone": "Téléphone ou WhatsApp",
    "form.phone.placeholder": "Votre numéro avec indicatif",
    "form.optional": "(facultatif)",
    "form.role": "Votre fonction",
    "form.role.choose": "Choisissez votre fonction",
    "form.role.owner": "Propriétaire d’établissement",
    "form.role.principal": "Directeur ou directrice",
    "form.role.administrator": "Administrateur ou administratrice",
    "form.role.teacher": "Enseignant ou enseignante",
    "form.role.other": "Autre",
    "form.country": "Pays",
    "form.country.placeholder": "Ex. République démocratique du Congo",
    "form.city": "Ville",
    "form.city.placeholder": "Ex. Kinshasa",
    "form.studentCount": "Effectif approximatif",
    "form.studentCount.choose": "Choisissez une tranche",
    "form.consent": "J’accepte l’utilisation de mes informations pour répondre à ma demande.",
    "form.privacy.intro": "Consultez notre",
    "form.privacy.link": "politique de confidentialité",
    "form.website": "Ne remplissez pas ce champ",
    "form.message": "Comment EduSoft Worldwide peut-il vous aider ?",
    "form.message.placeholder": "Décrivez votre demande (10 caractères minimum)",
    "form.submit": "Envoyer la demande",
    "form.loading": "Envoi en cours…",
    "form.sending": "Envoi de votre demande…",
    "form.success": "Votre demande a bien été envoyée.",
    "form.error.name.short": "Veuillez saisir votre nom (2 caractères minimum).",
    "form.error.name.long": "Le nom ne doit pas dépasser 100 caractères.",
    "form.error.school.short": "Veuillez saisir le nom de votre établissement (2 caractères minimum).",
    "form.error.school.long": "Le nom de l’établissement ne doit pas dépasser 150 caractères.",
    "form.error.message.short": "Veuillez saisir votre demande (10 caractères minimum).",
    "form.error.message.long": "Votre message ne doit pas dépasser 5000 caractères.",
    "form.error.email.long": "L’adresse e-mail ne doit pas dépasser 254 caractères.",
    "form.error.email.invalid": "Saisissez une adresse e-mail valide.",
    "form.error.required": "Ce champ est obligatoire.",
    "form.error.phone.long": "Le numéro ne doit pas dépasser 40 caractères.",
    "form.error.country.short": "Saisissez un pays (au moins 2 caractères).",
    "form.error.country.long": "Le pays ne doit pas dépasser 100 caractères.",
    "form.error.city.short": "Saisissez une ville (au moins 2 caractères).",
    "form.error.city.long": "La ville ne doit pas dépasser 100 caractères.",
    "form.error.studentCount": "Choisissez la tranche d’effectif de votre établissement.",
    "form.error.consent": "Votre accord est nécessaire pour envoyer cette demande.",
    "form.error.validation": "Vérifiez les champs signalés avant d’envoyer votre demande.",
    "form.error.honeypot": "La demande n’a pas pu être envoyée. Rechargez la page puis réessayez.",
    "form.error.role": "Veuillez choisir votre fonction.",
    "form.error.400": "Certaines informations sont invalides. Vérifiez les champs signalés puis réessayez.",
    "form.error.403": "L’envoi de cette demande est refusé. Vérifiez vos informations ou réessayez plus tard.",
    "form.error.405": "Le service de contact n’accepte pas cette requête. Réessayez plus tard.",
    "form.error.413": "Votre demande est trop volumineuse. Raccourcissez le message à 5000 caractères maximum.",
    "form.error.415": "Le service n’a pas reconnu le format de la demande. Réessayez; si le problème persiste, contactez EduSoft Worldwide.",
    "form.error.429": "Trop de demandes ont été envoyées. Attendez avant de réessayer.",
    "form.error.502": "Le service de contact est temporairement indisponible. Vos réponses sont conservées; réessayez plus tard.",
    "form.error.503": "Le service de contact est temporairement indisponible. Vos réponses sont conservées; réessayez plus tard.",
    "form.error.generic": "La demande n’a pas pu être traitée (HTTP {status}). Vos réponses sont conservées; réessayez plus tard.",
    "form.error.unconfirmed": "Le service n’a pas confirmé l’envoi. Vos réponses sont conservées; veuillez réessayer plus tard.",
    "form.error.timeout": "La requête a expiré; l’envoi n’a pas pu être confirmé. Vos réponses sont conservées; vérifiez avant de réessayer pour éviter un doublon.",
    "form.error.offline": "Impossible de joindre le service de contact. L’envoi n’a pas pu être confirmé; vos réponses sont conservées. Vérifiez votre connexion avant de réessayer.",
    "form.retry.second": " Réessayez dans {count} seconde.",
    "form.retry.seconds": " Réessayez dans {count} secondes.",
    "form.retry.minute": " Réessayez dans environ 1 minute.",
    "form.retry.minutes": " Réessayez dans environ {count} minutes.",
    "plan.title": "Des outils numériques pratiques pour l’éducation",
    "plan.intro": "EduSoft Worldwide présente des solutions logicielles pour l’éducation, à commencer par Monpilot School ERP, une plateforme de gestion des élèves, des notes et des dossiers scolaires.",
    "plan.name.title": "Nom du site",
    "plan.name.body": "EduSoft Worldwide associe « éducation » et « logiciel » pour exprimer mon engagement envers des outils utiles aux établissements. « Worldwide » reflète mon souhait de rendre ces outils accessibles aux communautés éducatives.",
    "plan.purpose.title": "Objectif du site",
    "plan.purpose.body": "Le site présente EduSoft Worldwide et ses produits éducatifs. Son premier produit, Monpilot School ERP, aide les établissements à gérer les informations sur les élèves, les notes et les dossiers scolaires. Les visiteurs peuvent découvrir Monpilot et accéder à son application hébergée sur Railway. Le logo Monpilot dans l’en-tête ouvre l’application dans un nouvel onglet.",
    "plan.purpose.personal": "J’ai choisi ce sujet par intérêt pour le développement logiciel et les technologies éducatives. Je développe Monpilot School ERP et souhaite qu’EduSoft Worldwide propose des outils numériques qui améliorent la gestion de l’éducation dans mon pays.",
    "plan.audience.title": "Public cible",
    "plan.audience.body": "Le public comprend les propriétaires d’établissements, les directeurs, les administrateurs et les enseignants qui souhaitent organiser les données des élèves et les activités scolaires, ainsi que les personnes intéressées par les technologies éducatives.",
    "plan.scenarios.title": "Questions des visiteurs",
    "plan.scenario.one": "Que peut-on gérer avec Monpilot School ERP ?",
    "plan.scenario.two": "Où puis-je ouvrir l’application Monpilot School ERP ?",
    "plan.scenario.three": "Comment notre établissement peut-il contacter EduSoft Worldwide ?",
    "plan.colors.title": "Palette de couleurs",
    "plan.colors.body": "La palette associe un bleu marine fiable, un turquoise frais et une touche dorée chaleureuse. Les arrière-plans clairs facilitent la lecture.",
    "plan.color.navy": "Bleu marine profond",
    "plan.color.navy.use": "Titres, navigation et pied de page",
    "plan.color.teal": "Turquoise",
    "plan.color.teal.use": "Liens, boutons et accents",
    "plan.color.gold": "Or chaleureux",
    "plan.color.gold.use": "Mises en valeur et petits repères",
    "plan.color.paper": "Fond clair",
    "plan.color.paper.use": "Arrière-plan et panneaux de contenu",
    "plan.type.title": "Typographie",
    "plan.type.fraunces": "Fraunces",
    "plan.type.fraunces.body": "Fraunces est utilisée pour le nom de marque et les titres principaux. Son style sérif expressif donne du caractère à l’identité.",
    "plan.type.sora": "Sora",
    "plan.type.sora.body": "Sora est utilisée pour le texte courant, les titres de section, les libellés et la navigation. Ses formes sans sérif facilitent la lecture.",
    "plan.wireframes.title": "Maquettes de la page d’accueil",
    "plan.wireframes.body": "Ces schémas présentent l’ordre du contenu et la mise en page prévus pour la page d’accueil EduSoft Worldwide.",
    "plan.wireframe.mobile": "Vue mobile",
    "plan.wireframe.desktop": "Vue ordinateur",
    "plan.wireframe.header": "En-tête",
    "plan.wireframe.content": "Contenu principal",
    "plan.wireframe.support": "Contenu complémentaire",
    "plan.wireframe.footer": "Pied de page",
    "plan.wireframe.nav": "En-tête et navigation",
    "plan.footer": "EduSoft Worldwide · Plan du site",
    "footer.description": "Des outils numériques conçus pour les écoles d’Afrique francophone.",
    "footer.navigation": "Navigation de pied de page",
    "footer.product": "MonPilot School ERP",
    "footer.contact": "Contact",
    "footer.privacy": "Confidentialité",
    "footer.site": "EduSoft Worldwide",
    "privacy.title": "Politique de confidentialité",
    "privacy.intro": "Cette page explique quelles informations sont recueillies lorsque vous contactez EduSoft Worldwide et à quelles fins elles sont utilisées.",
    "privacy.data.title": "Informations recueillies",
    "privacy.data.intro": "Lorsque vous envoyez une demande, le formulaire transmet les renseignements que vous choisissez de fournir :",
    "privacy.data.identity": "votre nom, votre adresse e-mail et, si vous le souhaitez, votre numéro de téléphone ou WhatsApp ;",
    "privacy.data.school": "le nom de votre établissement, votre fonction, son pays, sa ville et sa tranche d’effectif ;",
    "privacy.data.message": "le message que vous rédigez et votre consentement à son utilisation pour répondre à votre demande.",
    "privacy.purpose.title": "Utilisation des informations",
    "privacy.purpose.body": "EduSoft Worldwide utilise ces renseignements pour répondre à votre question, organiser une démonstration ou discuter de l’adéquation de MonPilot School ERP avec les besoins de votre établissement. Les demandes sont transmises à notre service de contact hébergé sur Railway afin que notre équipe puisse vous répondre.",
    "privacy.local.title": "Préférences enregistrées dans votre navigateur",
    "privacy.local.body": "Le site enregistre localement votre préférence de langue. Après l’envoi réussi d’une demande, il conserve aussi un compteur local de demandes sur cet appareil. Ces éléments ne sont pas ajoutés au message transmis par le formulaire.",
    "privacy.retention.title": "Durée de conservation",
    "privacy.retention.body": "Les renseignements fournis seront conservés pendant le traitement de votre demande et pendant 12 mois au maximum après le dernier échange, puis supprimés, sauf obligation légale de conservation.",
    "privacy.contact.title": "Nous contacter",
    "privacy.contact.body": "Pour poser une question au sujet de cette notice ou demander la correction d’un renseignement, contactez l’équipe EduSoft Worldwide via le",
    "privacy.contact.link": "formulaire de contact",
    "privacy.review": "Cette notice doit être relue et validée par un professionnel juridique avant sa mise en ligne."
  },
  en: {
    "title.home": "EduSoft Worldwide | Home",
    "title.product": "MonPilot School ERP | EduSoft Worldwide",
    "title.about": "About and Contact | EduSoft Worldwide",
    "title.privacy": "Privacy Policy | EduSoft Worldwide",
    "title.siteplan": "EduSoft Worldwide | Site Plan",
    "meta.home": "EduSoft Worldwide creates digital tools for education, beginning with MonPilot School ERP.",
    "meta.product": "Learn how MonPilot School ERP helps schools organize student information, grades, and academic records.",
    "meta.about": "Learn about EduSoft Worldwide and get in touch about education technology.",
    "meta.privacy": "Learn what information EduSoft Worldwide receives through its contact form and how it is used.",
    "meta.siteplan": "EduSoft Worldwide website plan and its Monpilot School ERP product.",
    "brand.aria": "EduSoft Worldwide home",
    "nav.aria": "Main navigation",
    "nav.home": "Home",
    "nav.product": "MonPilot School ERP",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.menu.open": "Open the main menu",
    "nav.menu.close": "Close the main menu",
    "language.label": "Choose language",
    "language.fr": "Display the website in French",
    "language.en": "Display the website in English",
    "home.eyebrow": "MonPilot School ERP for French-speaking African schools",
    "home.title": "Clearer school management starts here.",
    "home.intro": "MonPilot helps school teams keep track of students, results, and school records.",
    "home.demo": "Request a demo",
    "home.open": "Open the application",
    "home.account.note": "For schools that already have a MonPilot account.",
    "home.features.title": "Simpler school tasks, every day",
    "home.feature.bulletins.title": "Prepare report cards in minutes",
    "home.feature.bulletins.body": "Find the results you need without re-entering information in multiple places.",
    "home.feature.averages.title": "Calculate averages and rankings automatically",
    "home.feature.averages.body": "Results are calculated from the grades entered.",
    "home.feature.identity.title": "Show your school colors and logo",
    "home.feature.identity.body": "Adapt the workspace to your school's identity.",
    "home.feature.backups.title": "Protect school records with backups",
    "home.feature.backups.body": "Manage licenses suited to your school's needs.",
    "product.eyebrow": "An EduSoft Worldwide tool for French-speaking African schools",
    "product.intro": "Organize school information and track your school's results from one place.",
    "product.open": "Open the application",
    "product.steps.title": "How it works",
    "product.step.setup.title": "Set up your school",
    "product.step.setup.body": "Add classes and prepare your school's tracking spaces.",
    "product.step.records.title": "Record school information",
    "product.step.records.body": "Bring together student records and grades for each term.",
    "product.step.results.title": "Review the results",
    "product.step.results.body": "Prepare report cards and track calculated averages and rankings.",
    "product.preview.title": "A look at MonPilot School ERP",
    "product.preview.dashboard": "Student and class dashboard",
    "product.preview.report": "School report card and results",
    "product.preview.identity": "School identity customization",
    "product.audience.title": "Who is it for?",
    "product.audience.owner.title": "School owners",
    "product.audience.owner.body": "Keep an overview of students and school activity.",
    "product.audience.direction.title": "School leadership",
    "product.audience.direction.body": "Track results and prepare school report cards.",
    "product.audience.secretariat.title": "School secretaries",
    "product.audience.secretariat.body": "Organize student records and administrative information.",
    "product.audience.teacher.title": "Teachers",
    "product.audience.teacher.body": "Enter grades and review class results.",
    "product.cta.title": "Let's talk about your school",
    "product.cta.body": "Our team can help you see how MonPilot fits into your school's work.",
    "product.cta.link": "Contact the team",
    "about.title": "About EduSoft Worldwide",
    "about.intro": "EduSoft Worldwide is a software initiative focused on education technology. Its first product, MonPilot School ERP, helps schools organize student information, grades, and academic records.",
    "about.mission.title": "The mission of EduSoft Worldwide",
    "about.mission.body": "EduSoft Worldwide is a team building practical digital tools that help schools manage their day-to-day academic work.",
    "about.team.title": "The EduSoft Worldwide team",
    "about.team.intro": "A team committed to creating useful digital tools for schools across French-speaking Africa.",
    "about.team.portrait.open": "Enlarge the portrait of Mulumba Justin Célestin Stéphane",
    "about.team.dialog.close": "Close portrait",
    "about.team.founder.name": "Mulumba Justin Célestin Stéphane",
    "about.team.founder.role": "Founder · Front-end developer and designer",
    "about.team.founder.description": "As EduSoft Worldwide's founder, he contributes to the project through front-end development and design.",
    "about.team.founder.alt": "Portrait of Mulumba Justin Célestin Stéphane",
    "about.team.cofounder.name": "Mulumba Tigana",
    "about.team.cofounder.role": "Co-founder · Full-stack developer",
    "about.team.cofounder.description": "As co-founder, he contributes to the project in his role as a full-stack developer.",
    "about.team.raphael.name": "Raphael Mulumba",
    "about.team.raphael.role": "Full-stack developer",
    "about.team.raphael.description": "He contributes to the team in his role as a full-stack developer.",
    "about.team.james.name": "James Mofelendza",
    "about.team.james.role": "Product Manager",
    "about.team.james.description": "He supports the team's work in his role as Product Manager.",
    "about.contact.title": "Contact EduSoft Worldwide",
    "about.contact.intro": "Have a question about MonPilot or education technology for your school? Tell us what you would like to know using the form below.",
    "form.required.legend": "Fields marked with an asterisk (*) are required.",
    "form.name": "Your name",
    "form.name.placeholder": "Enter your name",
    "form.email": "Email address",
    "form.email.placeholder": "name@example.com",
    "form.school": "School or organization",
    "form.school.placeholder": "Enter your school name",
    "form.phone": "Phone or WhatsApp",
    "form.phone.placeholder": "Your number with country code",
    "form.optional": "(optional)",
    "form.role": "Your role",
    "form.role.choose": "Select your role",
    "form.role.owner": "School owner",
    "form.role.principal": "Principal",
    "form.role.administrator": "Administrator",
    "form.role.teacher": "Teacher",
    "form.role.other": "Other",
    "form.country": "Country",
    "form.country.placeholder": "For example, Democratic Republic of the Congo",
    "form.city": "City",
    "form.city.placeholder": "For example, Kinshasa",
    "form.studentCount": "Approximate enrollment",
    "form.studentCount.choose": "Choose a range",
    "form.consent": "I agree to the use of my information to respond to my inquiry.",
    "form.privacy.intro": "Read our",
    "form.privacy.link": "privacy policy",
    "form.website": "Leave this field empty",
    "form.message": "How can EduSoft Worldwide help?",
    "form.message.placeholder": "Describe your inquiry (at least 10 characters)",
    "form.submit": "Send inquiry",
    "form.loading": "Sending…",
    "form.sending": "Sending your inquiry…",
    "form.success": "Your inquiry has been sent successfully.",
    "form.error.name.short": "Please enter your name (at least 2 characters).",
    "form.error.name.long": "Your name must be 100 characters or fewer.",
    "form.error.school.short": "Please enter your school or organization (at least 2 characters).",
    "form.error.school.long": "Your school or organization must be 150 characters or fewer.",
    "form.error.message.short": "Please enter your inquiry (at least 10 characters).",
    "form.error.message.long": "Your message must be 5000 characters or fewer.",
    "form.error.email.long": "Your email address must be 254 characters or fewer.",
    "form.error.email.invalid": "Enter a valid email address.",
    "form.error.required": "This field is required.",
    "form.error.phone.long": "Your number must be 40 characters or fewer.",
    "form.error.country.short": "Enter a country (at least 2 characters).",
    "form.error.country.long": "Country must be 100 characters or fewer.",
    "form.error.city.short": "Enter a city (at least 2 characters).",
    "form.error.city.long": "City must be 100 characters or fewer.",
    "form.error.studentCount": "Choose your school's enrollment range.",
    "form.error.consent": "Your consent is required to send this inquiry.",
    "form.error.validation": "Check the highlighted fields before sending your inquiry.",
    "form.error.honeypot": "Your inquiry could not be sent. Reload the page and try again.",
    "form.error.role": "Please select your role.",
    "form.error.400": "Some information is invalid. Check the highlighted fields and try again.",
    "form.error.403": "This inquiry was rejected. Check your information or try again later.",
    "form.error.405": "The contact service cannot accept this request. Please try again later.",
    "form.error.413": "Your inquiry is too large. Shorten the message to 5000 characters or fewer.",
    "form.error.415": "The service did not recognize the request format. Try again; if the problem continues, contact EduSoft Worldwide.",
    "form.error.429": "Too many inquiries have been sent. Please wait before trying again.",
    "form.error.502": "The contact service is temporarily unavailable. Your answers are saved; please try again later.",
    "form.error.503": "The contact service is temporarily unavailable. Your answers are saved; please try again later.",
    "form.error.generic": "The request could not be processed (HTTP {status}). Your answers are saved; please try again later.",
    "form.error.unconfirmed": "The service did not confirm delivery. Your answers are saved; please try again later.",
    "form.error.timeout": "The request timed out and sending was not confirmed. Your answers are saved; check before retrying to avoid a duplicate.",
    "form.error.offline": "Could not reach the contact service. Sending was not confirmed; your answers are saved. Check your connection before trying again.",
    "form.retry.second": " Try again in {count} second.",
    "form.retry.seconds": " Try again in {count} seconds.",
    "form.retry.minute": " Try again in about 1 minute.",
    "form.retry.minutes": " Try again in about {count} minutes.",
    "plan.title": "Practical Digital Tools for Education",
    "plan.intro": "EduSoft Worldwide presents software solutions for education, beginning with Monpilot School ERP, a platform for managing students, grades, and academic records.",
    "plan.name.title": "Site Name",
    "plan.name.body": "EduSoft Worldwide combines “education” and “software” to describe my focus on useful digital tools for schools. “Worldwide” reflects my goal of making these tools available to education communities broadly.",
    "plan.purpose.title": "Site Purpose",
    "plan.purpose.body": "The website presents EduSoft Worldwide and its education technology products. Its first featured product, Monpilot School ERP, helps schools manage student information, grades, and academic records. Visitors can learn about Monpilot and open its application hosted on Railway. The Monpilot logo in the header opens the application in a new tab.",
    "plan.purpose.personal": "I chose this topic because I am passionate about software development and educational technology. I am developing Monpilot School ERP and want EduSoft Worldwide to offer digital tools that improve education management in my country.",
    "plan.audience.title": "Target Audience",
    "plan.audience.body": "The audience includes school owners, principals, administrators, and teachers looking to organize student data and academic work, as well as people interested in education technology.",
    "plan.scenarios.title": "Visitor Questions",
    "plan.scenario.one": "What can a school manage with Monpilot School ERP?",
    "plan.scenario.two": "Where can I open the Monpilot School ERP application?",
    "plan.scenario.three": "How can our school contact EduSoft Worldwide?",
    "plan.colors.title": "Color Scheme",
    "plan.colors.body": "The palette combines dependable navy, fresh teal, and a warm gold accent. Light backgrounds keep the information easy to scan.",
    "plan.color.navy": "Deep Navy",
    "plan.color.navy.use": "Headings, navigation, and footer",
    "plan.color.teal": "School Teal",
    "plan.color.teal.use": "Links, buttons, and key accents",
    "plan.color.gold": "Warm Gold",
    "plan.color.gold.use": "Highlights and small callouts",
    "plan.color.paper": "Soft Paper",
    "plan.color.paper.use": "Page background and content panels",
    "plan.type.title": "Typography",
    "plan.type.fraunces": "Fraunces",
    "plan.type.fraunces.body": "Use Fraunces for the brand name and main page titles. Its expressive serif style gives the brand a distinctive character.",
    "plan.type.sora": "Sora",
    "plan.type.sora.body": "Use Sora for body text, section headings, labels, and navigation. Its clear sans-serif letterforms support comfortable reading.",
    "plan.wireframes.title": "Home Page Wireframes",
    "plan.wireframes.body": "These diagrams show the planned content order and layout for the EduSoft Worldwide home page.",
    "plan.wireframe.mobile": "Mobile view",
    "plan.wireframe.desktop": "Desktop view",
    "plan.wireframe.header": "Header",
    "plan.wireframe.content": "Main content",
    "plan.wireframe.support": "Supporting content",
    "plan.wireframe.footer": "Footer",
    "plan.wireframe.nav": "Header and navigation",
    "plan.footer": "EduSoft Worldwide · Website Plan",
    "footer.description": "Digital tools designed for schools across French-speaking Africa.",
    "footer.navigation": "Footer navigation",
    "footer.product": "MonPilot School ERP",
    "footer.contact": "Contact",
    "footer.privacy": "Privacy",
    "footer.site": "EduSoft Worldwide",
    "privacy.title": "Privacy Policy",
    "privacy.intro": "This page explains what information is collected when you contact EduSoft Worldwide and how it is used.",
    "privacy.data.title": "Information collected",
    "privacy.data.intro": "When you submit an inquiry, the form sends the information you choose to provide:",
    "privacy.data.identity": "your name, email address, and, if you choose, your phone or WhatsApp number;",
    "privacy.data.school": "your school’s name, your role, its country and city, and its enrollment range;",
    "privacy.data.message": "the message you write and your consent to its use for responding to your inquiry.",
    "privacy.purpose.title": "How information is used",
    "privacy.purpose.body": "EduSoft Worldwide uses this information to answer your question, arrange a demonstration, or discuss whether MonPilot School ERP meets your school’s needs. Inquiries are sent through our contact service hosted on Railway so our team can respond.",
    "privacy.local.title": "Preferences stored in your browser",
    "privacy.local.body": "The site stores your language preference locally. After an inquiry is successfully sent, it also keeps a local inquiry counter on that device. These items are not added to the message sent through the form.",
    "privacy.retention.title": "How long information is kept",
    "privacy.retention.body": "The information you provide will be kept while your inquiry is being handled and for up to 12 months after the last exchange, then deleted unless retention is required by law.",
    "privacy.contact.title": "Contact us",
    "privacy.contact.body": "To ask a question about this notice or request a correction to information, contact the EduSoft Worldwide team through the",
    "privacy.contact.link": "contact form",
    "privacy.review": "This notice must be reviewed and approved by a legal professional before it is published."
  }
};

let currentLanguage = "fr";
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#site-navigation");

function updateMenuLabel() {
  if (!menuToggle) {
    return;
  }

  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const key = isOpen
    ? menuToggle.dataset.i18nMenuClose
    : menuToggle.dataset.i18nMenuOpen;
  menuToggle.setAttribute("aria-label", translate(key));
  menuToggle.querySelector("[data-i18n='nav.menu']").textContent =
    translate(isOpen ? "nav.menu.close" : "nav.menu");
}

function translate(key, replacements = {}) {
  let message = siteTranslations[currentLanguage][key] || siteTranslations.fr[key] || key;

  Object.entries(replacements).forEach(([name, value]) => {
    message = message.replace(`{${name}}`, value);
  });

  return message;
}

function updateFeedback(feedback) {
  const key = feedback.dataset.messageKey;
  if (!key) {
    return;
  }

  let message = translate(key, {
    status: feedback.dataset.messageStatus || ""
  });

  if (key === "form.error.429") {
    message += getRetryAfterMessage(feedback.dataset.retryAfter);
  }

  feedback.textContent = message;
}

function showFeedback(feedback, key, role = "status", details = {}) {
  feedback.dataset.messageKey = key;
  feedback.dataset.messageStatus = details.status || "";
  feedback.dataset.retryAfter = details.retryAfter || "";
  feedback.setAttribute("role", role);
  updateFeedback(feedback);
}

function applyLanguage(language, persist = true) {
  currentLanguage = language === "en" ? "en" : "fr";
  document.documentElement.lang = currentLanguage;

  const page = document.body.dataset.page;
  document.title = translate(`title.${page}`);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", translate(element.dataset.i18nContent));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", translate(element.dataset.i18nAlt));
  });
  document.querySelectorAll(".language-switch").forEach((element) => {
    element.hidden = false;
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      `${button.dataset.language === currentLanguage}`
    );
  });
  updateMenuLabel();

  const feedback = document.querySelector("#form-feedback");
  if (feedback) {
    updateFeedback(feedback);
  }
  document.querySelectorAll(".field-error[data-error-key]").forEach((error) => {
    error.textContent = translate(error.dataset.errorKey);
  });

  const submitButton = document.querySelector('#contact-form button[type="submit"]');
  if (submitButton && submitButton.disabled) {
    submitButton.textContent = translate("form.loading");
  }

  if (persist) {
    try {
      localStorage.setItem("edusoftLanguage", currentLanguage);
    } catch (error) {
      // Keep the selected language for this page view when storage is unavailable.
    }
  }

}

try {
  const savedLanguage = localStorage.getItem("edusoftLanguage");
  if (savedLanguage === "en" || savedLanguage === "fr") {
    currentLanguage = savedLanguage;
  }
} catch (error) {
  currentLanguage = "fr";
}

function getRetryAfterMessage(retryAfter) {
  if (!retryAfter) {
    return "";
  }

  const seconds = Number(retryAfter);

  if (Number.isFinite(seconds) && seconds >= 0) {
    const roundedSeconds = Math.ceil(seconds);
    return roundedSeconds === 1
      ? translate("form.retry.second", { count: roundedSeconds })
      : translate("form.retry.seconds", { count: roundedSeconds });
  }

  const retryDate = Date.parse(retryAfter);
  const waitMilliseconds = retryDate - Date.now();

  if (Number.isFinite(retryDate) && waitMilliseconds > 0) {
    const minutes = Math.ceil(waitMilliseconds / 60000);
    return minutes === 1
      ? translate("form.retry.minute")
      : translate("form.retry.minutes", { count: minutes });
  }

  return "";
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

applyLanguage(currentLanguage, false);

const currentYear = document.querySelector("[data-current-year]");
if (currentYear) {
  const year = String(new Date().getFullYear());
  currentYear.textContent = year;
  currentYear.dateTime = year;
}

if (menuToggle && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", `${isOpen}`);
    primaryNavigation.classList.toggle("is-open", isOpen);
    updateMenuLabel();
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  const desktopNavigation = window.matchMedia("(min-width: 701px)");
  const closeMenuOnDesktop = (event) => {
    if (event.matches) {
      setMenuOpen(false);
    }
  };

  if (typeof desktopNavigation.addEventListener === "function") {
    desktopNavigation.addEventListener("change", closeMenuOnDesktop);
  } else if (typeof desktopNavigation.addListener === "function") {
    desktopNavigation.addListener(closeMenuOnDesktop);
  }
}

function getContactFieldError(field) {
  const value = field.type === "checkbox" ? field.checked : field.value.trim();

  if (field.required && !value) {
    if (field.name === "consent") {
      return "form.error.consent";
    }

    if (field.name === "studentCountBand") {
      return "form.error.studentCount";
    }

    if (field.name === "role") {
      return "form.error.role";
    }

    return "form.error.required";
  }

  if (field.name === "email") {
    if (value.length > 254) {
      return "form.error.email.long";
    }
    if (field.validity.typeMismatch) {
      return "form.error.email.invalid";
    }
  }

  if (field.name === "phone" && value.length > 40) {
    return "form.error.phone.long";
  }

  if (field.name === "name" && value.length < 2) {
    return "form.error.name.short";
  }
  if (field.name === "name" && value.length > 100) {
    return "form.error.name.long";
  }

  if (field.name === "school" && value.length < 2) {
    return "form.error.school.short";
  }
  if (field.name === "school" && value.length > 150) {
    return "form.error.school.long";
  }

  if (field.name === "country" && value.length < 2) {
    return "form.error.country.short";
  }
  if (field.name === "country" && value.length > 100) {
    return "form.error.country.long";
  }

  if (field.name === "city" && value.length < 2) {
    return "form.error.city.short";
  }
  if (field.name === "city" && value.length > 100) {
    return "form.error.city.long";
  }

  if (field.name === "studentCountBand" &&
      !["<200", "200-500", "500-1000", ">1000"].includes(value)) {
    return "form.error.studentCount";
  }

  if (field.name === "message" && value.length < 10) {
    return "form.error.message.short";
  }
  if (field.name === "message" && value.length > 5000) {
    return "form.error.message.long";
  }

  return "";
}

function updateContactFieldError(field) {
  const errorKey = getContactFieldError(field);
  const errorElement = document.getElementById(field.dataset.errorId);
  errorElement.textContent = errorKey ? translate(errorKey) : "";

  if (errorKey) {
    errorElement.dataset.errorKey = errorKey;
  } else {
    delete errorElement.dataset.errorKey;
  }

  field.setCustomValidity(errorKey ? translate(errorKey) : "");
  field.setAttribute("aria-invalid", `${Boolean(errorKey)}`);
  return !errorKey;
}

function clearContactFieldErrors(form) {
  form.querySelectorAll("[data-contact-field]").forEach((field) => {
    field.setCustomValidity("");
    field.setAttribute("aria-invalid", "false");
    const errorElement = document.getElementById(field.dataset.errorId);
    errorElement.textContent = "";
    delete errorElement.dataset.errorKey;
  });
}

async function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const feedback = document.querySelector("#form-feedback");
  const submitButton = form.querySelector('button[type="submit"]');
  const contactFields = [...form.querySelectorAll("[data-contact-field]")];

  if (form.dataset.submitting === "true") {
    return;
  }

  if (form.elements.website.value.trim()) {
    showFeedback(feedback, "form.error.honeypot", "alert");
    return;
  }

  form.dataset.validationAttempted = "true";
  const invalidFields = contactFields.filter((field) =>
    !updateContactFieldError(field)
  );

  if (invalidFields.length > 0) {
    showFeedback(feedback, "form.error.validation", "alert");
    invalidFields[0].focus();
    return;
  }

  form.dataset.submitting = "true";
  form.setAttribute("aria-busy", "true");
  submitButton.disabled = true;
  submitButton.textContent = translate("form.loading");
  showFeedback(feedback, "form.sending");

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const phone = form.elements.phone.value.trim();
    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      school: form.elements.school.value.trim(),
      role: form.elements.role.value,
      message: form.elements.message.value.trim(),
      country: form.elements.country.value.trim(),
      city: form.elements.city.value.trim(),
      studentCountBand: form.elements.studentCountBand.value,
      consent: true
    };

    if (phone) {
      payload.phone = phone;
    }

    const response = await fetch(CONTACT_API_URL, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!response.ok) {
      const errorMessages = {
        400: translate("form.error.400"),
        403: translate("form.error.403"),
        405: translate("form.error.405"),
        413: translate("form.error.413"),
        415: translate("form.error.415"),
        429: `${translate("form.error.429")}${getRetryAfterMessage(response.headers.get("Retry-After"))}`,
        502: translate("form.error.502"),
        503: translate("form.error.503")
      }

      if (errorMessages[response.status]) {
        const retryAfter = response.status === 429
          ? response.headers.get("Retry-After")
          : "";
        showFeedback(
          feedback,
          `form.error.${response.status}`,
          "alert",
          { retryAfter }
        );
      } else {
        showFeedback(
          feedback,
          "form.error.generic",
          "alert",
          { status: response.status }
        );
      }
      return;
    }

    let result;

    try {
      result = await response.json();
    } catch (error) {
      result = null;
    }

    if (!result || result.success !== true) {
      showFeedback(feedback, "form.error.unconfirmed", "alert");
      return;
    }

    showFeedback(feedback, "form.success");
    form.reset();
    clearContactFieldErrors(form);
    delete form.dataset.validationAttempted;

    try {
      const previousCount =
        Number(localStorage.getItem("edusoftInquiryCount")) || 0;
      localStorage.setItem("edusoftInquiryCount", `${previousCount + 1}`);
    } catch (error) {
      console.error("Could not save the successful inquiry count locally.", error);
    }
  } catch (error) {
    if (error.name === "AbortError") {
      showFeedback(feedback, "form.error.timeout", "alert");
    } else {
      showFeedback(feedback, "form.error.offline", "alert");
    }

  } finally {
    window.clearTimeout(timeoutId);
    form.removeAttribute("aria-busy");
    delete form.dataset.submitting;
    submitButton.disabled = false;
    submitButton.textContent = translate("form.submit");
  }
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", handleContactSubmit);
  const contactFields = [...contactForm.querySelectorAll("[data-contact-field]")];

  const updateContactErrors = (event) => {
    const field = event.target;
    if (!field.matches("[data-contact-field]")) {
      return;
    }

    field.setCustomValidity("");
    if (contactForm.dataset.validationAttempted !== "true") {
      return;
    }

    updateContactFieldError(field);
    const hasErrors = contactFields.some((contactField) =>
      Boolean(getContactFieldError(contactField))
    );
    const feedback = document.querySelector("#form-feedback");
    if (!hasErrors && feedback.dataset.messageKey === "form.error.validation") {
      feedback.textContent = "";
      delete feedback.dataset.messageKey;
      feedback.setAttribute("role", "status");
    }
  };

  contactForm.addEventListener("input", updateContactErrors);
  contactForm.addEventListener("change", updateContactErrors);
}

function initializeBrandShimmer() {
  const header = document.querySelector(".site-header");

  if (!header || typeof IntersectionObserver === "undefined") {
    return;
  }

  let headerIsVisible = false;

  function updateShimmerState() {
    if (headerIsVisible && document.visibilityState === "visible") {
      header.classList.add("is-visible");
    } else {
      header.classList.remove("is-visible");
    }
  }

  const headerObserver = new IntersectionObserver((entries) => {
    headerIsVisible = entries.some((entry) => entry.isIntersecting);
    updateShimmerState();
  });

  headerObserver.observe(header);
  document.addEventListener("visibilitychange", updateShimmerState);
}

initializeBrandShimmer();

function initializeTeamPortraitMotion() {
  const triggers = document.querySelectorAll(".team-portrait-trigger");

  if (triggers.length === 0 || typeof window.matchMedia !== "function") {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const interactionStates = new Map();

  function updatePortrait(trigger) {
    const state = interactionStates.get(trigger);
    const portrait = trigger.querySelector("img");
    portrait.classList.toggle(
      "is-emphasized",
      !reducedMotion.matches && (state.isHovered || state.isFocused)
    );
  }

  triggers.forEach((trigger) => {
    const state = { isHovered: false, isFocused: false };
    interactionStates.set(trigger, state);

    trigger.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") {
        state.isHovered = true;
        updatePortrait(trigger);
      }
    });

    trigger.addEventListener("pointerleave", () => {
      state.isHovered = false;
      updatePortrait(trigger);
    });

    trigger.addEventListener("focus", () => {
      state.isFocused = true;
      updatePortrait(trigger);
    });

    trigger.addEventListener("blur", () => {
      state.isFocused = false;
      updatePortrait(trigger);
    });
  });

  const handleMotionPreference = (event) => {
    if (event.matches) {
      triggers.forEach((trigger) => {
        trigger.querySelector("img").classList.remove("is-emphasized");
      });
    } else {
      triggers.forEach(updatePortrait);
    }
  };

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", handleMotionPreference);
  } else if (typeof reducedMotion.addListener === "function") {
    reducedMotion.addListener(handleMotionPreference);
  }
}

initializeTeamPortraitMotion();

function initializeTeamPortraitDialog() {
  const dialog = document.querySelector("#team-portrait-dialog");
  const dialogImage = dialog && dialog.querySelector(".team-portrait-dialog-image");
  const caption = dialog && dialog.querySelector("#team-portrait-caption");
  const closeButton = dialog && dialog.querySelector(".team-portrait-dialog-close");

  if (!dialog || typeof dialog.showModal !== "function" || !dialogImage || !caption || !closeButton) {
    return;
  }

  let activeTrigger = null;

  document.querySelectorAll(".team-portrait-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const sourceImage = trigger.querySelector("img");
      const member = trigger.closest(".team-member");
      const name = member && member.querySelector("h3");

      if (!sourceImage || !name) {
        return;
      }

      activeTrigger = trigger;
      dialogImage.src = sourceImage.currentSrc || sourceImage.src;
      dialogImage.alt = translate(trigger.dataset.dialogAltKey);
      caption.textContent = name.textContent.trim();
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    if (activeTrigger && activeTrigger.isConnected) {
      activeTrigger.focus();
    }
    activeTrigger = null;
  });
}

initializeTeamPortraitDialog();
