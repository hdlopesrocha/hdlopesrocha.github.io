// Chaînes de l’interface en français. Le contenu (projets, CV, …) vit dans
// src/data et y est localisé avec { en, pt, fr } puis résolu via localize().
export default {
  meta: {
    title: 'Henrique Lopes Rocha — Graphismes, Vulkan, IA et VR',
    description:
      'Portfolio et CV de Henrique Lopes Rocha, ingénieur en télécommunications et informatique (ex-CERN) : graphismes en temps réel, Vulkan et programmation GPU, rendu SDF, expériences IA, VR et informatique créative.'
  },
  language: {
    label: 'Langue',
    switchTo: 'Passer en {language}'
  },
  skip: 'Aller aux projets',
  nav: {
    brandHome: 'Henrique Lopes Rocha — accueil',
    primary: 'Principal',
    footer: 'Pied de page',
    home: 'Accueil',
    projects: 'Projets',
    about: 'À propos',
    cv: 'CV',
    contact: 'Contact',
    contactAria: 'Coordonnées',
    donate: 'faire un don',
    donateSats: 'Donner des sats',
    donateAria: 'Faire un don en sats via Lightning',
    github: 'GitHub',
    rss: 'Flux RSS — activité quotidienne des projets',
    toggleMenu: 'Afficher ou masquer le menu de navigation'
  },
  hero: {
    eyebrow: './home --welcome',
    avatarAlt: 'Avatar de Henrique Lopes Rocha',
    subtitle: 'Ingénieur en télécommunications et informatique · ex-CERN · Vulkan · IA · VR',
    lede: 'Une collection de projets explorant les graphismes en temps réel, la programmation GPU, les champs de distance signés, la génération procédurale, l’IA, la réalité virtuelle et le logiciel expérimental.'
  },
  projects: {
    eyebrow: './projects --list',
    title: 'Projets en graphismes, IA et au-delà',
    filterLabel: 'Filtrer les projets par catégorie',
    filterAll: 'tous',
  },
  card: {
    featured: 'en vedette',
    technologies: 'Technologies',
    stars: 'Étoiles',
    forks: 'Forks',
    updatedShort: 'maj',
    updatedLive: 'Dernier push (données GitHub en direct)',
    updatedCached: 'Dernier push (données du catalogue en cache)',
    created: 'Créé le {date}',
    lastPush: ' · dernier push {date}',
    openGithub: 'Ouvrir {name} sur GitHub',
    openSite: 'Ouvrir le site en direct de {name}',
    liveSite: 'Site en direct (GitHub Pages)',
    watchDemo: 'Regarder la vidéo de démonstration de {name}',
    demoVideo: 'Vidéo de démonstration',
    github: 'GitHub',
    live: 'Site',
    demo: 'Démo',
    apk: 'APK',
    downloadApk: 'Télécharger l’APK de {name} depuis GitHub Releases',
    apkTitle: 'Télécharger le dernier APK depuis GitHub Releases'
  },
  about: {
    eyebrow: './about --whoami',
    ledeBefore:
      'Master en ingénierie des télécommunications et de l’informatique (IST Lisbonne). Auparavant développement de logiciels de recrutement, de planification et d’entrepôt au ',
    ledeStrong: 'CERN',
    ledeAfter:
      ', travail full-stack et mobile chez Bullray-CIT, et recherche en vidéoconférence en temps réel à l’IST/INESC. Aujourd’hui concentré sur les moteurs Vulkan, le rendu SDF, les outils IA, la musique VR et l’informatique créative.',
    offScreen: 'Hors écran : {interests}',
    cvEn: 'CV · anglais (PDF)',
    fullResume: 'CV complet',
    github: 'GitHub',
    interestsTitle: '$ interests --list',
    interests: [
      'C++ et Vulkan',
      'Rendu en temps réel',
      'Programmation GPU',
      'Champs de distance signés',
      'Génération procédurale',
      'Outils et agents IA',
      'Réalité virtuelle',
      'Développement web',
      'Logiciel expérimental'
    ]
  },
  resume: {
    eyebrow: './cv --show',
    title: 'CV',
    intro:
      'Ingénieur logiciel (master, IST Lisbonne) — auparavant au CERN, chez Bullray-CIT et à l’IST/INESC. CV complet au format PDF, en anglais :',
    cvEn: 'CV · anglais (PDF)',
    latex: 'Source LaTeX',
    experience: 'Expérience',
    education: 'Formation',
    masterThesis: '// mémoire de master',
    masterThesisNote:
      ' — vidéoconférence interactive multi-utilisateurs avec enregistrement, superposition de contenu et éditeur de texte collaboratif.',
    watchDemo: 'Voir la démonstration',
    skills: 'Compétences',
    programming: 'programmation',
    databases: 'bases de données',
    languagesSoft: 'langues et compétences transversales',
    earlierApps: 'Applications antérieures',
    earlierNote: '(d’après le CV — avant GitHub)',
    video: 'Vidéo'
  },
  contact: {
    eyebrow: './contact --chat',
    title: 'Discuter sur Nostr',
    ledeBefore: 'Ceci est une discussion en direct, ',
    ledeStrong: 'chiffrée de bout en bout',
    ledeAfter:
      ' (messages privés NIP-04) qui passe directement de votre navigateur à mes relais — sans compte, sans backend, sans intermédiaire. Votre identité de discussion est générée localement et conservée uniquement dans le stockage de ce navigateur. Les réponses du propriétaire du site apparaissent automatiquement dans le fil.',
    npubEyebrow: './npub --dm',
    npubTitle: 'Écrivez-moi sur Nostr',
    npubIntro:
      'Scannez le code QR ou copiez mon npub pour m’écrire depuis n’importe quel client Nostr — chiffré de bout en bout.',
    copyNpub: 'Copier le npub',
    copied: 'Copié ✓',
    qrLabel: 'Code QR du npub',
    qrHint: 'scannez pour copier le npub'
  },
  chat: {
    chattingAs: 'discussion en tant que',
    storedOnly: '(stocké uniquement dans ce navigateur)',
    copyMine: 'Copier mon npub',
    copied: 'Copié ✓',
    check: 'Vérifier',
    conversation: 'Conversation avec le propriétaire du site',
    empty:
      'Aucun message pour l’instant — dites bonjour ci-dessous. Les réponses du propriétaire du site apparaissent ici automatiquement tant que cet onglet est ouvert.',
    owner: 'propriétaire ✓',
    messageLabel: 'Message au propriétaire du site',
    placeholder: 'Écrivez un message… (chiffré de bout en bout)',
    send: 'Envoyer',
    status: {
      starting: '// démarrage…',
      listening: '// à l’écoute sur {live}/{total} relais (mp + gift-wrap)',
      rechecking: '// nouvelle vérification des relais…',
      slowDown: '// ralentissez — réessayez dans {seconds} s',
      sent: '// ✓ envoyé via {ok}/{total} relais — les réponses s’affichent ci-dessus',
      noRelay: '// ✗ aucun relais ne l’a accepté — vérifiez la connexion et réessayez',
      sendFailed: '// ✗ échec de l’envoi dans ce navigateur',
      connecting: '// connexion aux relais…',
      stillConnecting:
        '// connexion toujours en cours — vos messages passent quand même ; appuyez sur ↻ Vérifier'
    }
  },
  donate: {
    eyebrow: './donate',
    title: 'Faire un don avec Lightning',
    intro:
      'Choisissez un montant et une facture est générée immédiatement via Lightning Address (LNURL-pay) — payez-la depuis n’importe quel portefeuille Lightning. Sans compte, sans backend.',
    copy: 'Copier',
    copied: 'Copié ✓',
    amountLabel: 'Montant du don en sats',
    customAmount: 'Montant personnalisé en sats',
    custom: 'personnalisé',
    sats: 'sats',
    comment: 'Commentaire',
    commentHint: '(facultatif, affiché avec le paiement)',
    commentPlaceholder: 'merci pour les pixels',
    talkingToWallet: 'Communication avec le portefeuille…',
    generate: 'Générer une facture de {amount} sats',
    qrLabel: 'Code QR de la facture Lightning',
    copyInvoice: 'Copier la facture',
    openWallet: 'Ouvrir dans le portefeuille',
    expires:
      'Les factures expirent — payez rapidement. Le paiement ne peut pas être détecté depuis ici ; merci dans tous les cas.',
    status: {
      idle: '// choisissez un montant — la facture s’affiche ici',
      min: '// saisissez au moins 1 sat',
      fetching: '// récupération des paramètres lnurl…',
      range: '// le portefeuille autorise {min}–{max} sats',
      generating: '// génération de la facture…',
      ready: '// facture de {amount} sats — scannez ou ouvrez dans le portefeuille',
      unreachable:
        '// portefeuille injoignable — envoyez plutôt à l’adresse ci-dessus depuis n’importe quel portefeuille Lightning'
    },
    bitcoinEyebrow: './donate --bitcoin',
    bitcoinTitle: 'Faire un don avec Bitcoin',
    bitcoinIntro:
      'Silent Payments (BIP-352) — scannez le code QR stylisé ou copiez l’adresse Silent Payments réutilisable depuis n’importe quel portefeuille Bitcoin compatible.',
    bitcoinQrAlt: 'Code QR stylisé pour l’adresse de don Bitcoin Silent Payments',
    bitcoinCaption: 'Bitcoin · Silent Payments (BIP-352)',
    thanksEyebrow: './donate --thanks',
    thanksTitle: 'Merci aux donateurs',
    thanksText:
      'Aux trois donateurs qui ont contribué anonymement : du plus profond de mon cœur, un grand merci. Je vais accumuler les dons pour acheter un nouvel ordinateur afin de pousser l’IA aux limites de la réalité et de l’imagination. N’hésitez pas à laisser un message en faisant un don.',
    thanksDonors: [
      'Anonyme — 65 536 sats (~31 €), 13 déc.',
      'Anonyme — 8 192 sats (~4 €), 15 déc.',
      'Anonyme — 16 384 sats (~8 €), 24 déc.'
    ]
  },
  vcard: {
    eyebrow: './vcard --save',
    basedIn: 'situé à',
    phone: 'téléphone',
    email: 'e-mail',
    site: 'site',
    github: 'github',
    youtube: 'youtube',
    soundcloud: 'soundcloud',
    nostr: 'nostr',
    telegram: 'telegram',
    lnurl: 'lnurl',
    copy: 'Copier',
    copyLocation: 'Copier la localisation',
    copyPhone: 'Copier le téléphone',
    copySite: 'Copier l’URL du site',
    copyNpub: 'Copier le npub',
    copyLightning: 'Copier l’adresse Lightning',
    locationCopied: 'Localisation copiée',
    phoneCopied: 'Téléphone copié',
    siteCopied: 'Site copié',
    npubCopied: 'npub copié',
    lightningCopied: 'Adresse Lightning copiée',
    download: 'Télécharger le .vcf',
    copyText: 'Copier le texte vCard',
    copied: 'Copié ✓',
    hint: 'scannez pour enregistrer · cliquez pour télécharger',
    downloadAria: 'Télécharger le contact au format .vcf',
    downloadTitle: 'Cliquez pour télécharger le .vcf'
  },
  footer: {
    tagline: 'Graphismes · Vulkan · IA · VR — portfolio expérimental servi depuis GitHub Pages.',
    built: "// construit avec vue + vite · sans backend · base : '/'",
    rights: '© {year} Henrique Lopes Rocha'
  },
  audio: {
    mic: {
      requesting: 'Demande du micro…',
      live: 'Micro actif',
      use: 'Utiliser le microphone'
    },
    source: {
      mic: 'microphone · en direct',
      file: 'fichier audio',
      none: 'aucune source audio'
    },
    changeAudio: 'Changer l’audio',
    uploadAudio: 'Charger un fichier audio',
    pauseAudio: 'Mettre l’audio en pause',
    playAudio: 'Lire l’audio',
    stopAudio: 'Arrêter l’audio',
    cta: 'Transformez le son en mouvement — utilisez votre microphone, chargez un MP3 ou essayez la piste de démonstration.',
    tryDemo: 'Essayer la démo',
    demoLoading: 'Chargement de la démo…',
    sceneControls: 'Contrôles de la scène d’arrière-plan',
    filterControls: 'Contrôles du filtre passe-bande',
    bandPass: 'passe-bande',
    on: 'activé',
    off: 'désactivé',
    presets: {
      bass: 'BASSES',
      snare: 'CAISSE',
      voice: 'VOIX',
      melody: 'MÉLODIE'
    },
    scene: {
      title: 'scène',
      glowStrength: 'intensité du halo',
      particles: 'particules',
      count: 'nombre · {count}',
      trailLength: 'longueur des traînées · {length}',
      particleSpeed: 'vitesse des particules · {speed}×',
      symbolSpacing: 'espacement des symboles · {spacing} px',
      perlinNoise: 'bruit de Perlin',
      octaves: 'octaves · {count}',
      lacunarity: 'lacunarité · {value}',
      amplitude: 'amplitude · {value}',
      gain: 'gain · {value}',
      contrast: 'contraste · {value}',
      brightness: 'luminosité · {value}',
      period: 'période · {value} s',
      scale: 'échelle · {value}',
      speed: 'vitesse · {value}×',
      projectCards: 'cartes de projets',
      cardFragments: 'fragments Voronoï'
    },
    sceneToggles: {
      showGraph: 'graphe',
      showTriangles: 'triangles',
      showGlow: 'halo',
      showParticles: 'particules',
      showTrails: 'traînées',
      showDots: 'points',
      showMatrix: 'matrice',
      showSmoke: 'bruit'
    },
    freq: 'fréq. · {hz} Hz',
    q: 'Q · {value}',
    chooseColor: 'Choisir une couleur pour {label}',
    colorAria: 'couleur de {label}',
    meters: {
      bass: 'basses / grosse caisse',
      snare: 'caisse claire',
      voice: 'voix',
      melody: 'mélodie'
    },
    errors: {
      micDenied: 'L’accès au microphone a été refusé. Autorisez-le dans les paramètres du navigateur et réessayez.',
      micNotFound: 'Aucun microphone n’a été détecté sur cet appareil.',
      micInUse: 'Le microphone est déjà utilisé par une autre application.',
      micSettings: 'Le microphone sélectionné ne prend pas en charge les paramètres audio demandés.',
      micStart: 'Impossible de démarrer le microphone.',
      secureOrigin:
        'L’accès au microphone nécessite une origine sécurisée (HTTPS ou localhost) et un navigateur moderne.',
      badFile: 'Ce fichier ne semble pas être un fichier audio. Essayez MP3, WAV, OGG, M4A ou FLAC.',
      loadFailed: 'Impossible de charger ce fichier audio{detail}',
      playbackBlocked: 'Le navigateur a bloqué la lecture. Appuyez de nouveau sur lire pour reprendre.',
      audioLoaded: 'Audio chargé. Appuyez sur lire pour le démarrer.',
      demoFailed: 'Impossible de charger la piste de démonstration. Utilisez plutôt votre microphone ou choisissez un fichier MP3.'
    }
  },
  video: {
    stopExport: 'Arrêter l’export et enregistrer la vidéo',
    noFile: 'Exporter la vidéo (chargez d’abord un fichier de musique)',
    ready: 'Exporter l’arrière-plan animé avec la musique',
    recording: 'enregistrement {elapsed} · gardez cet onglet visible · cliquez sur exporter pour arrêter',
    notices: {
      saved: 'Enregistré {filename} ({duration}) — H.264 {width}×{height} + {audio} 48 kHz{color}.',
      savedWebm:
        'Enregistré {filename} ({duration}) — l’export MP4 était indisponible, il s’agit donc d’un repli WebM.',
      recordingWebm:
        'L’export MP4 via WebCodecs n’est pas disponible dans ce navigateur — enregistrement en WebM à la place.'
    },
    errors: {
      encoderFinish: 'L’encodeur n’a pas pu terminer la vidéo{detail}',
      mp4Finalize: 'Le MP4 n’a pas pu être finalisé{detail}',
      saveFailed: 'La vidéo a été encodée mais n’a pas pu être enregistrée{detail}',
      audioEncode: 'La piste audio n’a pas pu être encodée{detail}',
      audioCapture: 'La capture audio a échoué{detail}',
      backgroundCapture: 'L’arrière-plan animé n’a pas pu être capturé{detail}',
      frameEncode: 'L’image vidéo n’a pas pu être encodée{detail}',
      videoMux: 'La vidéo n’a pas pu être multiplexée{detail}',
      videoEncode: 'L’encodage vidéo a échoué{detail}',
      audioMux: 'L’audio n’a pas pu être multiplexé{detail}',
      audioEncodeFailed: 'L’encodage audio a échoué{detail}',
      noPixels: 'Le canevas de l’arrière-plan animé ne contient aucun pixel affichable.',
      noExportCanvas: 'Impossible de créer le canevas d’export.',
      noTrack: 'Impossible de capturer la piste musicale sélectionnée.',
      audioProcess: 'La piste audio n’a pas pu être traitée{detail}',
      trackStart: 'La piste sélectionnée n’a pas pu démarrer depuis le début.',
      unsupported:
        'Ce navigateur ne prend en charge ni l’export MP4 via WebCodecs ni l’enregistrement WebM ; l’export vidéo est donc indisponible.',
      browserChose: 'Le navigateur a choisi {mime}.',
      unknownContainer: 'un conteneur inconnu',
      webmRecorder: 'Le navigateur n’a pas pu créer d’enregistreur WebM.',
      noVideoData: 'L’enregistreur n’a produit aucune donnée vidéo. Réessayez l’export.',
      badContainer: 'Le navigateur a produit {container} au lieu de WebM ; rien n’a donc été enregistré.',
      unknownFormat: 'un format non reconnu',
      saveRecordedFailed: 'La vidéo a été enregistrée mais n’a pas pu être sauvegardée{detail}',
      exportFailed: 'L’export vidéo a échoué{detail}',
      loadMusicFirst: 'Chargez d’abord un fichier de musique — l’audio du microphone n’est pas exporté comme piste.',
      noCanvas: 'Le canevas de l’arrière-plan animé n’est pas disponible pour la capture.',
      mp4Start: 'L’export MP4 n’a pas pu démarrer.',
      exportStart: 'L’export vidéo n’a pas pu démarrer.',
      webcodecsUnavailable: 'L’export MP4 via WebCodecs est indisponible dans ce navigateur.',
      stopCleanly: 'L’export vidéo n’a pas pu s’arrêter proprement{detail}',
      emptyFile: 'le multiplexeur a produit un fichier vide',
      noVideoTrack: 'L’arrière-plan animé n’a pas fourni de piste vidéo.'
    }
  }
}
