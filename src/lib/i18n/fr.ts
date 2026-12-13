import type en from './en';
import type { Milestone } from './en';

// French typography: narrow no-break space ( ) before ? ! : ;
const fr: typeof en = {
  meta: {
    title: 'Harun Bahrudin — Ingénieur produit, UI/UX & frontend',
    description:
      'Harun Bahrudin, ingénieur produit, UI/UX et frontend en Indonésie, avec sept ans d’expérience. Ouvert aux postes à temps plein ou partiel : sur site, hybride ou à distance.',
    aboutTitle: 'À propos — Harun Bahrudin',
    aboutDescription:
      'Parcours, formation et méthode de travail. Sept ans à concevoir et développer des produits de visites virtuelles 360° et Google Street View pour GoThru.'
  },
  nav: {
    home: 'Accueil',
    work: 'Projets',
    expertise: 'Expertise',
    about: 'À propos',
    stack: 'Stack',
    contact: 'Contact',
    resume: 'CV',
    present: 'Présenter',
    getInTouch: 'Me contacter',
    active: 'Actif',
    toggleMenu: 'Ouvrir/fermer le menu',
    toggleTheme: 'Changer de thème',
    language: 'Langue',
    homeAria: 'Accueil',
    skip: 'Aller au contenu'
  },
  ruler: {
    portfolio: 'Portfolio',
    aboutTag: 'À propos // Harun',
    position: 'Position dans la page',
    home: {
      work: { label: 'Projets', sub: 'Projets choisis' },
      expertise: { label: 'Expertise', sub: 'Produit · UI/UX · Frontend' },
      approach: { label: 'Approche', sub: 'Ma façon de travailler' },
      stack: { label: 'Stack', sub: 'Outils du quotidien' },
      contact: { label: 'Contact', sub: 'Me contacter' }
    },
    aboutPage: {
      chronicles: { label: 'Parcours', sub: 'Mon histoire' },
      experience: { label: 'Carrière', sub: 'Expériences' },
      curation: { label: 'Méthode', sub: 'Travailler ensemble' },
      collab: { label: 'Contact', sub: 'Me contacter' }
    }
  },
  hero: {
    titlePre: 'Je conçois et je développe',
    titleEm: 'des produits web.',
    body: 'Ingénieur produit, UI/UX et frontend, avec sept ans d’expérience. Je prends une fonctionnalité depuis le premier croquis dans Figma jusqu’au code qui tourne en production. Je travaille en mode AI-native : Claude Code, Codex et Cursor accélèrent chaque étape, du prototype à la mise en production.',
    ctaPrimary: 'Voir mes projets',
    ctaSecondary: 'À propos'
  },
  work: {
    eyebrow: 'Projets choisis',
    eyebrowRight: 'GoThru · 2019–aujourd’hui',
    titlePre: 'Ce que j’ai',
    titleEm: 'conçu',
    titlePost: '.',
    body: 'Quelques écrans de produits GoThru que j’ai conçus. Le contenu des maquettes est fictif.',
    role: 'Rôle',
    roleVal: 'Design UI/UX',
    items: [
      { name: 'Panorra 360', kind: 'Application web', desc: 'Un fil social pour les photos 360°. On passe d’un des six modes d’affichage à l’autre, de l’ultra grand-angle à la little planet, sans quitter la publication.', alt: 'Fil web Panorra 360 avec visionneuse de photo 360° et menu des modes d’affichage' },
      { name: 'Panorra 360', kind: 'Application mobile', desc: 'Le même fil sur téléphone : onglets For You, Recent et Map, visionneuse plein écran et commentaires sous chaque publication.', alt: 'Trois écrans de l’application mobile Panorra 360 : fil, détail d’une publication et visionneuse plein écran' },
      { name: 'GoThru Dashboard', kind: 'Web · Mobile', desc: 'L’espace où les clients gèrent leurs visites virtuelles : recherche, filtres par hashtag, sélection multiple et statut de publication pour chaque visite.', alt: 'Page My Tours du GoThru Dashboard sur desktop et mobile en mode sombre' },
      { name: 'GoThru 360 · Gestionnaire de fichiers', kind: 'Application web', desc: 'Parcourir un dossier de panoramas et prévisualiser chacun dans une visionneuse 360° avec carte de localisation, avant de le modifier ou de l’envoyer.', alt: 'Gestionnaire de fichiers GoThru avec une grille de panoramas et un aperçu 360° du temple de Borobudur' }
    ]
  },
  expertise: {
    eyebrow: 'Ce que je fais',
    eyebrowRight: 'Produit · UI/UX · Frontend',
    titlePre: 'Le design et le code,',
    titleEm: 'une seule personne',
    titlePost: '.',
    body: 'Dans la plupart des équipes, une fonctionnalité passe du produit au design puis au frontend, et quelque chose se perd à chaque étape. Je fais les trois, donc moins d’allers-retours et moins de mauvaises surprises à la fin.',
    cards: [
      { category: 'Ingénierie produit', title: 'Transformer une idée en fonctionnalité', body: 'Je pars d’une idée encore floue, je détermine ce qu’il faut vraiment construire, et je la suis jusqu’à la mise en ligne.' },
      { category: 'Ingénierie UI/UX', title: 'Un design qui tient une fois codé', body: 'Je conçois les parcours et les écrans dans Figma, puis je les développe moi-même, y compris les états de chargement, vides et d’erreur que les maquettes oublient souvent.' },
      { category: 'Ingénierie frontend', title: 'Un code agréable à reprendre', body: 'Svelte ou React avec TypeScript, découpé en petits composants pour que la personne suivante s’y retrouve facilement.' },
      { category: 'Performance', title: 'Des pages qui s’affichent vite', body: 'Je garde les bundles légers et les animations fluides, et je vérifie la vitesse de chargement avant chaque mise en ligne.' }
    ]
  },
  approach: {
    eyebrow: 'Approche',
    eyebrowRight: 'Ma façon de travailler',
    titlePre: 'Fait pour',
    titleEm: 'durer',
    titlePost: '.',
    body: 'J’écris le code que j’aimerais reprendre moi-même. Des noms clairs, une structure simple, et des notes qui expliquent pourquoi une décision a été prise.',
    principles: [
      { title: 'Facile à maintenir', body: 'Un typage strict, des couches bien séparées et des composants qui ne font qu’une seule chose.' },
      { title: 'Fluide sur tous les écrans', body: 'Les mises en page et les animations sont pensées pour bien fonctionner sur téléphone, tablette et grand écran.' },
      { title: 'Accessible dès le départ', body: 'HTML sémantique, navigation au clavier et bons contrastes sont là dès le début.' }
    ]
  },
  stack: {
    eyebrow: 'Stack',
    eyebrowRight: 'Outils du quotidien',
    titlePre: 'Mes',
    titleEm: 'outils',
    titlePost: '.',
    body: 'Les outils que j’utilise tous les jours. Je les ai choisis pour le typage, des bundles légers et des interfaces réactives.',
    tools: [
      { role: 'Framework principal', desc: 'Mon choix par défaut. Moins de code à écrire, moins de code à envoyer.' },
      { role: 'Composants UI', desc: 'Pour les équipes et les projets qui tournent déjà dessus.' },
      { role: 'Typage', desc: 'Repère beaucoup de bugs avant même l’ouverture d’une pull request.' },
      { role: 'Design system', desc: 'Garde les espacements, les couleurs et la typo cohérents dans toute l’app.' },
      { role: 'Animation', desc: 'Pour les animations qui demandent un timing précis.' }
    ]
  },
  contact: {
    eyebrow: 'Ouvert aux postes à temps plein ou partiel',
    titlePre: 'Vous recrutez, ou vous avez un',
    titleEm: 'projet',
    titlePost: ' ?',
    body: 'Si vous recrutez pour du produit, de l’UI/UX ou du frontend, ou si vous avez un projet, envoyez-moi un petit message. Je suis ouvert aux postes sur site, hybrides et à distance, et prêt à déménager.',
    email: 'M’écrire',
    github: 'GitHub',
    top: 'Haut de page'
  },
  present: {
    eyebrow: 'Portfolio',
    title: 'Présentation',
    start: 'Présenter',
    share: 'Partager le lien',
    copied: 'Lien copié',
    prev: 'Précédent',
    next: 'Suivant',
    exit: 'Quitter',
    slide: 'Diapositive',
    hint: 'Flèches, Espace ou télécommande pour changer de diapositive. F pour le plein écran, Échap pour quitter.'
  },
  footer: {
    stripLeft: 'Harun Bahrudin // Portfolio',
    stripAvailable: 'Sur site, hybride ou à distance',
    stripTimezone: 'Indonésie (UTC+7)',
    bio: 'Ingénieur produit, UI/UX & frontend basé en Indonésie. Je conçois et développe des applications web pour des équipes attentives aux détails.',
    based: 'Subang, Indonésie // Prêt à déménager',
    navTitle: 'Navigation',
    navLinks: ['Accueil', 'Projets', 'Expertise', 'À propos', 'Stack technique', 'Contact'],
    navFoot: 'Plan du site',
    toolsTitle: 'Outils',
    toolsFoot: 'Au quotidien',
    aboutTitle: 'À propos',
    aboutLinks: ['Mon parcours', 'Expériences', 'Travailler ensemble', 'Principes'],
    aboutFoot: 'À propos de Harun',
    connectTitle: 'Réseaux',
    resume: 'CV (PDF)',
    email: 'E-mail',
    connectFoot: 'Me contacter',
    rights: 'Tous droits réservés',
    builtWith: 'Réalisé avec SvelteKit'
  },
  about: {
    eyebrow: '00 / À propos',
    eyebrowMeta: 'Harun Bahrudin // Produit · UI/UX · Frontend',
    titlePre: 'Designer',
    titleEm: 'et ingénieur',
    titlePost: '.',
    intro: [
      'Je suis ingénieur produit avec sept ans d’expérience, à distance, dans l’industrie créative et tech au Canada, là où le design UI/UX et le développement frontend se rejoignent. Pour moi, un produit est une histoire que l’utilisateur traverse. Je conçois ce parcours d’abord de son point de vue, puis je le développe avec le même soin dans le code, pour que rien ne se perde entre l’idée et ce que les gens utilisent vraiment.',
      'Mon travail couvre des produits web, mobiles et desktop pour les clients de GoThru. Comme je conçois et je développe, je peux transformer des parcours complexes en interfaces simples à utiliser et solides techniquement.'
    ],
    openToWork: 'Ouvert aux postes à temps plein ou partiel',
    languages: 'Anglais (courant) · Indonésien (langue maternelle)',
    timezone: 'Fuseau horaire : Indonésie (UTC+7)',
    statusFocus: 'Domaines : Produit · UI/UX · Frontend',
    highlights: {
      title: 'Points forts',
      items: [
        { stat: '5/5', label: 'Satisfaction client', text: 'Maintenue depuis 2019 sur les projets GoThru, et beaucoup de clients sont restés sur le long terme.' },
        { stat: '10', label: 'Produits', text: 'Interfaces conçues et développées pour 10 produits de la plateforme de visites virtuelles 360° et Google Street View de GoThru.' },
        { stat: '95–100%', label: 'Livré à temps', text: 'Des projets livrés dans les délais, en télétravail sur plusieurs fuseaux horaires.' },
        { stat: '7', label: 'Ans à distance', text: 'Chez GoThru, une entreprise canadienne, depuis novembre 2019.' }
      ]
    },
    story: {
      eyebrow: 'Mon parcours',
      eyebrowRight: 'Comment j’en suis arrivé là',
      bannerLabel: 'Espace de travail // Build • Design • Ship',
      bannerAltLight: 'L’espace de travail de Harun Bahrudin en journée',
      bannerAltDark: 'L’espace de travail de Harun Bahrudin la nuit',
      caption: 'Fig 00 // L’espace de travail de Harun',
      roles: 'Product Engineer • UI/UX Engineer • Frontend Engineer',
      titlePre: 'Comment',
      titleEm: 'j’en suis arrivé là',
      titlePost: '.',
      body: 'J’aimerais rejoindre une équipe qui apprécie les gens capables de penser comme un designer et de livrer comme un ingénieur. Si vous construisez quelque chose qui compte, parlons-en.',
      chapter: 'Chapitre',
      chapters: [
        {
          title: 'Tout a commencé dans le navigateur',
          tag: 'Les débuts',
          narrative:
            'Comme beaucoup de développeurs autodidactes, je voulais d’abord comprendre comment fonctionnait un site web. J’ai ouvert les DevTools, modifié un peu de CSS sur une page en ligne et vu le résultat changer tout de suite. Ça a suffi pour que je m’y mette.',
          specs: [
            { label: 'Point de départ', val: 'Les DevTools du navigateur' },
            { label: 'Premiers outils', val: 'HTML, CSS & JavaScript' },
            { label: 'Leçon clé', val: '« Inspecter l’élément » est un super-pouvoir' }
          ],
          specimenTitle: 'Fig 01 // Premières expériences',
          specimenSubtitle: 'Balisage, styles & syntaxe'
        },
        {
          title: 'Comprendre le navigateur',
          tag: 'Aller plus loin',
          narrative:
            'Avec des projets plus gros, je suis tombé sur des problèmes qu’aucune astuce CSS ne réglait : pages lentes, défilement saccadé, mises en page cassées sur petit écran. J’ai donc appris comment fonctionnent vraiment la mise en page et le rendu, et comment garder une interface rapide et accessible.',
          specs: [
            { label: 'Étape', val: 'Première application en production' },
            { label: 'Outils', val: 'TypeScript + bibliothèques de composants' },
            { label: 'Valeur clé', val: 'La performance est une fonctionnalité' }
          ],
          specimenTitle: 'Fig 02 // Mise en page & rendu',
          specimenSubtitle: 'La performance comme contrainte de design'
        },
        {
          title: 'Penser au produit dans son ensemble',
          tag: 'Responsabilité',
          narrative:
            'À un moment, j’ai arrêté de développer seulement ce qui était écrit dans le ticket. J’ai commencé à demander pourquoi une fonctionnalité était utile, à supprimer les dépendances inutilisées et à vérifier que tout marchait au clavier. Les produits s’en sont nettement améliorés.',
          specs: [
            { label: 'Architecture', val: 'Des couches claires et séparées' },
            { label: 'Focus', val: 'Ingénierie produit & UX' },
            { label: 'Règle', val: 'Ne construire que le nécessaire' }
          ],
          specimenTitle: 'Fig 03 // Systèmes & tokens',
          specimenSubtitle: 'Cartographie des tokens du design system'
        },
        {
          title: 'Ce que je fais aujourd’hui',
          tag: 'Aujourd’hui',
          narrative:
            'Aujourd’hui, je partage mon temps entre la logique produit et le travail d’interface, surtout avec Svelte et React. En dehors des projets, je teste de nouveaux outils, je lis sur la typographie et j’esquisse des idées d’interface.',
          specs: [
            { label: 'Statut', val: 'Ouvert aux postes à temps plein ou partiel' },
            { label: 'Fuseau horaire', val: 'Indonésie / UTC+7' },
            { label: 'Objectif', val: 'Des logiciels agréables à utiliser' }
          ],
          specimenTitle: 'Fig 04 // Espace de travail actuel',
          specimenSubtitle: 'Produit · UI/UX · Frontend'
        }
      ]
    },
    experience: {
      eyebrow: 'Expériences',
      eyebrowRight: 'Expérience & formation',
      titlePre: 'Là où',
      titleEm: 'j’ai travaillé',
      titlePost: '.',
      body: 'Depuis novembre 2019, je travaille à distance pour GoThru, une entreprise basée au Canada. J’y conçois et développe les interfaces de 10 produits de visites virtuelles 360° et Google Street View.',
      empty: 'Le parcours professionnel est en cours de mise à jour.',
      milestones: [
        {
          period: 'Nov. 2019 – aujourd’hui',
          role: 'Product Engineer',
          company: 'GoThru · Canada (à distance)',
          tag: 'UI/UX & Frontend',
          deliverables: [
            'Je conçois et développe les interfaces de 10 produits de la plateforme de visites virtuelles 360° et Google Street View de GoThru.',
            'Les produits : Panorra, TourMkr, GoThru Dashboard, StreetBuilder, GoThru Navigator, Villume, MapThru, GoThru PhotoStudio, GoThru 360 Virtual Tour Maker et GoThru Marketing.',
            'Je mène chaque projet de la recherche utilisateur et des wireframes jusqu’aux parcours, à l’UI haute fidélité, aux prototypes et à la passation aux développeurs dans Figma.',
            'Je transforme des besoins métier encore flous en parcours utilisateur clairs et en mises en page responsives.',
            'Je développe les interfaces en HTML, CSS et JavaScript pour que le produit final corresponde au design validé.',
            'J’utilise des outils de code IA (Claude Code, Codex, Cursor, OpenCode, Antigravity) et Google Stitch pour accélérer le prototypage et le passage du design au code.',
            'Note de satisfaction client de 5/5 et 95–100 % des projets livrés à temps, à distance avec des clients sur plusieurs fuseaux horaires.'
          ]
        },
        {
          period: 'Diplômé en 2025',
          role: 'Licence en systèmes d’information',
          company: 'University of Subang',
          tag: 'Formation',
          deliverables: [
            'Moyenne (GPA) 3,58 / 4,00.',
            'Certification : UI/UX Design, Build With Angga (BWA).',
            'Certification : HTML, CSS, JavaScript et Node.js, Udemy.'
          ]
        }
      ] as Milestone[]
    },
    beyond: {
      eyebrow: 'Travailler ensemble',
      eyebrowRight: 'Méthode & principes',
      titlePre: 'Comment on',
      titleEm: 'travaillerait ensemble',
      titlePost: '.',
      body: 'Ce à quoi vous pouvez vous attendre si on construit quelque chose ensemble.',
      cards: [
        {
          label: 'Méthode',
          title: 'Commencer petit',
          body: 'On se met d’accord sur une première partie, on la livre, puis on ajuste selon ce qu’on a appris.',
          foot: 'Étape par étape'
        },
        {
          label: 'Communication',
          title: 'Des nouvelles claires',
          body: 'De courts points écrits avec captures d’écran ou liens de prévisualisation, pour suivre l’avancement sans réunions en plus.',
          foot: 'Compatible asynchrone'
        },
        {
          label: 'Transmission',
          title: 'Tout vous appartient',
          body: 'Le code, les maquettes et les notes restent dans le dépôt et le Figma de l’équipe, rédigés pour que n’importe qui puisse reprendre.',
          foot: 'Rien de caché'
        },
        {
          label: 'Principes',
          title: 'Les règles que je suis',
          items: [
            'Sous 100 ms, tout semble instantané.',
            'Un code simple coûte moins cher à maintenir.',
            'L’accessibilité fait partie de la structure.',
            'Beau et facile à utiliser, c’est compatible.'
          ],
          foot: 'Sur chaque projet'
        }
      ]
    },
    collab: {
      eyebrow: 'Me contacter // Ouvert aux postes à temps plein ou partiel',
      titlePre: 'Travaillons',
      titleEm: 'ensemble',
      titlePost: '.',
      body: 'Si votre équipe a besoin de quelqu’un qui fait à la fois le design et le développement, j’aimerais en entendre parler. Envoyez-moi un petit message et on verra la suite ensemble.',
      email: 'M’écrire',
      back: 'Retour à l’accueil'
    }
  },
  cases: {
    view: 'Voir l’étude de cas',
    back: 'Tous les projets',
    eyebrow: 'Étude de cas',
    role: 'Rôle',
    company: 'Entreprise',
    companyVal: 'GoThru · Canada (à distance)',
    platform: 'Plateforme',
    live: 'Produit en ligne',
    challenge: 'Le défi',
    built: 'Ce que j’ai conçu',
    process: 'Ma méthode',
    outcome: 'Résultat',
    next: 'Projet suivant',
    processSteps: ['Recherche utilisateur et wireframes', 'Parcours utilisateur', 'UI haute fidélité dans Figma', 'Prototypes et passation aux développeurs'],
    // challenge / outcome: empty means not written yet; production leaves that section out (dev shows a TODO)
    items: [
      { features: ['Un fil social conçu pour les photos 360°', 'Six modes d’affichage, de l’ultra grand-angle à la little planet', 'Changer de mode sans quitter la publication'], challenge: 'Une photo 360° passe mal dans un fil classique : affichée à plat, elle paraît déformée, et ouvrir une visionneuse à part interrompt le défilement. Panorra avait besoin d’un fil où l’on comprend un panorama d’un coup d’œil et où on l’explore directement dans la publication.', outcome: 'Le fil et son menu des modes d’affichage sont en ligne sur panorra.com. On explore un panorama sans quitter la publication, et les mêmes principes ont servi de base à l’application mobile.' },
      { features: ['Onglets For You, Recent et Map', 'Une visionneuse 360° plein écran', 'Des commentaires sur chaque publication'], challenge: 'Le fil web devait s’adapter à un téléphone utilisé d’une seule main : un écran plus petit, un glissement à 360° qui entre en conflit avec le défilement, et trois façons de naviguer (For You, Recent, Map) sans surcharger l’écran.', outcome: 'L’application est disponible sur l’App Store. Le fil, le détail d’une publication et la visionneuse plein écran partagent le même système de mise en page que la version web : une modification de design s’applique aux deux plateformes.' },
      { features: ['Recherche dans toutes les visites virtuelles d’un client', 'Filtres par hashtag et sélection multiple', 'Un statut de publication pour chaque visite', 'Mises en page desktop et mobile en mode sombre'], challenge: 'Certains clients de GoThru gèrent des centaines de visites virtuelles. Avec l’ancienne liste, retrouver une visite, en organiser plusieurs à la fois ou savoir lesquelles étaient en ligne prenait du temps.', outcome: 'La recherche, les filtres par hashtag et la sélection multiple réduisent les opérations groupées à quelques clics, et chaque visite indique d’un coup d’œil si elle est publiée. Le tableau de bord est disponible sur gothru.co, sur desktop comme sur mobile.' },
      { features: ['Une vue en dossier des panoramas', 'Un aperçu 360° de chaque panorama', 'Une carte de localisation à côté de l’aperçu', 'Vérifier un panorama avant de le modifier ou de l’importer'], challenge: 'Les fichiers de panoramas portent souvent des noms génériques : les photographes devaient les ouvrir un par un pour trouver la bonne prise de vue, et une erreur de fichier n’était parfois repérée qu’après l’import.', outcome: 'Chaque panorama peut désormais être vérifié dans un aperçu 360°, à côté de sa carte de localisation, avant d’être modifié ou importé : un mauvais fichier est repéré plus tôt. Cette fonction fait partie de GoThru Photo Studio.' }
    ]
  },
  error: {
    title: 'Page introuvable',
    body: 'Cette page n’existe pas ou a été déplacée.',
    generic: 'Une erreur est survenue',
    back: 'Retour à l’accueil'
  }
};

export default fr;
