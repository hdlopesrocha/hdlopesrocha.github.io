// Factual CV data, transcribed from https://github.com/hdlopesrocha/cv (cv.tex).
// Nothing here is invented — dates, roles, grades and links come from the CV.
// Human-readable text is localized as { en, pt, fr } and resolved with localize().

export const RESUME = {
  fullName: 'Henrique Duarte Lopes Rocha',
  title: {
    en: 'Telecommunications and Informatics Engineer',
    pt: 'Engenheiro de Telecomunicações e Informática',
    fr: 'Ingénieur en télécommunications et informatique',
  },
  location: 'Castelo Branco, Portugal',
  email: 'hdlopesrocha@protonmail.com',
  phone: '(+351) 938781922',
  phoneHref: 'tel:+351938781922',
  github: 'https://github.com/hdlopesrocha',
  youtube: 'https://www.youtube.com/user/hdlopesrocha',
  soundcloud: 'https://soundcloud.com/hdlopesrocha',
  telegram: '@hdlopesrocha',
  telegramUrl: 'https://t.me/hdlopesrocha',
  site: 'https://hdlopesrocha.github.io/',
  cvEn: 'https://github.com/hdlopesrocha/cv/blob/master/cv.pdf',
}

export const experience = [
  {
    org: 'CERN',
    place: {
      en: 'European Organization for Nuclear Research',
      pt: 'Organização Europeia para a Investigação Nuclear',
      fr: 'Organisation européenne pour la recherche nucléaire',
    },
    link: 'https://indico.cern.ch/event/844444/attachments/1909261/3154346/IST_CERN_Collaboration_Agreement_Visita_dos_Professor_Arlindo_Oliveira___Nuno_Roma_4th_of_September_2019.pdf',
    linkLabel: {
      en: 'IST–CERN agreement (PDF)',
      pt: 'Acordo IST–CERN (PDF)',
      fr: 'Convention IST–CERN (PDF)',
    },
    roles: [
      {
        period: '2019 –',
        title: {
          en: 'Full-Stack Development & Support — FAP-BC-UI',
          pt: 'Desenvolvimento e Suporte Full-Stack — FAP-BC-UI',
          fr: 'Développement et support full-stack — FAP-BC-UI',
        },
        detail: {
          en: 'Maintenance, development and support of recruitment and document-management applications.',
          pt: 'Manutenção, desenvolvimento e suporte de aplicações de recrutamento e gestão documental.',
          fr: 'Maintenance, développement et support d’applications de recrutement et de gestion documentaire.',
        },
        tags: ['Vue', 'React', 'Elastic Search', 'Prometheus', 'OracleHR', 'Activiti'],
      },
      {
        period: {
          en: 'Sep 2019 · 4 days',
          pt: 'set 2019 · 4 dias',
          fr: 'sept. 2019 · 4 jours',
        },
        title: {
          en: 'Speaker — CERN Spring Campus, Hamburg University of Technology',
          pt: 'Orador — CERN Spring Campus, Universidade Técnica de Hamburgo',
          fr: 'Conférencier — CERN Spring Campus, université technique de Hambourg',
        },
        detail: {
          en: 'Talks: “Exploring Music Using the WebAudio API” and “Visualizing Music in 2D and 3D Using the Canvas API and WebGL”.',
          pt: 'Palestras: “Exploring Music Using the WebAudio API” e “Visualizing Music in 2D and 3D Using the Canvas API and WebGL”.',
          fr: 'Présentations : « Exploring Music Using the WebAudio API » et « Visualizing Music in 2D and 3D Using the Canvas API and WebGL ».',
        },
        tags: ['WebAudio', 'Canvas', 'WebGL'],
        link: 'https://hdlopesrocha.github.io/spring-campus-2019/dist/spring/',
        linkLabel: {
          en: 'Talk demos',
          pt: 'Demos das palestras',
          fr: 'Démos des présentations',
        },
      },
      {
        period: {
          en: '2018 · 6 months',
          pt: '2018 · 6 meses',
          fr: '2018 · 6 mois',
        },
        title: {
          en: 'Full-Stack & Database Development — IMPACT',
          pt: 'Desenvolvimento Full-Stack e de Bases de Dados — IMPACT',
          fr: 'Développement full-stack et bases de données — IMPACT',
        },
        detail: {
          en: 'Maintenance and optimization of an intervention management, planning and coordination tool.',
          pt: 'Manutenção e optimização de uma ferramenta de gestão, planeamento e coordenação de intervenções.',
          fr: 'Maintenance et optimisation d’un outil de gestion, de planification et de coordination des interventions.',
        },
        tags: ['Grails', 'HazelCast'],
      },
      {
        period: {
          en: 'Apr 2018 · 4 days',
          pt: 'abr 2018 · 4 dias',
          fr: 'avr. 2018 · 4 jours',
        },
        title: {
          en: 'Speaker — CERN Spring Campus, Riga Technical University',
          pt: 'Orador — CERN Spring Campus, Universidade Técnica de Riga',
          fr: 'Conférencier — CERN Spring Campus, université technique de Riga',
        },
        detail: {
          en: 'Talks: “Real-time communications between web browsers using WebRTC” and “Collision detection for massive object counts in 3D”.',
          pt: 'Palestras: “Real-time communications between web browsers using WebRTC” e “Collision detection for massive object counts in 3D”.',
          fr: 'Présentations : « Real-time communications between web browsers using WebRTC » et « Collision detection for massive object counts in 3D ».',
        },
        tags: ['WebRTC', '3D', 'Collision detection'],
      },
      {
        period: {
          en: '2018 · 6 months',
          pt: '2018 · 6 meses',
          fr: '2018 · 6 mois',
        },
        title: {
          en: 'Full-Stack & Mobile Development — DigiWare',
          pt: 'Desenvolvimento Full-Stack e Móvel — DigiWare',
          fr: 'Développement full-stack et mobile — DigiWare',
        },
        detail: {
          en: 'Work-delivery tool for a warehouse at CERN.',
          pt: 'Ferramenta de entrega de trabalho para um armazém no CERN.',
          fr: 'Outil de distribution du travail pour un entrepôt du CERN.',
        },
        tags: ['SpringBoot', 'Ionic', 'Angular', 'Hibernate', 'Oracle DB'],
      },
      {
        period: {
          en: '2017 · 2 months',
          pt: '2017 · 2 meses',
          fr: '2017 · 2 mois',
        },
        title: {
          en: 'Front-end & Business Intelligence — APT',
          pt: 'Front-end e Business Intelligence — APT',
          fr: 'Front-end et Business Intelligence — APT',
        },
        detail: {
          en: 'Cost-analysis tool for CERN activities.',
          pt: 'Ferramenta de análise de custos para actividades do CERN.',
          fr: 'Outil d’analyse des coûts pour les activités du CERN.',
        },
        tags: ['Grails', 'GWT', 'Pentaho'],
      },
      {
        period: {
          en: '2016–2018 · 2 years',
          pt: '2016–2018 · 2 anos',
          fr: '2016–2018 · 2 ans',
        },
        title: {
          en: 'Applications Development — PLAN',
          pt: 'Desenvolvimento de Aplicações — PLAN',
          fr: 'Développement d’applications — PLAN',
        },
        detail: {
          en: 'Planning tool for CERN activities, built with Event Sourcing (ES) and CQRS patterns.',
          pt: 'Ferramenta de planeamento para actividades do CERN, construída com padrões Event Sourcing (ES) e CQRS.',
          fr: 'Outil de planification pour les activités du CERN, construit avec les patrons Event Sourcing (ES) et CQRS.',
        },
        tags: ['SpringBoot', 'Handlebars', 'Hibernate', 'Oracle DB', 'ES', 'CQRS'],
      },
      {
        period: {
          en: '2016 · 2 months',
          pt: '2016 · 2 meses',
          fr: '2016 · 2 mois',
        },
        title: {
          en: 'Full-Stack Development — PM-Support calendar',
          pt: 'Desenvolvimento Full-Stack — calendário PM-Support',
          fr: 'Développement full-stack — calendrier PM-Support',
        },
        detail: {
          en: 'Calendar application for support time management.',
          pt: 'Aplicação de calendário para gestão de tempo de suporte.',
          fr: 'Application de calendrier pour la gestion du temps de support.',
        },
        tags: ['SpringBoot', 'JIRA', 'Thymeleaf', 'Polymer'],
      },
    ],
  },
  {
    org: 'Bullray-CIT',
    place: 'Portugal',
    roles: [
      {
        period: {
          en: '2016 · 7 months',
          pt: '2016 · 7 meses',
          fr: '2016 · 7 mois',
        },
        title: {
          en: 'Applications Development',
          pt: 'Desenvolvimento de Aplicações',
          fr: 'Développement d’applications',
        },
        detail: {
          en: 'UI for a bank security device synced with servers: microcontroller sensor data over USB, JavaFX interface, network-camera discovery.',
          pt: 'Interface para um dispositivo de segurança bancário sincronizado com servidores: dados de sensores de microcontrolador via USB, interface JavaFX, descoberta de câmaras de rede.',
          fr: 'Interface pour un dispositif de sécurité bancaire synchronisé avec des serveurs : données de capteurs de microcontrôleur via USB, interface JavaFX, découverte de caméras réseau.',
        },
        tags: ['JavaFX', 'USB', 'nmap'],
      },
      {
        period: {
          en: '2015 · 2 months',
          pt: '2015 · 2 meses',
          fr: '2015 · 2 mois',
        },
        title: {
          en: 'Android Development',
          pt: 'Desenvolvimento Android',
          fr: 'Développement Android',
        },
        detail: {
          en: 'Optimization and bug fixes for an Android app uploading GPS, camera and microphone data in background.',
          pt: 'Optimização e correcção de erros numa app Android que envia dados de GPS, câmara e microfone em segundo plano.',
          fr: 'Optimisation et corrections de bogues pour une application Android envoyant des données GPS, caméra et microphone en arrière-plan.',
        },
        tags: ['Android'],
      },
      {
        period: {
          en: '2015 · 2 months',
          pt: '2015 · 2 meses',
          fr: '2015 · 2 mois',
        },
        title: {
          en: 'Systems Development',
          pt: 'Desenvolvimento de Sistemas',
          fr: 'Développement de systèmes',
        },
        detail: {
          en: 'Streaming server for authenticated video receiving/recording; evaluated FFServer, nginx-rtmp and Wowza, shipped Kurento with WebRTC.',
          pt: 'Servidor de streaming para recepção/gravação de vídeo autenticada; avaliados FFServer, nginx-rtmp e Wowza, implementado Kurento com WebRTC.',
          fr: 'Serveur de streaming pour la réception/enregistrement vidéo authentifié ; évaluation de FFServer, nginx-rtmp et Wowza, déploiement de Kurento avec WebRTC.',
        },
        tags: ['Kurento', 'WebRTC', 'Streaming'],
      },
      {
        period: {
          en: '2015–2016 · 20 months',
          pt: '2015–2016 · 20 meses',
          fr: '2015–2016 · 20 mois',
        },
        title: {
          en: 'Full-Stack Web Development',
          pt: 'Desenvolvimento Web Full-Stack',
          fr: 'Développement web full-stack',
        },
        detail: {
          en: 'Incident-handling server with real-time monitoring over WebSockets.',
          pt: 'Servidor de gestão de incidentes com monitorização em tempo real via WebSockets.',
          fr: 'Serveur de gestion d’incidents avec supervision en temps réel via WebSockets.',
        },
        tags: ['PlayFramework', 'MongoDB', 'Maven', 'jQuery', 'Bootstrap'],
      },
      {
        period: {
          en: '2014 · 4 months',
          pt: '2014 · 4 meses',
          fr: '2014 · 4 mois',
        },
        title: {
          en: 'Full-Stack Web Development',
          pt: 'Desenvolvimento Web Full-Stack',
          fr: 'Développement web full-stack',
        },
        detail: {
          en: 'Chat-application architecture with message sync over HTTP long polling.',
          pt: 'Arquitectura de aplicação de chat com sincronização de mensagens por HTTP long polling.',
          fr: 'Architecture d’application de chat avec synchronisation des messages par HTTP long polling.',
        },
        tags: ['Android', 'PlayFramework', 'MongoDB'],
      },
    ],
  },
  {
    org: 'IST / INESC',
    place: {
      en: 'Instituto Superior Técnico, Lisbon',
      pt: 'Instituto Superior Técnico, Lisboa',
      fr: 'Instituto Superior Técnico, Lisbonne',
    },
    roles: [
      {
        period: {
          en: '2015 · 1 year',
          pt: '2015 · 1 ano',
          fr: '2015 · 1 an',
        },
        title: {
          en: 'Master Thesis — interactive multi-user video chat',
          pt: 'Tese de Mestrado — videochat interactivo multiusador',
          fr: 'Mémoire de master — vidéoconférence interactive multi-utilisateurs',
        },
        detail: {
          en: 'Recording, content overlay and collaborative text editor; Kurento mixing + QR detection, operational transforms via ot.js.',
          pt: 'Gravação, sobreposição de conteúdo e editor de texto colaborativo; mistura Kurento + detecção de QR, transformações operacionais via ot.js.',
          fr: 'Enregistrement, superposition de contenu et éditeur de texte collaboratif ; mixage Kurento + détection QR, transformations opérationnelles via ot.js.',
        },
        tags: ['Kurento', 'WebRTC', 'ot.js', 'JavaScript'],
        link: 'https://www.youtube.com/watch?v=TWfbcBKbseA',
        linkLabel: {
          en: 'Watch demo',
          pt: 'Ver demonstração',
          fr: 'Voir la démonstration',
        },
      },
      {
        period: {
          en: '2014 · 6 months',
          pt: '2014 · 6 meses',
          fr: '2014 · 6 mois',
        },
        title: {
          en: 'Scientific Initiation Scholarship — INESC',
          pt: 'Bolsa de Iniciação Científica — INESC',
          fr: 'Bourse d’initiation scientifique — INESC',
        },
        detail: {
          en: 'Frontend development for the Bimk project.',
          pt: 'Desenvolvimento front-end para o projecto Bimk.',
          fr: 'Développement front-end pour le projet Bimk.',
        },
        tags: ['PlayFramework', 'Revit API', 'Git'],
      },
      {
        period: {
          en: '2013 · 6 months',
          pt: '2013 · 6 meses',
          fr: '2013 · 6 mois',
        },
        title: {
          en: 'Scientific Initiation Scholarship — CEG-IST',
          pt: 'Bolsa de Iniciação Científica — CEG-IST',
          fr: 'Bourse d’initiation scientifique — CEG-IST',
        },
        detail: {
          en: 'Decision-analysis software (MACBETH) in WPF, with a judgement-suggestion algorithm over lpsolve.',
          pt: 'Software de análise de decisão (MACBETH) em WPF, com um algoritmo de sugestão de juízos sobre lpsolve.',
          fr: 'Logiciel d’aide à la décision (MACBETH) en WPF, avec un algorithme de suggestion de jugements sur lpsolve.',
        },
        tags: ['WPF', 'C#', 'lpsolve'],
      },
    ],
  },
  {
    org: {
      en: 'Earlier',
      pt: 'Anteriores',
      fr: 'Antérieur',
    },
    place: '',
    roles: [
      {
        period: {
          en: '2013 · 2 weeks',
          pt: '2013 · 2 semanas',
          fr: '2013 · 2 semaines',
        },
        title: {
          en: 'Summer Work — LCG',
          pt: 'Trabalho de Verão — LCG',
          fr: 'Travail d’été — LCG',
        },
        detail: {
          en: 'Frontend for decision-analysis software.',
          pt: 'Front-end para software de análise de decisão.',
          fr: 'Front-end pour logiciel d’analyse de décision.',
        },
        tags: ['ASP.NET'],
      },
      {
        period: '2012',
        title: {
          en: 'Pizza Night Competition — 2nd place, Windows Phone',
          pt: 'Competição Pizza Night — 2.º lugar, Windows Phone',
          fr: 'Compétition Pizza Night — 2e place, Windows Phone',
        },
        detail: {
          en: 'Microsoft Lisbon Experience, with the game Infinity Edge.',
          pt: 'Microsoft Lisbon Experience, com o jogo Infinity Edge.',
          fr: 'Microsoft Lisbon Experience, avec le jeu Infinity Edge.',
        },
        tags: ['Windows Phone', 'XNA'],
      },
    ],
  },
]

export const education = [
  {
    period: '2013–2016',
    degree: {
      en: 'Master of Science',
      pt: 'Mestrado',
      fr: 'Master',
    },
    school: 'Instituto Superior Técnico — Taguspark',
    detail: {
      en: 'Telecommunications and Informatics Engineering · final grade 16/20',
      pt: 'Engenharia de Telecomunicações e Informática · nota final 16/20',
      fr: 'Ingénierie des télécommunications et de l’informatique · note finale 16/20',
    },
    link: 'https://fenix.tecnico.ulisboa.pt/cursos/merc/dissertacao/1691203502342257',
    linkLabel: {
      en: 'Master thesis (Fenix)',
      pt: 'Tese de mestrado (Fenix)',
      fr: 'Mémoire de master (Fenix)',
    },
  },
  {
    period: '2009–2014',
    degree: {
      en: 'Bachelor of Science',
      pt: 'Licenciatura',
      fr: 'Licence',
    },
    school: 'Instituto Superior Técnico — Taguspark',
    detail: {
      en: 'Communication Networks Engineering · final grade 13.2/20',
      pt: 'Engenharia de Redes de Comunicação · nota final 13.2/20',
      fr: 'Ingénierie des réseaux de communication · note finale 13,2/20',
    },
    link: 'https://conselhopedagogico.tecnico.ulisboa.pt/premios-e-projetos/quadro-e-diplomas-de-merito/quadro-de-merito-academico-20132014/#leti',
    linkLabel: {
      en: 'Academic merit board 2013/2014',
      pt: 'Quadro de mérito académico 2013/2014',
      fr: 'Tableau de mérite académique 2013/2014',
    },
  },
]

export const skills = {
  programming: ['Java', 'Vue', 'Angular', 'React', 'C', 'C++ (OpenGL/Vulkan)', 'C#', 'Python', 'TypeScript / JavaScript', 'GLSL / HLSL', 'WebGL / WebRTC', 'Spring Boot', 'SQL & NoSQL'],
  databases: ['Oracle', 'PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Neo4j', 'SQLite'],
  soft: [
    {
      en: 'Time Management',
      pt: 'Gestão de tempo',
      fr: 'Gestion du temps',
    },
    {
      en: 'Problem-Solving',
      pt: 'Resolução de problemas',
      fr: 'Résolution de problèmes',
    },
    {
      en: 'Team Player',
      pt: 'Espírito de equipa',
      fr: 'Esprit d’équipe',
    },
    {
      en: 'Self Confidence',
      pt: 'Autoconfiança',
      fr: 'Confiance en soi',
    },
    {
      en: 'Adaptability',
      pt: 'Adaptabilidade',
      fr: 'Adaptabilité',
    },
  ],
}

export const languages = [
  {
    name: {
      en: 'Portuguese',
      pt: 'Português',
      fr: 'Portugais',
    },
    level: {
      en: 'native',
      pt: 'nativo',
      fr: 'langue maternelle',
    },
  },
  {
    name: {
      en: 'English',
      pt: 'Inglês',
      fr: 'Anglais',
    },
    level: {
      en: 'fluent',
      pt: 'fluente',
      fr: 'courant',
    },
  },
  {
    name: {
      en: 'French',
      pt: 'Francês',
      fr: 'Français',
    },
    level: {
      en: 'A2',
      pt: 'A2',
      fr: 'A2',
    },
  },
]

// Pre-GitHub-era applications from the CV. Only vrMusic has a live repo;
// the rest are listed as text (original store links are long dead).
export const earlyApps = [
  {
    year: '2015',
    name: 'Bomb Raider',
    detail: {
      en: 'Single/multiplayer Android game; OpenGL ES rendering, WiFi-Direct multiplayer.',
      pt: 'Jogo Android para um/múltiplos jogadores; renderização OpenGL ES, multijogador por WiFi-Direct.',
      fr: 'Jeu Android solo/multijoueur ; rendu OpenGL ES, multijoueur WiFi-Direct.',
    },
    video: 'https://www.youtube.com/watch?v=_ceeTe4TS1U',
  },
  {
    year: '2013',
    name: 'OpenGlobe',
    detail: {
      en: 'Earth-surface modeling from GPS and topographic data, plus satellite prediction from ephemeris data.',
      pt: 'Modelação da superfície terrestre a partir de dados GPS e topográficos, além de previsão de satélites a partir de dados de efemérides.',
      fr: 'Modélisation de la surface terrestre à partir de données GPS et topographiques, plus prédiction de satellites à partir de données d’éphémérides.',
    },
    video: 'https://www.youtube.com/watch?v=f1tAC4ZhqkQ',
  },
  {
    year: '2012',
    name: 'Infinity Edge',
    detail: {
      en: 'First-person spaceship shooter for Windows Phone 7 in XNA/HLSL — 2nd place, Pizza Night competition.',
      pt: 'Jogo de nave espacial em primeira pessoa para Windows Phone 7 em XNA/HLSL — 2.º lugar, competição Pizza Night.',
      fr: 'Jeu de tir spatial à la première personne pour Windows Phone 7 en XNA/HLSL — 2e place, compétition Pizza Night.',
    },
    video: 'https://www.youtube.com/watch?v=3gUKui7O9TY',
  },
  {
    year: '2011',
    name: 'Era of Empires',
    detail: {
      en: '3D environment generator and real-time-strategy engine in OpenGL.',
      pt: 'Gerador de ambientes 3D e motor de estratégia em tempo real em OpenGL.',
      fr: 'Générateur d’environnements 3D et moteur de stratégie en temps réel en OpenGL.',
    },
    video: 'https://www.youtube.com/watch?v=ly_NmJW4YTY',
  },
]

export const interests = {
  en: 'Game development, 3D & design tools, web design, network security, jogging, kayaking, karate, yoga, cycling, wild camping and crypto-currencies.',
  pt: 'Desenvolvimento de jogos, ferramentas 3D e de design, web design, segurança de redes, corrida, canoagem, karaté, ioga, ciclismo, campismo selvagem e criptomoedas.',
  fr: 'Développement de jeux, outils 3D et de design, web design, sécurité des réseaux, jogging, kayak, karaté, yoga, cyclisme, camping sauvage et crypto-monnaies.',
}
